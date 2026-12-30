'use strict';
const reviewed = '2026-12-24';
const catalogRevision = '2026-12-26-v3.1';
const duke = 'https://entrepreneurship.duke.edu/';
const programs = [
  {
    id:'showcase', campus:true, mark:'D', color:'#1641a1', org:'Duke Innovation & Entrepreneurship',
    name:'John Shen Duke Startup Showcase', type:'Competition', award:'$110K+', unit:'total prize pool',
    deadline:'2027-01-25', zone:'America/New_York', url:duke+'programs/duke-startup-showcase/duke-startup-showcase-current-students/',
    why:'One current Duke founder is enough. Ideas and ventures at any stage can enter.',
    about:'Pitch for non-dilutive prizes and get feedback over several rounds. The advertised amount covers the whole competition.',
    checks:['I can attend two campus events between January and April.','I am ready to pitch and refine the idea.'],
    next:'Open the Showcase application and outline the problem, who experiences it and what you plan to test.'
  },
  {
    id:'colab', campus:true, mark:'Co', color:'#166750',org:'Duke Innovation Co-Lab',
    name:'Innovation Co-Lab Grants', type:'Grant', award:'A few hundred', unit:'USD per project, typical',
    inferredYear:true,timing:'January 6 to February 19, year unconfirmed',zone:'America/New_York',url:'https://colab.duke.edu/grants/',
    why:'Individuals and teams can seek money for early builds, including short-term software costs.',
    about:'Duke lists a spring window of January 6 to February 19. The page does not specify the year for that window. Confirm the current cycle before applying. Marketing, travel and stipends are outside the program.',
    checks:['I am starting a hands-on project that uses Co-Lab expertise.','I have a budget for materials, prototyping or short-term software.'],
    next:'Prepare a brief timeline, technical goal and itemized budget for the spring cycle.'
  },
  {
    id:'awesome',mark:'✳',color:'#b22c58',org:'The Awesome Foundation',
    name:'Awesome Foundation Grants',type:'Grant', award:'$1,000',unit:'typical chapter grant',
    timing:'Varies by chapter',url:'https://www.awesomefoundation.org/en/faq',apply:'https://www.awesomefoundation.org/en/submissions/new',
    why:'Individuals and teams can apply. Chapters generally favor projects with a local benefit.',
    about:'Independent chapters choose projects and set their own schedules. Awards carry no equity or repayment obligation. Local currency and amounts may vary.',
    checks:['I found a relevant chapter accepting proposals.','I can explain what the grant changes for the community.'],
    next:'Choose a chapter and explain what a small grant would make possible for people there.'
  },
  {
    id:'emergent',mark:'M',color:'#70488a',org:'Mercatus Center',
    name:'Emergent Ventures',type:'Grant',award:'Varies',unit:'project funding',
    timing:'Check current intake',url:'https://www.mercatus.org/emergent-ventures',
    why:'Individuals aged 13 or older can propose a scalable idea with a wider social benefit.',
    about:'The general grant program also has dedicated focus areas. Only one submission is permitted per applicant and project. AI assistance is limited to proofreading.',
    checks:['I am at least 13 years old.','I can explain the new idea and its social value in my own words.'],
    next:'Read the application instructions and write your own proposal. Do not use AI to draft it.'
  },
  {
    id:'launch',campus:true,mark:'D',color:'#1641a1',org:'Duke Innovation & Entrepreneurship',
    name:'Launch for Early-Stage Founders',type:'Program',award:'Up to $1,000',unit:'per semester',
    timing:'Invitation only',url:duke+'startup-support/launch-early-stage-founders/',
    why:'Invited Duke students can access coaching and funding from idea through first prototype.',
    about:'This early-stage community meets every other week. Funding is a potential benefit of participation.',
    checks:['I have received an invitation to Launch.','I can participate in the founder community.'],
    next:'Use the program contact on Duke’s page to ask how invitations work this semester.'
  },
  {
    id:'activation',campus:true,mark:'D',color:'#1641a1',org:'Duke Innovation & Entrepreneurship',
    name:'Alison Bernstein Venture Activation Fund',type:'Grant',award:'Varies',unit:'venture support',
    timing:'Nomination only',url:duke+'resource/alison-bernstein-venture-activation-fund/',
    why:'Duke I&E staff, coaches or faculty can nominate an actively engaged student founder.',
    about:'The fund supports access to expertise, tools and professional services that help a venture progress.',
    checks:['I am actively building my venture with Duke I&E.','A Duke I&E coach, staff member or faculty member has nominated me.'],
    next:'Bring a specific cost and milestone to a conversation with a Duke I&E coach.'
  },
  {
    id:'medici',mark:'15',color:'#32383a',org:'1517 Fund',
    name:'Medici Project',type:'Grant',award:'$1,000+',unit:'project stipend',
    timing:'Contact the fund',url:'https://1517fund.com/medici',
    why:'Independent projects qualify for consideration. The fund emphasizes undergraduates and deep tech scientists.',
    about:'The project must be independent of school credit or admissions. Graduate students should ask the fund to confirm fit before preparing materials.',
    checks:['The project is independent of coursework and admissions.','I have checked the fund’s current applicant categories.'],
    next:'Describe what you are building outside class and the experiment a small stipend would support.'
  },
  {
    id:'pioneer',mark:'V',color:'#19687a',org:'VentureWell',
    name:'E-Team Program · Pioneer',type:'Grant',award:'$5,000',unit:'to the institution',min:2,
    deadline:'2027-01-25',zone:'America/New_York',time:'11:59 PM ET',url:'https://venturewell.org/student-grants/e-team-guidelines/',
    more:'https://venturewell.org/student-grants/e-team-program-frequently-asked-questions/',
    why:'Student-led teams with a technical invention and a path to social or environmental impact.',
    about:'New teams start at Pioneer. A US institution receives the grant. Ordinary apps without meaningful technical innovation or impact are unlikely to fit. Confirm enrollment when funds are disbursed.',
    checks:['At least two enrolled students lead the venture.','A US university, principal investigator, administrative contact and department chair can support us.','We have a scalable invention with impact and a commercialization plan.','We can attend the April 21–22 workshop in San Diego.'],
    next:'Contact the university grants office to confirm support and internal sign-off dates.'
  },
  {
    id:'rice',mark:'R',color:'#1d3862',org:'Rice University',
    name:'Rice Business Plan Competition',type:'Competition',award:'$1M+',unit:'mixed prize pool',min:2,
    deadline:'2027-01-29',zone:'America/Chicago',time:'11:59 PM CT',url:'https://rbpc.rice.edu/eligibility',
    more:'https://rbpc.rice.edu/sites/rbpc/files/2026-11/2027_RBPC_Eligibility_and_Rules_Summary-v8.pdf',
    why:'For student-led ventures seeking investment. A working prototype or business plan helps.',
    about:'The pool combines cash, investments and other prizes. Check the student leadership and equity rules. Teams cover airfare and lodging. The submission cutoff is 11:59 PM Central.',
    checks:['At least two current students lead the company and meet the ownership and management rules.','Before July 1, 2026, equity raised was at most $500K and revenue was at most $300K in any 12 months, subject to Rice’s definitions.','We are a for-profit venture seeking capital and can send 2–4 students to Houston April 8–10.'],
    next:'Read the full 2027 rules, confirm eligibility and prepare your executive summary.'
  },
  {
    id:'hult',mark:'H',color:'#aa3c45',org:'EF Hult Prize',
    name:'Hult Prize',type:'Competition',award:'$1M',unit:'one winning team',min:2,max:4,
    timing:'Check qualifier dates',url:'https://www.hultprize.org/how-it-works',
    why:'Teams of two to four students can pitch a for-profit idea supporting a UN Sustainable Development Goal.',
    about:'The winner receives seed funding. Check current investment terms and your local qualifying route before registering.',
    checks:['All participants meet age and degree enrollment requirements.','Our for-profit idea directly supports a UN Sustainable Development Goal.','We have confirmed local or open qualifier availability.'],
    next:'Identify one measurable development goal and confirm your campus registration route.'
  },
  {
    id:'follow',campus:true,mark:'D',color:'#1641a1',org:'Duke Innovation & Entrepreneurship',
    name:'Follow on Funding Award',type:'Grant',award:'$5,000',unit:'per award',
    timing:'Confirm next cycle',url:duke+'resource/follow-funding-award/',
    why:'Current students need to have completed an advanced Duke I&E program.',
    about:'Examples include Melissa & Doug Entrepreneurs and New Ventures Develop. Students graduating in the award spring do not qualify.',
    checks:['I completed a qualifying advanced program.','I will remain enrolled beyond the award spring.'],
    next:'Ask Duke I&E whether your prior program qualifies and request the current application window.'
  },
  {
    id:'interplay',campus:true,mark:'D',color:'#1641a1',org:'Duke Innovation & Entrepreneurship',
    name:'Interplay Fellows',type:'Fellowship',award:'Up to $40,000',unit:'over two installments',
    deadline:'2026-03-06',zone:'America/New_York',url:duke+'resource/interplay-fellows/',
    why:'Graduating Duke founders planning a full year on their venture after graduation.',
    about:'The listed cycle has ended. The published terms included 40 hours per week for 12 months, reporting, US payment requirements and prorated repayment for stopping early.',
    checks:['I am graduating in the applicable cycle.','I have checked the full-time commitment and payment conditions.'],
    next:'Ask Duke I&E for the next call before preparing a deck.'
  },
  {
    id:'mitcep', reviewed:'2026-12-26', mark:'CE', color:'#50743c',org:'MIT Climate & Energy Prize',
    name:'MIT Climate & Energy Prize',type:'Competition',award:'$100K+',unit:'total prize pool',min:2,
    deadline:'2027-01-04',zone:'America/New_York',time:'Confirm cutoff',url:'https://cep.mit.edu/eligibility',
    more:'https://cep.mit.edu/',apply:'https://cep.mit.edu/apply',reviewRequired:true,
    why:'New climate and energy ventures with at least two members and at least half qualifying students or postdoctoral fellows.',
    about:'The 2026–27 regular application deadline is January 4. Read the detailed student enrollment, ownership and capital limits. Incorporation is not required to apply, but a legal entity is required to receive an award.',
    checks:['We have at least two members and at least half the founding team meets the student or postdoctoral eligibility rules.','Our new venture addresses a climate or energy challenge and has raised less than $100,000 in dilutive funding; we meet the detailed capital and ownership rules.','We have reviewed the award entity requirement, competition dates and any travel costs.'],
    next:'Review the 2026–27 rules, confirm the cutoff with organizers and prepare the application before January 4.'
  },
  {
    id:'efest', reviewed:'2026-12-26', mark:'eF', color:'#314a88',org:'University of St. Thomas · e-Fest',
    name:'e-Fest Undergraduate Entrepreneurship Competition',type:'Competition',award:'$250K',unit:'total prize pool',min:2,
    deadline:'2027-01-31',zone:'America/Los_Angeles',time:'11:59 PM PT',url:'https://efest.biz/compete/rules',
    apply:'https://efest.biz/submit',reviewRequired:true,undergraduateOnly:true,
    why:'Teams of two to five qualifying undergraduate students with an official faculty or staff advisor.',
    about:'Eligible undergraduates must be enrolled in spring 2027 or have graduated no earlier than fall 2026. Direct-to-masters students without an undergraduate degree may qualify. Finalists compete in Minneapolis; verify school geography, advisor and travel terms.',
    checks:['All 2–5 team members meet undergraduate, recent-graduate or direct-to-masters eligibility.','A faculty or staff advisor can validate the entry and travel if we reach the finals.','Our venture meets the new-venture and repeat-participation rules; we can prepare a pitch video and PDF deck.'],
    next:'Read the rules and confirm team eligibility; prepare the pitch video and slide deck.'
  },
  {
    id:'melissa', reviewed:'2026-12-26', campus:true,mark:'D',color:'#1641a1',org:'Duke Innovation & Entrepreneurship',
    name:'Melissa & Doug Entrepreneurs',type:'Program',award:'$5,000',unit:'conditional venture expense funding',
    timing:'Confirm next intake',url:duke+'melissa-doug/',reviewRequired:true,tractionRequired:true,
    why:'Current Duke founders with a company, customers and traction seeking structured growth and mentoring.',
    about:'Year-long non-credit program. Funding depends on progress against program goals; potential follow-on funding is separate and conditional. A current application deadline has not been verified.',
    checks:['I am a current Duke student and have a company with customers and traction.','I can commit to the year-long program alongside coursework.','I have confirmed the next intake and milestone-based funding terms.'],
    next:'Contact Duke I&E about the next intake and prepare a concise update on customer evidence and growth milestones.'
  }
];
if (typeof module !== 'undefined') module.exports={programs,reviewed,catalogRevision};
