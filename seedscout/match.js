'use strict';
const defaults = {school:'Duke University', degree:'Graduate', team:'Solo founder', stage:'Idea stage'};
const fields = {
  school:['Duke University','Other US university','University outside the US'],
  degree:['Graduate','Undergraduate'],
  team:['Solo founder','2 students','3 students','4 students','5+ students'],
  stage:['Idea stage','Prototype','Traction']
};
function dayIn(zone, now) {
  const parts = new Intl.DateTimeFormat('en-US',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
  const get = key=>parts.find(p=>p.type===key).value;
  return [get('year'),get('month'),get('day')].join('-');
}
function assess(p,profile,now=new Date()) {
  const today=dayIn(p.zone || 'America/New_York',now);
  const size=fields.team.indexOf(profile.team)+1;
  const issues=[];
  if(p.campus && profile.school!==defaults.school) issues.push('Requires a Duke connection. Check whether a teammate qualifies.');
  if(size<p.min) issues.push('Requires at least '+p.min+' team members; confirm the student composition rules.');
  if(size>p.max) issues.push('The competition team must have at most '+p.max+' students.');
  if(p.undergraduateOnly && profile.degree==='Graduate') issues.push('The program is for undergraduate or qualifying recent graduates; check the limited exceptions if applicable.');
  if(p.id==='pioneer' && profile.school===fields.school[2]) issues.push('A US college or university must receive the grant.');
  if(!p.inferredYear && p.deadline && today>p.deadline) return {fit:'Past cycle',why:'The published deadline passed. Check for a new cycle.',rank:5};
  if(issues.length) return {fit:'Missing criteria',why:issues.join(' '),rank:4};
  if(p.inferredYear) return {fit:'Check fit',why:'The provider lists a window without a year. Confirm the current cycle before applying.'+(profile.stage==='Traction'?' Also confirm whether an existing venture qualifies.':''),rank:3};
  if(p.opens && today<p.opens) return {fit:'Coming soon',why:p.why,rank:1};
  if((p.id==='colab'||p.id==='launch') && profile.stage==='Traction') return {fit:'Check fit',why:'This program focuses on new projects. Confirm whether your existing venture fits.',rank:3};
  if(p.id==='rice' && profile.stage==='Idea stage') return {fit:'Check fit',why:'Rice prefers investor-ready teams. Confirm readiness before drafting a submission.',rank:3};
  if(p.id==='medici' && profile.degree==='Graduate') return {fit:'Check fit',why:'The contact form emphasizes undergraduates and deep tech scientists. Confirm graduate eligibility.',rank:3};
  if(p.tractionRequired && profile.stage!=='Traction')return {fit:'Check fit',why:'The program expects an operating venture with customers and traction. Confirm readiness before applying.',rank:3};
  if(p.reviewRequired)return {fit:'Check fit',why:p.why,rank:2};
  if(p.id==='follow'||p.id==='activation'||p.id==='launch'||p.id==='hult'||p.id==='pioneer'||p.id==='rice'||p.id==='medici')
    return {fit:'Check fit',why:p.why,rank:2};
  return {fit:'Likely fit',why:p.why,rank:0};
}
function calendar(p,now=new Date()){
  if(!p.deadline||p.inferredYear) throw Error('No confirmed date');
  const date=p.deadline.replaceAll('-','');
  const stamp=now.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  const line=s=>s.replace(/([,;\\])/g,'\\$1').replace(/\n/g,'\\n');
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SeedScout//Funding//EN','BEGIN:VEVENT',
    'UID:'+p.id+'-'+date+'@seedscout.local','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+date,
    'SUMMARY:'+line(p.name+' deadline'),'DESCRIPTION:'+line('Confirm cutoff with provider. '+(p.time||'')),
    'URL:'+p.url,'END:VEVENT','END:VCALENDAR',''].map(s=>s.replace(/(.{70})(?=.)/gu,'$1\r\n ')).join('\r\n');
}
if(typeof module!=='undefined') module.exports={defaults,fields,assess,calendar,dayIn};
