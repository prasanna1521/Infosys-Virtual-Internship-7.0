// src/utils/lessonGenerator.js

export function generateLesson(
  topic,
  skill,
  level = "Beginner"
) {


  const lessonTemplates = {


    Writing: {

      learn:
      `
      Writing is the process of expressing ideas using letters,
      words and sentences.

      In this lesson, you will learn ${topic}.
      Practice writing slowly and clearly.
      `,


      prepare:
      `
      Before writing:

      ✓ Keep a notebook and pencil ready
      ✓ Sit in a comfortable position
      ✓ Maintain correct handwriting
      ✓ Practice regularly
      `,


      read:
      `
      Reading Practice:

      ${topic} helps you improve your writing ability.

      Read the examples carefully and understand the patterns.
      `,


      practice:
      `
      Practice Task:

      1. Write ${topic} five times.
      2. Create three sentences.
      3. Check spelling and grammar.
      `

    },





    Reading: {


      learn:
      `
      Reading improves vocabulary,
      understanding and communication skills.

      Today's topic:
      ${topic}

      Read carefully and understand the meaning.
      `,


      prepare:
      `
      Preparation:

      ✓ Read slowly
      ✓ Identify new words
      ✓ Understand sentence meaning
      `,


      read:
      `
      Reading Passage:

      ${topic} is an important skill.

      Regular reading helps learners
      improve confidence and knowledge.
      `,


      practice:
      `
      Practice:

      Answer these questions after reading.

      1. What did you understand?
      2. Write new words you learned.
      `

    },





    Grammar: {


      learn:
      `
      Grammar helps us create correct sentences.

      Topic:
      ${topic}

      Learn rules and apply them in daily communication.
      `,


      prepare:
      `
      Preparation:

      ✓ Learn grammar rules
      ✓ Observe examples
      ✓ Practice sentences
      `,


      read:
      `
      Example:

      Correct sentences follow grammar rules.

      Practice reading examples related to ${topic}.
      `,


      practice:
      `
      Practice Activity:

      Create five sentences using today's grammar concept.
      `

    },





    Vocabulary: {


      learn:
      `
      Vocabulary means learning new words.

      Today's vocabulary topic:

      ${topic}

      Learn meanings and usage.
      `,


      prepare:
      `
      Preparation:

      ✓ Keep a word notebook
      ✓ Learn meanings
      ✓ Practice pronunciation
      `,


      read:
      `
      Vocabulary Reading:

      New words improve communication
      and help express ideas clearly.
      `,


      practice:
      `
      Practice:

      Write:

      Word:
      Meaning:
      Sentence:

      for new words.
      `

    }

  };





  const content =

    lessonTemplates[skill]
    ||

    lessonTemplates.Writing;






  return {



    id:
    Date.now(),



    title:
    topic,



    skill:
    skill,



    difficulty:
    level,





    learn: {

      heading:
      "📖 Learn",

      content:
      content.learn

    },





    prepare: {

      heading:
      "🧠 Prepare",

      content:
      content.prepare

    },





    read: {

      heading:
      "🗣 Read",

      content:
      content.read

    },





    practice: {

      heading:
      "✍ Practice",

      content:
      content.practice

    },







    quiz:[


      {

        question:
        `What skill does ${topic} improve?`,


        options:[

          skill,

          "Gaming",

          "Drawing"

        ],


        answer:
        skill


      },




      {

        question:
        `Is regular practice important for ${topic}?`,


        options:[

          "Yes",

          "No",

          "Never"

        ],


        answer:
        "Yes"


      }


    ],






    xp:20



  };


}