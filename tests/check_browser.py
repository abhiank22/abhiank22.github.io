"""Browser smoke + axe tests for the public site; no external network calls."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit
import os
from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
AXE = Path(os.environ['AXE_SCRIPT'])
ROUTES = ['/', '/career/', '/resume/', '/about/', '/contact/', '/projects/', '/projects/seedscout/', '/projects/risklens/']
SIZES = {'chromium': [(320,720),(390,844),(768,1024),(1440,900)],
         'firefox': [(390,844),(1440,900)],
         'webkit': [(390,844),(1440,900)]}
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def send_error(self,code,message=None,explain=None):
        if code!=404:
            return super().send_error(code,message,explain)
        data=(ROOT/'404.html').read_bytes()
        self.send_response(404)
        self.send_header('Content-Type','text/html; charset=utf-8')
        self.send_header('Content-Length',str(len(data)))
        self.end_headers()
        self.wfile.write(data)

def check_public_demos(page, origin):
    assert page.goto(origin + '/seedscout/').ok
    search = page.get_by_role('searchbox', name='Search funding opportunities')
    search.fill('Can our global student venture enter Hult?')
    first = page.locator('#cards article').first
    expect(first.get_by_role('heading', name='Hult Prize')).to_be_visible()
    expect(first.get_by_text('Missing criteria', exact=True)).to_be_visible()
    first.get_by_role('button', name='View details').click()
    provider = page.get_by_role('dialog').get_by_role('link', name='Official program page')
    expect(provider).to_have_attribute('href', 'https://www.hultprize.org/how-it-works')

    assert page.goto(origin + '/risklens/').ok
    question = page.get_by_role('textbox', name='Research question')
    question.fill('What should a bank consider when using vendor models?')
    page.get_by_role('button', name='Search', exact=True).click()
    answer = page.locator('#answer')
    expect(answer.get_by_role('heading', name='Research results')).to_be_visible()
    source = answer.get_by_role('link', name='F3 · Open PDF')
    expect(source).to_have_attribute(
        'href', 'https://www.federalreserve.gov/supervisionreg/srletters/SR2602.pdf#page=13'
    )
    with page.expect_download() as evidence:
        answer.get_by_role('button', name='Download evidence').click()
    assert evidence.value.suggested_filename == 'RiskLens-evidence.md'
    text = evidence.value.path().read_text(encoding='utf-8')
    assert '## F3' in text and source.get_attribute('href') in text
    assert 'What should a bank consider when using vendor models?' not in text

def run():
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(ROOT)))
    Thread(target=server.serve_forever,daemon=True).start()
    origin=f'http://127.0.0.1:{server.server_port}'
    try:
        with sync_playwright() as pw:
            for engine,sizes in SIZES.items():
                browser=getattr(pw,engine).launch()
                try:
                    for width,height in sizes:
                        ctx=browser.new_context(viewport={'width':width,'height':height},reduced_motion='reduce')
                        ctx.route('**/*',lambda route:route.continue_() if route.request.url.startswith(origin+'/') else route.abort())
                        page=ctx.new_page()
                        for route in ROUTES+['/missing-page-qa/']:
                            errors=[]; failures=[]
                            on_error=lambda e:errors.append(str(e))
                            on_response=lambda r:failures.append((r.status,r.url)) if r.status>=400 and not r.url.endswith('/missing-page-qa/') else None
                            page.on('pageerror',on_error);page.on('response',on_response)
                            response=page.goto(origin+route,wait_until='load')
                            assert response.status==(404 if route=='/missing-page-qa/' else 200), route
                            page.evaluate('''async () => {for (const image of document.images) image.loading='eager'; await Promise.all([...document.images].map(img=>img.decode()));}''')
                            dims=page.evaluate('''() => ({visible:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,images:[...document.images].every(i=>i.complete&&i.naturalWidth>0),targets:[...document.querySelectorAll('.nav a,.button')].every(a=>a.getBoundingClientRect().height>=43.5)})''')
                            assert dims['scroll']<=dims['visible']+1,(engine,width,route,dims)
                            assert dims['images'] and dims['targets'],(engine,width,route,dims)
                            assert page.locator('main h1').count()==1
                            assert page.locator('.nav a[aria-current=page]').count()==(0 if route.startswith('/missing') else 1)
                            page.keyboard.press('Tab')
                            assert page.locator(':focus').get_attribute('href')=='#main',(engine,width,route,'skip link')
                            page.keyboard.press('Enter')
                            assert page.locator(':focus').get_attribute('id')=='main',(engine,width,route,'skip target')
                            page.add_script_tag(path=str(AXE))
                            results=page.evaluate('''async () => await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})''')
                            violations=[(v['id'],[n['target'] for n in v['nodes']]) for v in results['violations']]
                            assert not violations,(engine,width,route,violations)
                            assert not errors and not failures,(engine,width,route,errors,failures)
                            page.remove_listener('pageerror',on_error);page.remove_listener('response',on_response)
                            print(f'PASS {engine} {width}px {route}',flush=True)
                        page.goto(origin+'/career/')
                        for anchor in ('experience','education','leadership','skills'):
                            page.locator(f'.section-nav a[href="#{anchor}"]').click()
                            assert urlsplit(page.url).fragment==anchor
                            assert page.locator(f'#{anchor}').count()==1
                        page.locator('.nav a[href="/resume/"]').click()
                        response=page.request.get(origin+'/assets/Abhilash-Ankola-Resume.pdf')
                        assert response.ok and response.body().startswith(b'%PDF-')
                        with page.expect_download() as info:
                            page.locator('a[download]').click()
                        assert info.value.suggested_filename=='Abhilash-Ankola-Resume.pdf'
                        check_public_demos(page, origin)
                        print(f'PASS {engine} {width}px SeedScout and RiskLens demos', flush=True)
                        ctx.close()
                finally:
                    browser.close()
    finally:
        server.shutdown();server.server_close()

if __name__=='__main__':
    run()
