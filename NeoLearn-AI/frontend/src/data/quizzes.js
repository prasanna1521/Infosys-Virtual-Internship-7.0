// src/data/quizzes.js

export const QUIZZES = [
  // Module 1: Foundational Phonics & CVC Words
  { lessonId: 1, question: "Which word contains the short 'a' vowel sound?", options: ["CAT", "DOG", "CUP", "BED"], correctAnswer: 0 },
  { lessonId: 2, question: "What is the middle vowel sound in the word 'HOT'?", options: ["Short A", "Short O", "Short E", "Short U"], correctAnswer: 1 },
  { lessonId: 3, question: "Which of these words rhymes with 'SUN'?", options: ["HAT", "LOG", "RUN", "PIN"], correctAnswer: 2 },
  { lessonId: 4, question: "Which initial blend starts the word 'FLAG'?", options: ["BL-", "CL-", "FL-", "SL-"], correctAnswer: 2 },
  { lessonId: 5, question: "Which initial blend starts the word 'DRUM'?", options: ["BR-", "CR-", "DR-", "TR-"], correctAnswer: 2 },
  { lessonId: 6, question: "How does the Magic 'E' change the vowel sound in 'CAKE'?", options: ["Makes 'A' short", "Makes 'A' say its name (long sound)", "Makes 'A' silent", "Does not change it"], correctAnswer: 1 },
  { lessonId: 7, question: "Which word has a Magic 'E' long 'I' sound?", options: ["PIN", "KITE", "FIT", "BIT"], correctAnswer: 1 },
  { lessonId: 8, question: "Which word contains the long 'O' vowel sound with Magic 'E'?", options: ["POT", "ROSE", "HOT", "BOX"], correctAnswer: 1 },
  { lessonId: 9, question: "What vowel sound do you hear in 'CUBE'?", options: ["Short U", "Long U", "Short A", "Long E"], correctAnswer: 1 },
  { lessonId: 10, question: "Which ending blend is at the end of 'HAND'?", options: ["-ST", "-ND", "-NT", "-MP"], correctAnswer: 1 },

  // Module 2: Extended Consonants & Early Vocabulary
  { lessonId: 11, question: "Which word ends with the double consonant '-LL'?", options: ["PASS", "HILL", "CLIFF", "LUCK"], correctAnswer: 1 },
  { lessonId: 12, question: "Which initial blend is present at the start of 'STAR'?", options: ["ST-", "SP-", "SK-", "SW-"], correctAnswer: 0 },
  { lessonId: 13, question: "Which of the following is an action verb?", options: ["RED", "JUMP", "TREE", "DESK"], correctAnswer: 1 },
  { lessonId: 14, question: "Which word is a color noun?", options: ["RUN", "BLUE", "FAST", "BOOK"], correctAnswer: 1 },
  { lessonId: 15, question: "What vowel sound is in the word 'BED'?", options: ["Short A", "Short E", "Short I", "Short U"], correctAnswer: 1 },
  { lessonId: 16, question: "Which of these is the correct spelling for the number 3?", options: ["TREE", "THREE", "THRE", "THEE"], correctAnswer: 1 },
  { lessonId: 17, question: "Which day comes right after Monday?", options: ["SUNDAY", "TUESDAY", "WEDNESDAY", "FRIDAY"], correctAnswer: 1 },
  { lessonId: 18, question: "Which days make up the weekend?", options: ["Monday & Tuesday", "Wednesday & Thursday", "Saturday & Sunday", "Friday & Monday"], correctAnswer: 2 },
  { lessonId: 19, question: "Which two words combine to make 'RAINBOW'?", options: ["RAIN + BOW", "BOW + RAIN", "RAIN + DROP", "SUN + BOW"], correctAnswer: 0 },
  { lessonId: 20, question: "What should always end a simple sentence?", options: ["Comma (,)", "Period (.)", "Apostrophe (')", "Colon (:)"], correctAnswer: 1 },

  // Module 3: Digraphs, Vowel Teams & Structure
  { lessonId: 21, question: "What sound does the 'E' make at the end of 'BONE'?", options: ["Short E sound", "Long E sound", "It is silent", "O sound"], correctAnswer: 2 },
  { lessonId: 22, question: "Which digraph starts the word 'SHIP'?", options: ["CH-", "SH-", "TH-", "WH-"], correctAnswer: 1 },
  { lessonId: 23, question: "Which digraph starts the word 'WHAT'?", options: ["TH-", "WH-", "CH-", "SH-"], correctAnswer: 1 },
  { lessonId: 24, question: "How many minutes are in one hour?", options: ["30 minutes", "45 minutes", "60 minutes", "100 minutes"], correctAnswer: 2 },
  { lessonId: 25, question: "How do you make the word 'BOX' plural?", options: ["BOXS", "BOXES", "BOXIES", "BOXX"], correctAnswer: 1 },
  { lessonId: 26, question: "What is the opposite (antonym) of the word 'HOT'?", options: ["BIG", "WARM", "COLD", "FAST"], correctAnswer: 2 },
  { lessonId: 27, question: "What sound does the 'AI' vowel team make in 'RAIN'?", options: ["Long A sound", "Short A sound", "Long E sound", "Silent sound"], correctAnswer: 0 },
  { lessonId: 28, question: "Which word contains the 'EE' vowel team?", options: ["READ", "TREE", "LEAF", "BOAT"], correctAnswer: 1 },
  { lessonId: 29, question: "Which word describes a position below something?", options: ["OVER", "ON", "UNDER", "BESIDE"], correctAnswer: 2 },
  { lessonId: 30, question: "Which sentence uses descriptive adjectives correctly?", options: ["The big red car.", "Car big red the.", "Red the car big.", "Car red."], correctAnswer: 0 },

  // Module 4: Bossy R, Contractions & Questions
  { lessonId: 31, question: "Where in a word is the 'OA' vowel team usually located?", options: ["At the end of a word", "Inside/middle of a word", "At the very beginning only", "It never appears in words"], correctAnswer: 1 },
  { lessonId: 32, question: "What sound does the 'AR' letter pair make in STAR and CAR?", options: ["Short A sound", "Pirate /ɑːr/ sound", "Long E sound", "Silent sound"], correctAnswer: 1 },
  { lessonId: 33, question: "Which word contains the 'OR' r-controlled vowel sound?", options: ["PARK", "STAR", "FORK", "FARM"], correctAnswer: 2 },
  { lessonId: 34, question: "What common two-letter ending is shared by MOTHER, FATHER, SISTER, and BROTHER?", options: ["-ING", "-ED", "-ER", "-EST"], correctAnswer: 2 },
  { lessonId: 35, question: "Which contraction represents the words 'CAN NOT'?", options: ["CANNT", "CAN'T", "CANT'S", "CA'NT"], correctAnswer: 1 },
  { lessonId: 36, question: "Which two base words combine to form the compound word 'BACKPACK'?", options: ["BACK + PACK", "PACK + BACK", "BAG + PACK", "BACK + BAG"], correctAnswer: 0 },
  { lessonId: 37, question: "Which word ends with the '-ND' consonant blend?", options: ["TENT", "PLANT", "HAND", "RENT"], correctAnswer: 2 },
  { lessonId: 38, question: "Which word names a type of weather?", options: ["CHAIR", "RAIN", "DESK", "BOOK"], correctAnswer: 1 },
  { lessonId: 39, question: "Which question word asks about a location or place?", options: ["WHO", "WHEN", "WHERE", "WHY"], correctAnswer: 2 },
  { lessonId: 40, question: "What punctuation mark must end an interrogative (question) sentence?", options: ["Period (.)", "Exclamation point (!)", "Question mark (?)", "Comma (,)"], correctAnswer: 2 },

  // Module 5: Advanced Diphthongs & Grammar
  { lessonId: 41, question: "Which vowel team usually represents the /aʊ/ ('ouch') sound inside a word like CLOUD?", options: ["OI", "OU", "EE", "EA"], correctAnswer: 1 },
  { lessonId: 42, question: "Where in a word is the 'OY' vowel team almost always placed?", options: ["At the very beginning", "Inside the middle", "At the end of the word", "It can be anywhere"], correctAnswer: 2 },
  { lessonId: 43, question: "Which letter combination shares the exact same sound as 'ER' in HER and 'UR' in BURN?", options: ["AR", "OR", "IR", "OI"], correctAnswer: 2 },
  { lessonId: 44, question: "Which word describes feeling pleased with an achievement?", options: ["SAD", "ANGRY", "PROUD", "COLD"], correctAnswer: 2 },
  { lessonId: 45, question: "Which letter is silent in the word 'KNOCK'?", options: ["K", "N", "O", "C"], correctAnswer: 0 },
  { lessonId: 46, question: "What suffix is added to regular verbs like WALK to show past action (WALKED)?", options: ["-ING", "-ED", "-ES", "-LY"], correctAnswer: 1 },
  { lessonId: 47, question: "What is the correct plural form of the singular word 'CHILD'?", options: ["CHILDS", "CHILDES", "CHILDREN", "CHILDRIES"], correctAnswer: 2 },
  { lessonId: 48, question: "Where does a TEACHER typically work?", options: ["HOSPITAL", "SCHOOL", "PARK", "STORE"], correctAnswer: 1 },
  { lessonId: 49, question: "What punctuation mark is used at the end of an excited command like 'STOP!'?", options: ["Period (.)", "Question mark (?)", "Exclamation mark (!)", "Comma (,)"], correctAnswer: 2 },
  { lessonId: 50, question: "Every complete sentence must start with which type of letter?", options: ["Lowercase letter", "Capital letter", "Vowel only", "Number"], correctAnswer: 1 },

  // Module 6: Prefixes, Suffixes & Paragraph Writing
  { lessonId: 51, question: "What does the prefix UN- mean when added to a word like UNHAPPY?", options: ["Again", "Not / Opposite", "Full of", "Without"], correctAnswer: 1 },
  { lessonId: 52, question: "Which suffix means 'without'?", options: ["-FUL", "-LESS", "-ED", "-ING"], correctAnswer: 1 },
  { lessonId: 53, question: "Which homophone correctly fills the gap: 'The bright ___ is in the sky'?", options: ["SON", "SUN", "SOON", "SUM"], correctAnswer: 1 },
  { lessonId: 54, question: "How do you show that a ball belongs to Sam?", options: ["SAMS BALL", "SAM'S BALL", "SAMS' BALL", "SAM BALL"], correctAnswer: 1 },
  { lessonId: 55, question: "Why does the 'C' in CITY make a soft /s/ sound?", options: ["It is at the start", "It is followed by the letter 'I'", "It is a short word", "It is a capital letter"], correctAnswer: 1 },
  { lessonId: 56, question: "Which comparative word is used when comparing THREE or more objects?", options: ["TALL", "TALLER", "TALLEST", "MORE TALL"], correctAnswer: 2 },
  { lessonId: 57, question: "Which word joins two sentences to show a contrast between thoughts?", options: ["AND", "BUT", "SO", "OR"], correctAnswer: 1 },
  { lessonId: 58, question: "Which word is used to introduce the reason WHY something happened?", options: ["BECAUSE", "BUT", "OR", "THEN"], correctAnswer: 0 },
  { lessonId: 59, question: "Where should you look if you forget a detail while answering a story question?", options: ["Guess", "Look back at the passage text", "Skip it", "Close the book"], correctAnswer: 1 },
  { lessonId: 60, question: "What is a collection of sentences focused on a single topic called?", options: ["Alphabet", "Paragraph", "Prefix", "Digraph"], correctAnswer: 1 }
];
