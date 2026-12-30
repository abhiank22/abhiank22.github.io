"""Dependency-light portfolio checks. Run from any working directory."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import json
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DOMAIN = 'https://abhilashankola.com'
ROUTES = ['/', '/career/', '/resume/', '/about/', '/contact/', '/projects/', '/projects/seedscout/', '/projects/risklens/']
PAGES = [ROOT / route.strip('/') / 'index.html' for route in ROUTES]
ERROR = ROOT / '404.html'
PRIVATE = re.compile(r'mailto:|tel:|[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}|\b(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}\b', re.I)

class Page(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.nodes = []
        self.feed(source)
    def handle_starttag(self, tag, attrs):
        self.nodes.append((tag, dict(attrs)))
    def where(self, tag):
        return [attrs for name, attrs in self.nodes if name == tag]

def target_path(url):
    path = urlsplit(url).path
    f = ROOT / path.lstrip('/')
    return f / 'index.html' if path.endswith('/') else f

def check():
    assert (ROOT / 'CNAME').read_text().strip() == urlsplit(DOMAIN).hostname
    assert (ROOT / '.nojekyll').exists()
    verification = ROOT / 'googlec0b25bf562c4e2e8.html'
    assert verification.read_text().strip() == 'google-site-verification: '+verification.name
    ns = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
    urls = ET.parse(ROOT / 'sitemap.xml').findall('s:url/s:loc', ns)
    assert [el.text for el in urls] == [DOMAIN + route for route in ROUTES + ['/seedscout/', '/risklens/']]
    assert 'Sitemap: '+DOMAIN+'/sitemap.xml' in (ROOT/'robots.txt').read_text()
    assert 'Disallow: /\n' not in (ROOT/'robots.txt').read_text()
    titles, descriptions = [], []
    for file in PAGES+[ERROR]:
        s = file.read_text()
        doc = Page(s)
        assert doc.where('html')[0].get('lang') == 'en', file
        assert len(doc.where('h1')) == len(doc.where('main')) == 1, file
        assert len(doc.where('footer')) == len(doc.where('header')) == 1, file
        ids = [attrs['id'] for _, attrs in doc.nodes if 'id' in attrs]
        assert all(v == 1 for v in Counter(ids).values()), file
        assert 'main' in ids and doc.where('main')[0].get('tabindex') == '-1', file
        assert not PRIVATE.search(s), ('Possible contact disclosure',file)
        assert not re.search(r'Attire and background digitally edited|class="foot-note"',s,re.I), file
        metas = {a.get('name') or a.get('property'): a.get('content') for a in doc.where('meta')}
        assert metas.get('viewport') == 'width=device-width, initial-scale=1'
        assert metas.get('robots') == ('noindex,follow' if file==ERROR else 'index,follow')
        assert sum(a.get('aria-current')=='page' for a in doc.where('a')) == (0 if file==ERROR else 1), file
        assert 'href="#main"' in s and 'Skip to main content' in s, file
        for tag, attrs in doc.nodes:
            for key in ('href','src'):
                val = attrs.get(key)
                if not val: continue
                if val.startswith('/'):
                    assert target_path(val).is_file(), (file,val)
                    frag = urlsplit(val).fragment
                    if frag:
                        target_doc = Page(target_path(val).read_text())
                        assert any(a.get('id')==frag for _,a in target_doc.nodes),(file,val)
                if val.startswith('#'):
                    assert val[1:] in ids, (file,val)
                if key=='src' or tag=='link' and attrs.get('rel') in ('stylesheet','icon'):
                    assert val.startswith('/'), ('External runtime dependency',file,val)
        for image in doc.where('img'):
            assert 'alt' in image, file
        assert not any(x.get('src') or x.get('type') != 'application/ld+json' for x in doc.where('script')), file
        for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>',s,re.S):
            assert json.loads(block).get('@context') == 'https://schema.org'
        if file!=ERROR:
            route=ROUTES[PAGES.index(file)]
            assert [a.get('href') for a in doc.where('link') if a.get('rel')=='canonical']==[DOMAIN+route]
            assert metas.get('og:url')==DOMAIN+route
            assert metas.get('og:image')==DOMAIN+'/assets/abhilash-ankola-studio.jpg'
            assert metas.get('twitter:image')==metas['og:image']
            assert metas.get('og:image:width')==metas.get('og:image:height')=='900'
            title=re.search(r'<title>(.*?)</title>',s,re.S).group(1)
            assert title and 'Abhilash Ankola' in title
            titles.append(title);descriptions.append(metas.get('description'))
        assets={target_path(a['src']) for a in doc.where('img')}
        assets.update(target_path(a['href']) for a in doc.where('link') if a.get('rel') in ('stylesheet','icon'))
        # Count raw document + local page assets (not PDF downloads or cached reuse).
        size=file.stat().st_size+sum(p.stat().st_size for p in assets if p.name!='workflow.png')  # optional, lazy diagram in collapsed details
        assert size < 300_000, (file, size)
        print(f'PASS {file.relative_to(ROOT)}: HTML, links, SEO, privacy; {size/1024:.1f} KiB raw')
    assert len(set(titles))==len(set(descriptions))==len(PAGES)
    from urllib.parse import urljoin
    from zipfile import ZipFile
    for name in ('SeedScout', 'RiskLens'):
        route = '/' + name.lower() + '/'
        app = ROOT / name.lower()
        html = (app/'index.html').read_text()
        assert not PRIVATE.search(html)
        doc = Page(html)
        assert [a['href'] for a in doc.where('link') if a.get('rel') == 'canonical'] == [DOMAIN+route]
        for tag, attrs in doc.nodes:
            for key in ('href', 'src'):
                if attrs.get(key):
                    url = urljoin(DOMAIN+route, attrs[key])
                    if url.startswith(DOMAIN+'/'):
                        assert target_path(url).is_file(), url
        for path in app.glob('*.json'):
            json.loads(path.read_text())
        for suffix in ('PRD.md', 'Test-Guide.md'):
            assert (app/(name+'-'+suffix)).stat().st_size > 500
        assert '/api/duke' not in (app/'panel.js').read_text()
        with ZipFile(next(app.glob('*-kit.zip'))) as kit:
            assert kit.testzip() is None
        print('PASS',name,'links, downloads and public configuration')
    assert (ROOT/'assets/inference/wllama.wasm').read_bytes()[:4] == b'\0asm'
    career=PAGES[1].read_text()
    for a in ('duke-university.svg','goldman-sachs.svg','manipal-institute-emblem.png','formula-manipal.png'):
        assert a in career
    from pypdf import PdfReader
    pdf=PdfReader(ROOT/'assets/Abhilash-Ankola-Resume.pdf')
    assert len(pdf.pages)==1
    text=pdf.pages[0].extract_text()
    assert all(name in text for name in ('ABHILASH ANKOLA','Goldman Sachs','Duke University','Manipal Institute of Technology'))
    assert not PRIVATE.search(text), 'Possible private contact info in public PDF'
    print('PASS PDF: one page, searchable text, no phone or email')
    print('PASS 10-page sitemap and Google verification; all four organization logos')
if __name__=='__main__':
    check()
