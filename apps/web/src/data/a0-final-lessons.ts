import type { Lesson } from "@/lib/lesson-types";

export const a0FinalLessons: Lesson[] = [
  {
    id:"a0-u4-l1-objects",level:"A0",unit:"Unit 4 · Things around you",title:"Objects and articles",estimatedMinutes:20,
    objective:"Name common everyday objects and recognise the German articles der, die and das.",
    introduction:"German nouns are written with a capital letter. Learn each noun together with its article: der, die or das. The article is part of the vocabulary item.",
    dialogue:[
      {speaker:"Lena",german:"Was ist das?",english:"What is that?"},
      {speaker:"Tom",german:"Das ist ein Tisch.",english:"That is a table."},
      {speaker:"Lena",german:"Und was ist das?",english:"And what is that?"},
      {speaker:"Tom",german:"Das ist eine Lampe.",english:"That is a lamp."}
    ],
    vocabulary:[
      {german:"der Tisch",english:"the table"},{german:"die Lampe",english:"the lamp"},{german:"das Buch",english:"the book"},
      {german:"der Stuhl",english:"the chair"},{german:"die Tasche",english:"the bag"},{german:"das Handy",english:"the mobile phone"},
      {german:"der Schlüssel",english:"the key"},{german:"die Tür",english:"the door"},{german:"das Fenster",english:"the window"}
    ],
    explanation:[
      {heading:"Nouns start with a capital letter",body:"German nouns are capitalised: Tisch, Lampe, Buch. In a vocabulary list, learn the article with the noun: der Tisch, die Lampe, das Buch."},
      {heading:"Three grammatical genders",body:"German has three grammatical genders: masculine der, feminine die and neuter das. Grammatical gender is a property of the noun; it does not always match natural gender or an object's meaning."},
      {heading:"Indefinite articles",body:"For one non-specific item, use ein with masculine and neuter nouns (ein Tisch, ein Buch), and eine with feminine nouns (eine Lampe)."}
    ],
    exercises:[
      {id:"article-tisch",type:"multiple_choice",prompt:"Choose the correct article: ___ Tisch.",options:[{id:"a",label:"der"},{id:"b",label:"die"},{id:"c",label:"das"}],correctOptionId:"a",explanation:"Tisch is masculine: der Tisch."},
      {id:"article-buch",type:"multiple_choice",prompt:"Choose the correct article: ___ Buch.",options:[{id:"a",label:"der"},{id:"b",label:"die"},{id:"c",label:"das"}],correctOptionId:"c",explanation:"Buch is neuter: das Buch."},
      {id:"eine-lampe",type:"text_entry",prompt:"Complete: Das ist ___ Lampe.",acceptedAnswers:["eine"],placeholder:"Article",explanation:"Lampe is feminine, so use eine."},
      {id:"object-match",type:"matching",prompt:"Match the German nouns and meanings.",pairs:[{id:"stuhl",left:"der Stuhl",right:"the chair"},{id:"tasche",left:"die Tasche",right:"the bag"},{id:"fenster",left:"das Fenster",right:"the window"}],explanation:"Learn the noun and its article together."}
    ]
  },
  {
    id:"a0-u4-l2-identifying",level:"A0",unit:"Unit 4 · Things around you",title:"What is it?",estimatedMinutes:20,
    objective:"Ask what something is and identify an object using simple German sentences.",
    introduction:"Use Was ist das? to ask what something is. Use Das ist … to identify it. Add kein or keine to say that something is not a particular thing.",
    dialogue:[
      {speaker:"Mia",german:"Was ist das?",english:"What is that?"},
      {speaker:"Ben",german:"Das ist ein Buch.",english:"That is a book."},
      {speaker:"Mia",german:"Ist das ein Heft?",english:"Is that an exercise book?"},
      {speaker:"Ben",german:"Nein, das ist kein Heft. Das ist ein Buch.",english:"No, that is not an exercise book. That is a book."}
    ],
    vocabulary:[
      {german:"Was?",english:"What?"},{german:"das",english:"that / it (in this phrase)"},{german:"das Heft",english:"the exercise book"},
      {german:"der Stift",english:"the pen"},{german:"der Computer",english:"the computer"},{german:"richtig",english:"correct"},
      {german:"falsch",english:"wrong"},{german:"ja",english:"yes"},{german:"nein",english:"no"}
    ],
    explanation:[
      {heading:"Ask and identify",body:"Was ist das? means What is that? Das ist ein Stift means That is a pen. The verb ist is the third-person singular form of sein."},
      {heading:"Yes/no questions",body:"A simple yes/no question often starts with the verb: Ist das ein Buch? Answer Ja, das ist ein Buch or Nein, das ist kein Buch."},
      {heading:"kein and keine",body:"Use kein to negate a masculine or neuter noun with an indefinite article: kein Stift, kein Buch. Use keine with feminine nouns and plural nouns: keine Lampe, keine Bücher."}
    ],
    exercises:[
      {id:"was-question",type:"multiple_choice",prompt:"Which question means “What is that?”",options:[{id:"a",label:"Was ist das?"},{id:"b",label:"Wer ist das?"}],correctOptionId:"a",explanation:"Was asks what; wer asks who."},
      {id:"is-book",type:"sentence_order",prompt:"Build: “That is a book.”",tokens:[{id:"das",text:"Das"},{id:"ist",text:"ist"},{id:"ein",text:"ein"},{id:"buch",text:"Buch."}],correctOrder:["das","ist","ein","buch"],explanation:"The sentence is Das ist ein Buch."},
      {id:"kein-stift",type:"text_entry",prompt:"Complete: Das ist ___ Stift. (not a pen)",acceptedAnswers:["kein"],placeholder:"Negative article",explanation:"Stift is masculine, so use kein."},
      {id:"was-wer",type:"matching",prompt:"Match the question words and meanings.",pairs:[{id:"was",left:"Was?",right:"What?"},{id:"wer",left:"Wer?",right:"Who?"},{id:"wo",left:"Wo?",right:"Where?"}],explanation:"Was asks what, wer asks who, and wo asks where."}
    ]
  },
  {
    id:"a0-u5-l1-family",level:"A0",unit:"Unit 5 · People and everyday needs",title:"Family and haben",estimatedMinutes:22,
    objective:"Name close family members and use haben to say who or what you have.",
    introduction:"Learn family words with their articles. Use haben for possession and practise its common present-tense forms ich habe and du hast.",
    dialogue:[
      {speaker:"Sara",german:"Hast du Geschwister?",english:"Do you have siblings?"},
      {speaker:"Leo",german:"Ja, ich habe einen Bruder.",english:"Yes, I have a brother."},
      {speaker:"Sara",german:"Hast du auch eine Schwester?",english:"Do you also have a sister?"},
      {speaker:"Leo",german:"Nein, ich habe keine Schwester.",english:"No, I don't have a sister."}
    ],
    vocabulary:[
      {german:"die Familie",english:"the family"},{german:"die Mutter",english:"the mother"},{german:"der Vater",english:"the father"},
      {german:"die Eltern",english:"the parents"},{german:"der Bruder",english:"the brother"},{german:"die Schwester",english:"the sister"},
      {german:"das Kind",english:"the child"},{german:"die Geschwister",english:"siblings"},{german:"haben",english:"to have"}
    ],
    explanation:[
      {heading:"Family vocabulary",body:"Learn each noun with its article: die Mutter, der Vater, der Bruder, die Schwester. Eltern and Geschwister are plural words."},
      {heading:"The verb haben",body:"Useful forms are ich habe (I have), du hast (you have), er/sie/es hat (he/she/it has), and wir haben (we have). Notice the change from habe to hast and hat."},
      {heading:"Negate a noun with kein",body:"Ich habe keinen Bruder uses keinen because Bruder is masculine in the accusative case. Ich habe keine Schwester uses keine because Schwester is feminine. At this level, learn these as useful sentence patterns."}
    ],
    exercises:[
      {id:"haben-ich",type:"multiple_choice",prompt:"Complete: Ich ___ einen Bruder.",options:[{id:"a",label:"habe"},{id:"b",label:"hast"},{id:"c",label:"hat"}],correctOptionId:"a",explanation:"The ich form is habe."},
      {id:"haben-du",type:"text_entry",prompt:"Complete: Du ___ eine Schwester.",acceptedAnswers:["hast"],placeholder:"Verb form",explanation:"The du form is hast."},
      {id:"family-match",type:"matching",prompt:"Match the family words.",pairs:[{id:"mutter",left:"die Mutter",right:"the mother"},{id:"vater",left:"der Vater",right:"the father"},{id:"bruder",left:"der Bruder",right:"the brother"}],explanation:"Keep the article with each family noun."},
      {id:"plural",type:"multiple_choice",prompt:"Which word means “siblings”?",options:[{id:"a",label:"die Geschwister"},{id:"b",label:"die Schwester"},{id:"c",label:"der Bruder"}],correctOptionId:"a",explanation:"Geschwister means siblings."}
    ]
  },
  {
    id:"a0-u5-l2-food",level:"A0",unit:"Unit 5 · People and everyday needs",title:"Food and polite requests",estimatedMinutes:22,
    objective:"Name basic foods and order something politely using möchten and bitte.",
    introduction:"Practise a short café exchange. Use Ich möchte …, bitte to make a polite request. In a real café, listen carefully and ask for repetition if needed.",
    dialogue:[
      {speaker:"Gast",german:"Guten Tag. Ich möchte einen Tee, bitte.",english:"Good afternoon. I would like a tea, please."},
      {speaker:"Service",german:"Gern. Möchten Sie auch etwas essen?",english:"Certainly. Would you also like something to eat?"},
      {speaker:"Gast",german:"Ja, ein Brötchen, bitte.",english:"Yes, a bread roll, please."},
      {speaker:"Service",german:"Sehr gern.",english:"Certainly / with pleasure."}
    ],
    vocabulary:[
      {german:"das Wasser",english:"the water"},{german:"der Tee",english:"the tea"},{german:"der Kaffee",english:"the coffee"},
      {german:"das Brot",english:"the bread"},{german:"das Brötchen",english:"the bread roll"},{german:"der Apfel",english:"the apple"},
      {german:"die Suppe",english:"the soup"},{german:"möchten",english:"would like"},{german:"gern",english:"gladly / with pleasure"}
    ],
    explanation:[
      {heading:"Make a polite request",body:"Ich möchte …, bitte means I would like …, please. Möchten Sie …? is a polite question using formal Sie."},
      {heading:"Articles in a simple order",body:"Say einen Tee because Tee is masculine and is the direct object. Say ein Brötchen because Brötchen is neuter. At A0, learn these common order phrases as complete chunks."},
      {heading:"Polite words",body:"Bitte can mean please or you're welcome. Gern and sehr gern are friendly ways to respond positively."}
    ],
    exercises:[
      {id:"mochte",type:"multiple_choice",prompt:"Which phrase means “I would like a tea, please”?",options:[{id:"a",label:"Ich möchte einen Tee, bitte."},{id:"b",label:"Ich bin einen Tee, bitte."}],correctOptionId:"a",explanation:"Ich möchte means I would like."},
      {id:"brötchen",type:"text_entry",prompt:"Complete: Ich möchte ein ___, bitte. (bread roll)",acceptedAnswers:["Brötchen","brötchen"],placeholder:"Food word",explanation:"Brötchen is neuter: ein Brötchen."},
      {id:"food-match",type:"matching",prompt:"Match the food words.",pairs:[{id:"tee",left:"der Tee",right:"the tea"},{id:"apfel",left:"der Apfel",right:"the apple"},{id:"suppe",left:"die Suppe",right:"the soup"}],explanation:"Learn food nouns together with their articles."},
      {id:"formal-order",type:"multiple_choice",prompt:"Which is a polite way to ask a customer what they would like?",options:[{id:"a",label:"Möchten Sie etwas?"},{id:"b",label:"Du möchtest etwas?"}],correctOptionId:"a",explanation:"Möchten Sie is the formal polite form."}
    ]
  },
  {
    id:"a0-u6-l1-questions",level:"A0",unit:"Unit 6 · Simple exchanges",title:"Questions, nicht and kein",estimatedMinutes:22,
    objective:"Ask simple W- and yes/no questions and make basic negative statements with nicht and kein.",
    introduction:"German questions can begin with a question word or with the verb. Use nicht to negate many verbs and statements; use kein to negate a noun phrase with an indefinite article or no article.",
    dialogue:[
      {speaker:"A",german:"Wohnst du in Berlin?",english:"Do you live in Berlin?"},
      {speaker:"B",german:"Nein, ich wohne nicht in Berlin.",english:"No, I do not live in Berlin."},
      {speaker:"A",german:"Hast du ein Auto?",english:"Do you have a car?"},
      {speaker:"B",german:"Nein, ich habe kein Auto.",english:"No, I don't have a car."}
    ],
    vocabulary:[
      {german:"wer",english:"who"},{german:"was",english:"what"},{german:"wo",english:"where"},{german:"wann",english:"when"},
      {german:"warum",english:"why"},{german:"wie",english:"how"},{german:"nicht",english:"not"},{german:"kein",english:"no / not a"}
    ],
    explanation:[
      {heading:"W-questions",body:"Common question words are wer (who), was (what), wo (where), wann (when), warum (why) and wie (how). The verb usually comes after the question word: Wo wohnst du?"},
      {heading:"Yes/no questions",body:"For a yes/no question, put the conjugated verb first: Wohnst du in Berlin? Hast du ein Auto?"},
      {heading:"nicht or kein?",body:"Use nicht to negate a verb, adjective or other part of a statement: Ich wohne nicht in Berlin. Use kein to negate a noun: Ich habe kein Auto. The form changes with gender, number and case."}
    ],
    exercises:[
      {id:"wo-question",type:"multiple_choice",prompt:"Which question asks “Where do you live?”",options:[{id:"a",label:"Wo wohnst du?"},{id:"b",label:"Wer wohnst du?"}],correctOptionId:"a",explanation:"Wo means where; wer means who."},
      {id:"nicht",type:"text_entry",prompt:"Complete: Ich wohne ___ in Berlin. (not)",acceptedAnswers:["nicht"],placeholder:"Negative word",explanation:"Use nicht to negate the statement Ich wohne in Berlin."},
      {id:"kein-auto",type:"multiple_choice",prompt:"Complete: Ich habe ___ Auto.",options:[{id:"a",label:"nicht"},{id:"b",label:"kein"}],correctOptionId:"b",explanation:"Use kein to negate the noun Auto."},
      {id:"question-match",type:"matching",prompt:"Match the question words.",pairs:[{id:"wer",left:"wer",right:"who"},{id:"wann",left:"wann",right:"when"},{id:"warum",left:"warum",right:"why"}],explanation:"These question words help you ask for basic information."}
    ]
  },
  {
    id:"a0-u6-l2-conversation",level:"A0",unit:"Unit 6 · Simple exchanges",title:"Your first German conversation",estimatedMinutes:25,
    objective:"Combine greetings, introductions, origin, languages, numbers and polite questions in a short conversation.",
    introduction:"This is a guided review. Read the dialogue, notice familiar phrases and complete the tasks. Try saying the lines aloud yourself; this text activity does not include audio or speech recognition.",
    dialogue:[
      {speaker:"Nora",german:"Hallo! Ich heiße Nora. Wie heißt du?",english:"Hello! My name is Nora. What is your name?"},
      {speaker:"Adam",german:"Ich heiße Adam. Freut mich.",english:"My name is Adam. Nice to meet you."},
      {speaker:"Nora",german:"Woher kommst du?",english:"Where are you from?"},
      {speaker:"Adam",german:"Ich komme aus Spanien. Ich spreche Spanisch und Englisch.",english:"I come from Spain. I speak Spanish and English."},
      {speaker:"Nora",german:"Sehr schön. Hast du Zeit für einen Kaffee?",english:"Very nice. Do you have time for a coffee?"},
      {speaker:"Adam",german:"Ja, gern. Danke!",english:"Yes, gladly. Thank you!"}
    ],
    vocabulary:[
      {german:"Freut mich.",english:"Nice to meet you."},{german:"Woher kommst du?",english:"Where are you from?"},
      {german:"Ich spreche …",english:"I speak …"},{german:"Hast du Zeit?",english:"Do you have time?"},
      {german:"Ja, gern.",english:"Yes, gladly."},{german:"Sehr schön.",english:"Very nice."},
      {german:"Danke!",english:"Thank you!"},{german:"Bis bald!",english:"See you soon!"}
    ],
    explanation:[
      {heading:"Build a conversation in stages",body:"Start with Hallo and a name: Ich heiße …. Ask Wie heißt du? Then ask Woher kommst du? and Welche Sprachen sprichst du? You do not need to say everything at once."},
      {heading:"Use a polite invitation",body:"Hast du Zeit für einen Kaffee? means Do you have time for a coffee? Ja, gern is a friendly positive response."},
      {heading:"Review strategy",body:"If you cannot remember a word, use a phrase you know, ask Wie bitte? (Pardon?) or Noch einmal, bitte (Once again, please). Keep the conversation going with simple language."}
    ],
    exercises:[
      {id:"conversation-order",type:"sentence_order",prompt:"Build the greeting: “Hello, my name is Nora.”",tokens:[{id:"hallo",text:"Hallo!"},{id:"ich",text:"Ich"},{id:"heisse",text:"heiße"},{id:"nora",text:"Nora."}],correctOrder:["hallo","ich","heisse","nora"],explanation:"Hallo! Ich heiße Nora."},
      {id:"origin-answer",type:"multiple_choice",prompt:"Choose a suitable answer to Woher kommst du?",options:[{id:"a",label:"Ich komme aus Spanien."},{id:"b",label:"Ich heiße Adam."}],correctOptionId:"a",explanation:"Ich komme aus … tells someone where you come from."},
      {id:"language-answer",type:"text_entry",prompt:"Complete: Ich ___ Englisch.",acceptedAnswers:["spreche"],placeholder:"Verb form",explanation:"Ich spreche Englisch means I speak English."},
      {id:"review-match",type:"matching",prompt:"Match these useful conversation phrases.",pairs:[{id:"pardon",left:"Wie bitte?",right:"Pardon?"},{id:"thanks",left:"Danke!",right:"Thank you!"},{id:"soon",left:"Bis bald!",right:"See you soon!"}],explanation:"These phrases help you manage a short conversation."}
    ]
  }
];
