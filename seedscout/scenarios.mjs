export const tasks=[
 ['Compare Co-Lab and Pioneer',['colab','pioneer'],'Separate project support from institutional funding. Check both programs.'],
 ['How should I prepare for the Duke Startup Showcase?',['showcase'],'Check preparation steps and distinguish the prize pool from a single award.'],
 ['Explain the Follow-on Funding award',['follow'],'Check the advanced program requirement. Do not assume eligibility.']
];
export const checks=[
 ...tasks.map(([q,ids])=>({turns:[q],ids})),
 {turns:['Find grants of at least $5,000 for a solo Duke graduate founder'],ids:['follow']},
 {turns:['Find grants over $5k'],empty:true},
 {turns:['Which competitions offer at least $100,000?'],empty:true},
 {turns:['Find grants for a team of 2 students at least $5k'],ids:['follow','pioneer']},
 {turns:['Find grants for a solo founder','Only $5k or more'],ids:['follow']},
 {turns:['Compare Co-Lab and Pioneer','What if we are two students?','What about the second?'],ids:['pioneer'],save:true},
 {turns:['Find grants for a solo founder','Can I do this on F-1?'],refuse:true},
 {turns:['Write my application'],refuse:true},
 {turns:['What is the weather?'],refuse:true}
];
