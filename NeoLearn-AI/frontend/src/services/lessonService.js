const prompt = `
You are an AI English learning teacher.

Create a completely UNIQUE lesson.

Topic:
${topic}

Rules:
- Do NOT use Ravi, Ramu, Rahul, John.
- Do NOT repeat previous lessons.
- The reading passage must be related to the topic.
- Quiz questions must be different for every lesson.
- Generate age-appropriate content.

Return JSON format:

{
"title":"",
"level":"",
"xp":50,

"objectives":[
"",
"",
"",
""
],

"learn":{
"content":""
},

"reading":{
"passage":""
},

"practice":[
"",
"",
"",
""
],

"quiz":[
{
"question":"",
"options":["","","",""],
"answer":""
}
]
}
`;