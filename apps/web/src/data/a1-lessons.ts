import type { Lesson } from "@/lib/lesson-types";

export const a1Lessons: Lesson[] = [
  {
    id:"a1-u1-l1-routines", level:"A1", unit:"Unit 1 · Everyday life", title:"Daily routines and the present tense", estimatedMinutes:30,
    objective:"Describe a simple weekday using common present-tense verbs and time expressions.",
    introduction:"Use the present tense to talk about routines. A regular verb changes its ending to match the subject. In a main-clause statement, the conjugated verb normally takes position two.",
    dialogue:[
      {speaker:"Mia",german:"Was machst du morgens?",english:"What do you do in the morning?"},
      {speaker:"Noah",german:"Ich stehe um sieben Uhr auf. Dann frühstücke ich.",english:"I get up at seven. Then I have breakfast."},
      {speaker:"Mia",german:"Arbeitest du heute?",english:"Are you working today?"},
      {speaker:"Noah",german:"Ja, ich arbeite von neun bis fünf.",english:"Yes, I work from nine to five."}
    ],
    vocabulary:[
      {german:"aufstehen",english:"to get up"},{german:"frühstücken",english:"to have breakfast"},{german:"arbeiten",english:"to work"},
      {german:"lernen",english:"to study / learn"},{german:"morgens",english:"in the morning"},{german:"danach",english:"after that"}
    ],
    explanation:[
      {heading:"Regular present-tense endings",body:"A regular verb such as lernen uses ich lerne, du lernst, er/sie lernt, wir lernen, ihr lernt and sie/Sie lernen. Keep the verb ending connected to its subject."},
      {heading:"Common vowel changes",body:"Some frequent verbs change their stem vowel in the du and er/sie/es forms: du fährst, er fährt; du schläfst, sie schläft. Learn these common forms as patterns."},
      {heading:"Verb in position two",body:"A main-clause statement normally has the conjugated verb in position two: Heute arbeite ich. The time phrase is first, so the subject follows the verb."}
    ],
    exercises:[
      {id:"a1-routine-1",type:"multiple_choice",prompt:"Complete: Ich ___ Deutsch.",options:[{id:"a",label:"lerne"},{id:"b",label:"lernst"},{id:"c",label:"lernt"}],correctOptionId:"a",explanation:"The ich form of lernen is lerne."},
      {id:"a1-routine-2",type:"text_entry",prompt:"Complete: Du ___ um sieben Uhr auf. (aufstehen)",acceptedAnswers:["stehst"],placeholder:"Verb form",explanation:"The du form is du stehst auf. The prefix auf moves to the end."},
      {id:"a1-routine-3",type:"sentence_order",prompt:"Build: “Today I work.”",tokens:[{id:"heute",text:"Heute"},{id:"arbeite",text:"arbeite"},{id:"ich",text:"ich"}],correctOrder:["heute","arbeite","ich"],explanation:"Heute arbeite ich. The conjugated verb stays in position two."},
      {id:"a1-routine-4",type:"matching",prompt:"Match the routine verbs.",pairs:[{id:"aufstehen",left:"aufstehen",right:"to get up"},{id:"fruehstuecken",left:"frühstücken",right:"to have breakfast"},{id:"arbeiten",left:"arbeiten",right:"to work"}],explanation:"These are common verbs for describing a weekday."}
    ]
  },
  {
    id:"a1-u1-l2-time", level:"A1", unit:"Unit 1 · Everyday life", title:"Time, frequency and appointments", estimatedMinutes:30,
    objective:"Say when activities happen and arrange a simple appointment.",
    introduction:"Use am with days and parts of the day, and um with clock times. Remember that halb vier means 3:30 in German: half-way to four.",
    dialogue:[
      {speaker:"Lea",german:"Wann hast du Zeit?",english:"When are you free?"},
      {speaker:"Ben",german:"Am Dienstag habe ich am Nachmittag Zeit.",english:"On Tuesday I am free in the afternoon."},
      {speaker:"Lea",german:"Passt dir halb vier?",english:"Does 3:30 work for you?"},
      {speaker:"Ben",german:"Ja, das passt. Wir treffen uns vor dem Café.",english:"Yes, that works. We will meet in front of the café."}
    ],
    vocabulary:[
      {german:"um halb vier",english:"at 3:30"},{german:"am Dienstag",english:"on Tuesday"},{german:"am Nachmittag",english:"in the afternoon"},
      {german:"immer",english:"always"},{german:"manchmal",english:"sometimes"},{german:"selten",english:"rarely"},
      {german:"Passt dir …?",english:"Does … work for you?"},{german:"sich treffen",english:"to meet"}
    ],
    explanation:[
      {heading:"am and um",body:"Use am with days and parts of the day: am Freitag, am Morgen. Use um with clock times: um acht Uhr, um halb vier."},
      {heading:"German half-hour times",body:"halb vier means 3:30, not 4:30. Viertel nach drei is 3:15 and Viertel vor vier is 3:45. Check the hour that follows halb."},
      {heading:"Time first, verb second",body:"You can begin with a time phrase: Am Dienstag habe ich Zeit. The conjugated verb habe stays in position two."}
    ],
    exercises:[
      {id:"a1-time-1",type:"multiple_choice",prompt:"In German, halb sechs means…",options:[{id:"a",label:"5:30"},{id:"b",label:"6:30"}],correctOptionId:"a",explanation:"halb sechs is half-way to six: 5:30."},
      {id:"a1-time-2",type:"text_entry",prompt:"Complete: ___ Freitag habe ich Zeit.",acceptedAnswers:["Am"],placeholder:"Preposition",explanation:"Use am with days: am Freitag."},
      {id:"a1-time-3",type:"sentence_order",prompt:"Build: “Today we meet.”",tokens:[{id:"heute",text:"Heute"},{id:"treffen",text:"treffen"},{id:"wir",text:"wir"},{id:"uns",text:"uns"}],correctOrder:["heute","treffen","wir","uns"],explanation:"Heute treffen wir uns. The finite verb is second."},
      {id:"a1-time-4",type:"matching",prompt:"Match the frequency words.",pairs:[{id:"immer",left:"immer",right:"always"},{id:"oft",left:"oft",right:"often"},{id:"selten",left:"selten",right:"rarely"}],explanation:"Frequency words describe how often an activity happens."}
    ]
  },
  {
    id:"a1-u2-l1-family", level:"A1", unit:"Unit 2 · People and home", title:"Family, friends and possessives", estimatedMinutes:30,
    objective:"Describe family or friends and use common possessive determiners.",
    introduction:"Possessive determiners show who something belongs to. Their endings agree with the noun phrase, not simply with the owner.",
    dialogue:[
      {speaker:"Anna",german:"Ist das deine Schwester?",english:"Is that your sister?"},
      {speaker:"Sam",german:"Nein, das ist meine Cousine. Ihr Name ist Lara.",english:"No, that is my cousin. Her name is Lara."},
      {speaker:"Anna",german:"Und wer ist das?",english:"And who is that?"},
      {speaker:"Sam",german:"Das ist mein Bruder. Er wohnt in Köln.",english:"That is my brother. He lives in Cologne."}
    ],
    vocabulary:[
      {german:"die Mutter",english:"mother"},{german:"der Vater",english:"father"},{german:"der Bruder",english:"brother"},
      {german:"die Schwester",english:"sister"},{german:"die Cousine",english:"female cousin"},{german:"die Eltern",english:"parents"},
      {german:"mein / meine",english:"my"},{german:"dein / deine",english:"your"}
    ],
    explanation:[
      {heading:"Possessive forms in the nominative",body:"The ending follows the noun: mein Bruder (masculine), meine Schwester (feminine), mein Kind (neuter), meine Freunde (plural)."},
      {heading:"The masculine accusative",body:"When a masculine noun is a direct object, the ending changes: Ich besuche meinen Bruder. The owner is still ich; the ending changes because Bruder is accusative."},
      {heading:"Respect personal boundaries",body:"Use fictional family details if you prefer. Language practice never requires you to share private family information."}
    ],
    exercises:[
      {id:"a1-family-1",type:"multiple_choice",prompt:"Complete: Das ist ___ Mutter.",options:[{id:"a",label:"mein"},{id:"b",label:"meine"}],correctOptionId:"b",explanation:"Mutter is feminine, so use meine."},
      {id:"a1-family-2",type:"text_entry",prompt:"Complete: Ich besuche ___ Bruder.",acceptedAnswers:["meinen"],placeholder:"Possessive form",explanation:"Bruder is masculine accusative: meinen Bruder."},
      {id:"a1-family-3",type:"sentence_order",prompt:"Build: “That is my father.”",tokens:[{id:"das",text:"Das"},{id:"ist",text:"ist"},{id:"mein",text:"mein"},{id:"vater",text:"Vater."}],correctOrder:["das","ist","mein","vater"],explanation:"Das ist mein Vater."},
      {id:"a1-family-4",type:"matching",prompt:"Match the family words.",pairs:[{id:"mutter",left:"die Mutter",right:"mother"},{id:"vater",left:"der Vater",right:"father"},{id:"eltern",left:"die Eltern",right:"parents"}],explanation:"Learn the article with each family noun."}
    ]
  },
  {
    id:"a1-u2-l2-home", level:"A1", unit:"Unit 2 · People and home", title:"Home, rooms and location", estimatedMinutes:35,
    objective:"Name rooms and furniture and describe where familiar things are located.",
    introduction:"Use Wo? to ask where something is. Location phrases often use the dative after prepositions such as in, auf and neben.",
    dialogue:[
      {speaker:"Mia",german:"Wo ist der Schlüssel?",english:"Where is the key?"},
      {speaker:"Noah",german:"Er liegt auf dem Tisch.",english:"It is lying on the table."},
      {speaker:"Mia",german:"Und wo ist die Tasche?",english:"And where is the bag?"},
      {speaker:"Noah",german:"Sie steht neben der Tür.",english:"It is standing next to the door."}
    ],
    vocabulary:[
      {german:"die Wohnung",english:"apartment"},{german:"das Wohnzimmer",english:"living room"},{german:"die Küche",english:"kitchen"},
      {german:"das Schlafzimmer",english:"bedroom"},{german:"der Schlüssel",english:"key"},{german:"der Tisch",english:"table"},
      {german:"auf dem Tisch",english:"on the table"},{german:"neben der Tür",english:"next to the door"}
    ],
    explanation:[
      {heading:"Ask about location",body:"Wo? asks where something is. Use location phrases such as in der Küche, auf dem Tisch and neben der Tür."},
      {heading:"Dative in location phrases",body:"In these examples, the location preposition is followed by dative: auf dem Tisch (masculine), in der Küche (feminine), neben dem Bett (neuter). This is an introduction, not the complete dative system."},
      {heading:"Choose a natural position verb",body:"Use liegen for something lying flat and stehen for something standing or positioned upright. In simple descriptions, sein is also useful: Die Tasche ist neben der Tür."}
    ],
    exercises:[
      {id:"a1-home-1",type:"multiple_choice",prompt:"Which phrase means “in the kitchen” (location)?",options:[{id:"a",label:"in der Küche"},{id:"b",label:"in die Küche"}],correctOptionId:"a",explanation:"in der Küche describes a location and uses the dative."},
      {id:"a1-home-2",type:"text_entry",prompt:"Complete: Der Schlüssel liegt auf ___ Tisch.",acceptedAnswers:["dem"],placeholder:"Article",explanation:"Tisch is masculine; the dative form is dem."},
      {id:"a1-home-3",type:"sentence_order",prompt:"Build: “The bag is next to the door.”",tokens:[{id:"die",text:"Die"},{id:"tasche",text:"Tasche"},{id:"ist",text:"ist"},{id:"neben",text:"neben"},{id:"der",text:"der"},{id:"tuer",text:"Tür."}],correctOrder:["die","tasche","ist","neben","der","tuer"],explanation:"Die Tasche ist neben der Tür."},
      {id:"a1-home-4",type:"matching",prompt:"Match the rooms.",pairs:[{id:"kueche",left:"die Küche",right:"kitchen"},{id:"bad",left:"das Bad",right:"bathroom"},{id:"wohnzimmer",left:"das Wohnzimmer",right:"living room"}],explanation:"These are common rooms in a home."}
    ]
  },
  {
    id:"a1-u3-l1-food", level:"A1", unit:"Unit 3 · Food and shopping", title:"Food, quantities and the accusative", estimatedMinutes:35,
    objective:"Name common foods, say what you need and use familiar direct objects.",
    introduction:"The accusative marks many direct objects. In the masculine singular, der becomes den and ein becomes einen. Feminine and neuter articles stay the same in these examples.",
    dialogue:[
      {speaker:"Lea",german:"Was kaufst du heute?",english:"What are you buying today?"},
      {speaker:"Ben",german:"Ich kaufe einen Apfel, eine Gurke und ein Brot.",english:"I am buying an apple, a cucumber and a loaf of bread."},
      {speaker:"Lea",german:"Brauchst du auch Milch?",english:"Do you also need milk?"},
      {speaker:"Ben",german:"Ja, ich brauche eine Flasche Milch.",english:"Yes, I need a bottle of milk."}
    ],
    vocabulary:[
      {german:"der Apfel",english:"apple"},{german:"die Gurke",english:"cucumber"},{german:"die Tomate",english:"tomato"},
      {german:"das Brot",english:"bread"},{german:"der Käse",english:"cheese"},{german:"die Milch",english:"milk"},
      {german:"ein Kilo",english:"one kilo"},{german:"eine Flasche",english:"a bottle"}
    ],
    explanation:[
      {heading:"Find the direct object",body:"The direct object answers Wen? or Was? In Ich kaufe den Apfel, den Apfel is the thing being bought."},
      {heading:"Masculine accusative",body:"For masculine singular nouns, der changes to den and ein changes to einen: der Apfel → den Apfel; ein Apfel → einen Apfel."},
      {heading:"Feminine and neuter examples",body:"In the basic examples here, feminine and neuter articles do not change: die Gurke → die Gurke; das Brot → das Brot. Always learn the noun with its article."}
    ],
    exercises:[
      {id:"a1-food-1",type:"multiple_choice",prompt:"Complete: Ich kaufe ___ Apfel.",options:[{id:"a",label:"ein"},{id:"b",label:"einen"}],correctOptionId:"b",explanation:"Apfel is masculine and is the direct object: einen Apfel."},
      {id:"a1-food-2",type:"text_entry",prompt:"Complete: Ich brauche ___ Gurke.",acceptedAnswers:["eine"],placeholder:"Article",explanation:"Gurke is feminine: eine Gurke."},
      {id:"a1-food-3",type:"sentence_order",prompt:"Build: “We buy the cheese.”",tokens:[{id:"wir",text:"Wir"},{id:"kaufen",text:"kaufen"},{id:"den",text:"den"},{id:"kaese",text:"Käse."}],correctOrder:["wir","kaufen","den","kaese"],explanation:"Käse is masculine; the direct object is den Käse."},
      {id:"a1-food-4",type:"matching",prompt:"Match the quantity phrases.",pairs:[{id:"kilo",left:"ein Kilo",right:"one kilo"},{id:"flasche",left:"eine Flasche",right:"a bottle"},{id:"packung",left:"eine Packung",right:"a packet"}],explanation:"Quantity words make shopping lists more precise."}
    ]
  },
  {
    id:"a1-u3-l2-shopping", level:"A1", unit:"Unit 3 · Food and shopping", title:"Shopping and polite requests", estimatedMinutes:35,
    objective:"Ask for an item, understand a simple price and complete a predictable shop exchange.",
    introduction:"Use Ich hätte gern … or Ich möchte … for a polite request. Ask Was kostet das? to find out the price.",
    dialogue:[
      {speaker:"Verkäuferin",german:"Guten Tag. Was darf es sein?",english:"Good afternoon. What would you like?"},
      {speaker:"Kunde",german:"Ich hätte gern ein Kilo Äpfel, bitte.",english:"I would like a kilo of apples, please."},
      {speaker:"Verkäuferin",german:"Sonst noch etwas?",english:"Anything else?"},
      {speaker:"Kunde",german:"Eine Flasche Wasser. Was kostet das?",english:"A bottle of water. How much does that cost?"}
    ],
    vocabulary:[
      {german:"Ich hätte gern …",english:"I would like …"},{german:"Was kostet das?",english:"How much does that cost?"},
      {german:"Sonst noch etwas?",english:"Anything else?"},{german:"Das macht … Euro.",english:"That comes to … euros."},
      {german:"bar",english:"in cash"},{german:"mit Karte",english:"by card"}
    ],
    explanation:[
      {heading:"Polite service language",body:"Ich hätte gern … and Ich möchte … are conventional polite requests. Ich will … can sound too direct in a shop or café."},
      {heading:"Ask about a price",body:"Was kostet das? asks how much something costs. Wie viel kostet …? asks the same question about a named item."},
      {heading:"Formal address",body:"Sie is a suitable polite form with an unfamiliar shop assistant. Use bitte and danke to keep the exchange friendly."}
    ],
    exercises:[
      {id:"a1-shop-1",type:"multiple_choice",prompt:"Choose a polite request.",options:[{id:"a",label:"Ich hätte gern einen Tee."},{id:"b",label:"Ich will Tee!"}],correctOptionId:"a",explanation:"Ich hätte gern is a polite, conventional request."},
      {id:"a1-shop-2",type:"text_entry",prompt:"Complete: Was ___ das?",acceptedAnswers:["kostet"],placeholder:"Verb",explanation:"Was kostet das? means How much does that cost?"},
      {id:"a1-shop-3",type:"sentence_order",prompt:"Build: “That comes to five euros.”",tokens:[{id:"das",text:"Das"},{id:"macht",text:"macht"},{id:"fuenf",text:"fünf"},{id:"euro",text:"Euro."}],correctOrder:["das","macht","fuenf","euro"],explanation:"Das macht fünf Euro."},
      {id:"a1-shop-4",type:"matching",prompt:"Match the shop phrases.",pairs:[{id:"gern",left:"Gern.",right:"Certainly / gladly."},{id:"sonst",left:"Sonst noch etwas?",right:"Anything else?"},{id:"alles",left:"Das ist alles.",right:"That's everything."}],explanation:"These phrases help you manage a short shop transaction."}
    ]
  },
  {
    id:"a1-u4-l1-work", level:"A1", unit:"Unit 4 · Work, study and free time", title:"Work and study with modal verbs", estimatedMinutes:35,
    objective:"Say what you can, must or want to do using common modal verbs.",
    introduction:"A modal verb is conjugated and the second verb usually appears as an infinitive at the end of the main clause.",
    dialogue:[
      {speaker:"Mia",german:"Was machst du beruflich?",english:"What do you do for work?"},
      {speaker:"Noah",german:"Ich studiere Informatik und arbeite am Wochenende.",english:"I study computer science and work at the weekend."},
      {speaker:"Mia",german:"Kannst du heute lernen?",english:"Can you study today?"},
      {speaker:"Noah",german:"Nein, ich muss arbeiten. Morgen möchte ich lernen.",english:"No, I have to work. Tomorrow I would like to study."}
    ],
    vocabulary:[
      {german:"arbeiten",english:"to work"},{german:"studieren",english:"to study at university"},{german:"der Beruf",english:"occupation"},
      {german:"können",english:"can / be able to"},{german:"müssen",english:"must / have to"},{german:"wollen",english:"to want"},
      {german:"möchten",english:"would like"}
    ],
    explanation:[
      {heading:"Modal verb plus infinitive",body:"The modal verb is conjugated; the main verb stays in the infinitive at the end: Ich kann kochen. Wir müssen Deutsch lernen."},
      {heading:"Common forms",body:"ich kann, du kannst, er/sie kann, wir können; ich muss, du musst, er/sie muss, wir müssen; ich will, du willst, er/sie will, wir wollen."},
      {heading:"Want and would like",body:"Wollen expresses a direct want. Möchten is often more polite, especially when making a request. They are not interchangeable in every situation."}
    ],
    exercises:[
      {id:"a1-work-1",type:"multiple_choice",prompt:"Complete: Ich ___ heute lernen.",options:[{id:"a",label:"muss"},{id:"b",label:"musst"},{id:"c",label:"müssen"}],correctOptionId:"a",explanation:"The ich form of müssen is muss."},
      {id:"a1-work-2",type:"text_entry",prompt:"Complete: Wir können Deutsch ___.",acceptedAnswers:["lernen"],placeholder:"Infinitive",explanation:"After a modal verb, use the infinitive at the end: lernen."},
      {id:"a1-work-3",type:"sentence_order",prompt:"Build: “I want to work.”",tokens:[{id:"ich",text:"Ich"},{id:"will",text:"will"},{id:"arbeiten",text:"arbeiten."}],correctOrder:["ich","will","arbeiten"],explanation:"Ich will arbeiten. The infinitive goes at the end."},
      {id:"a1-work-4",type:"matching",prompt:"Match the modal verbs.",pairs:[{id:"koennen",left:"können",right:"can / be able to"},{id:"muessen",left:"müssen",right:"must / have to"},{id:"wollen",left:"wollen",right:"to want"}],explanation:"These modal verbs express ability, necessity and intention."}
    ]
  },
  {
    id:"a1-u4-l2-hobbies", level:"A1", unit:"Unit 4 · Work, study and free time", title:"Hobbies and separable verbs", estimatedMinutes:35,
    objective:"Talk about hobbies and weekend activities using gern and common separable verbs.",
    introduction:"Use gern after a verb to say that you like doing something. Some German verbs have a prefix that separates and moves to the end of a main clause.",
    dialogue:[
      {speaker:"Lea",german:"Was machst du am Wochenende?",english:"What do you do at the weekend?"},
      {speaker:"Ben",german:"Ich sehe gern Filme und treffe Freunde.",english:"I like watching films and meeting friends."},
      {speaker:"Lea",german:"Stehst du am Sonntag früh auf?",english:"Do you get up early on Sunday?"},
      {speaker:"Ben",german:"Nein, ich schlafe lange. Am Nachmittag kaufe ich ein.",english:"No, I sleep late. In the afternoon I go shopping."}
    ],
    vocabulary:[
      {german:"gern",english:"like doing / gladly"},{german:"lieber",english:"prefer"},{german:"Musik hören",english:"to listen to music"},
      {german:"Freunde treffen",english:"to meet friends"},{german:"fernsehen",english:"to watch television"},{german:"einkaufen",english:"to shop"},
      {german:"aufräumen",english:"to tidy up"},{german:"anrufen",english:"to call"}
    ],
    explanation:[
      {heading:"Say what you like doing",body:"Place gern after the conjugated verb: Ich höre gern Musik. Lieber expresses preference: Ich lese lieber."},
      {heading:"Separable verbs in main clauses",body:"A separable prefix moves to the end: Ich stehe früh auf. Wir kaufen am Samstag ein. Sie ruft ihre Freundin an."},
      {heading:"With a modal verb",body:"After a modal verb, the separable verb usually stays together as an infinitive at the end: Ich muss früh aufstehen."}
    ],
    exercises:[
      {id:"a1-hobby-1",type:"multiple_choice",prompt:"Complete: Ich stehe um sieben Uhr ___.",options:[{id:"a",label:"auf"},{id:"b",label:"an"},{id:"c",label:"ein"}],correctOptionId:"a",explanation:"Aufstehen separates in the main clause: stehe … auf."},
      {id:"a1-hobby-2",type:"text_entry",prompt:"Complete: Ich muss heute ___. (tidy up)",acceptedAnswers:["aufräumen"],placeholder:"Infinitive",explanation:"After muss, use the full infinitive aufräumen at the end."},
      {id:"a1-hobby-3",type:"sentence_order",prompt:"Build: “On Saturday we go shopping.”",tokens:[{id:"samstag",text:"Am Samstag"},{id:"kaufen",text:"kaufen"},{id:"wir",text:"wir"},{id:"ein",text:"ein."}],correctOrder:["samstag","kaufen","wir","ein"],explanation:"Am Samstag kaufen wir ein."},
      {id:"a1-hobby-4",type:"matching",prompt:"Match the hobby phrases.",pairs:[{id:"musik",left:"Musik hören",right:"to listen to music"},{id:"filme",left:"Filme sehen",right:"to watch films"},{id:"freunde",left:"Freunde treffen",right:"to meet friends"}],explanation:"Use these phrases to talk about free time."}
    ]
  },
  {
    id:"a1-u5-l1-directions", level:"A1", unit:"Unit 5 · Around town", title:"Places and directions", estimatedMinutes:35,
    objective:"Ask where a place is and understand or give short directions.",
    introduction:"Use Entschuldigung to open a polite question. Formal imperative forms are useful when asking strangers for directions.",
    dialogue:[
      {speaker:"Tourist",german:"Entschuldigung, wo ist der Bahnhof?",english:"Excuse me, where is the train station?"},
      {speaker:"Passantin",german:"Gehen Sie geradeaus und dann links.",english:"Go straight ahead and then left."},
      {speaker:"Tourist",german:"Ist der Bahnhof weit?",english:"Is the station far?"},
      {speaker:"Passantin",german:"Nein, er ist neben dem Rathaus.",english:"No, it is next to the town hall."}
    ],
    vocabulary:[
      {german:"der Bahnhof",english:"train station"},{german:"die Apotheke",english:"pharmacy"},{german:"das Rathaus",english:"town hall"},
      {german:"die Haltestelle",english:"stop"},{german:"geradeaus",english:"straight ahead"},{german:"links",english:"left"},
      {german:"rechts",english:"right"},{german:"abbiegen",english:"to turn"}
    ],
    explanation:[
      {heading:"Ask politely",body:"Entschuldigung, wo ist …? is a polite way to ask for a place. Add bitte when you need help or clarification."},
      {heading:"Formal imperative",body:"For directions to a stranger, use forms such as Gehen Sie geradeaus, Biegen Sie links ab and Nehmen Sie den Bus."},
      {heading:"Useful direction sequence",body:"Use zuerst (first), dann (then) and danach (after that) to make a route easy to follow."}
    ],
    exercises:[
      {id:"a1-directions-1",type:"multiple_choice",prompt:"Which phrase means “straight ahead”?",options:[{id:"a",label:"geradeaus"},{id:"b",label:"gegenüber"},{id:"c",label:"hinter"}],correctOptionId:"a",explanation:"Geradeaus means straight ahead."},
      {id:"a1-directions-2",type:"text_entry",prompt:"Complete: Biegen Sie ___ ab. (left)",acceptedAnswers:["links"],placeholder:"Direction",explanation:"Links means left."},
      {id:"a1-directions-3",type:"sentence_order",prompt:"Build the polite instruction: “Go straight ahead.”",tokens:[{id:"gehen",text:"Gehen"},{id:"sie",text:"Sie"},{id:"geradeaus",text:"geradeaus."}],correctOrder:["gehen","sie","geradeaus"],explanation:"Gehen Sie geradeaus."},
      {id:"a1-directions-4",type:"matching",prompt:"Match the places.",pairs:[{id:"bahnhof",left:"der Bahnhof",right:"train station"},{id:"apotheke",left:"die Apotheke",right:"pharmacy"},{id:"rathaus",left:"das Rathaus",right:"town hall"}],explanation:"These are common places in a town."}
    ]
  },
  {
    id:"a1-u5-l2-transport", level:"A1", unit:"Unit 5 · Around town", title:"Getting around by public transport", estimatedMinutes:35,
    objective:"Ask how to reach a place and understand simple public-transport instructions.",
    introduction:"Learn common transport phrases with mit and destinations with zum or zur. These contractions are frequent in everyday directions.",
    dialogue:[
      {speaker:"Mia",german:"Wie komme ich zum Museum?",english:"How do I get to the museum?"},
      {speaker:"Noah",german:"Fahren Sie mit der Straßenbahn bis zum Marktplatz.",english:"Take the tram as far as the market square."},
      {speaker:"Mia",german:"Und dann?",english:"And then?"},
      {speaker:"Noah",german:"Gehen Sie fünf Minuten zu Fuß. Das Museum ist gegenüber dem Park.",english:"Walk for five minutes. The museum is opposite the park."}
    ],
    vocabulary:[
      {german:"die Straßenbahn",english:"tram"},{german:"die U-Bahn",english:"underground"},{german:"der Zug",english:"train"},
      {german:"die Fahrkarte",english:"ticket"},{german:"aussteigen",english:"to get off"},{german:"umsteigen",english:"to change transport"},
      {german:"zum Bahnhof",english:"to the station"},{german:"zur Apotheke",english:"to the pharmacy"}
    ],
    explanation:[
      {heading:"Transport with mit",body:"Common phrases use mit plus dative: mit dem Bus, mit der Bahn, mit der Straßenbahn. Learn these useful combinations."},
      {heading:"zum and zur",body:"Zum is short for zu dem; zur is short for zu der. Say zum Bahnhof and zur Apotheke."},
      {heading:"Travel instructions",body:"Use aussteigen to get off and umsteigen to change to another bus or train. Ask Wo muss ich aussteigen? when you need to know where to get off."}
    ],
    exercises:[
      {id:"a1-transport-1",type:"multiple_choice",prompt:"Complete: Ich fahre mit ___ Bus.",options:[{id:"a",label:"dem"},{id:"b",label:"den"},{id:"c",label:"der"}],correctOptionId:"a",explanation:"Mit takes the dative; der Bus becomes dem Bus."},
      {id:"a1-transport-2",type:"text_entry",prompt:"Complete: Ich fahre ___ Bahnhof. (zu + dem)",acceptedAnswers:["zum"],placeholder:"Contraction",explanation:"zu dem contracts to zum."},
      {id:"a1-transport-3",type:"multiple_choice",prompt:"What does umsteigen mean?",options:[{id:"a",label:"to change transport"},{id:"b",label:"to get off"},{id:"c",label:"to buy a ticket"}],correctOptionId:"a",explanation:"Umsteigen means to change buses or trains."},
      {id:"a1-transport-4",type:"matching",prompt:"Match the travel phrases.",pairs:[{id:"bus",left:"mit dem Bus",right:"by bus"},{id:"bahn",left:"mit der Bahn",right:"by train"},{id:"fuss",left:"zu Fuß",right:"on foot"}],explanation:"These are useful ways to describe how you travel."}
    ]
  },
  {
    id:"a1-u6-l1-invitations", level:"A1", unit:"Unit 6 · Invitations and messages", title:"Invitations and reasons", estimatedMinutes:35,
    objective:"Invite someone, accept or decline politely and give a simple reason.",
    introduction:"Use a question or invitation phrase to suggest an activity. Use weil to give a reason; the conjugated verb goes to the end of the weil clause.",
    dialogue:[
      {speaker:"Anna",german:"Hast du am Samstag Zeit? Möchtest du ins Kino gehen?",english:"Are you free on Saturday? Would you like to go to the cinema?"},
      {speaker:"Sam",german:"Ja, gern! Um wie viel Uhr?",english:"Yes, gladly! At what time?"},
      {speaker:"Anna",german:"Um sieben. Wir treffen uns vor dem Kino.",english:"At seven. We will meet in front of the cinema."},
      {speaker:"Sam",german:"Tut mir leid, ich kann nicht, weil ich arbeiten muss.",english:"I'm sorry, I can't because I have to work."}
    ],
    vocabulary:[
      {german:"Hast du Lust auf …?",english:"Do you feel like …?"},{german:"Möchtest du …?",english:"Would you like …?"},
      {german:"Ja, gern!",english:"Yes, gladly!"},{german:"Das klingt gut.",english:"That sounds good."},
      {german:"Leider kann ich nicht.",english:"Unfortunately I can't."},{german:"weil",english:"because"},
      {german:"der Termin",english:"appointment"},{german:"die Einladung",english:"invitation"}
    ],
    explanation:[
      {heading:"Invite and respond",body:"Möchtest du …? is a friendly invitation. Accept with Ja, gern! or Das klingt gut. Decline politely with Leider kann ich nicht or Tut mir leid."},
      {heading:"Give a reason with weil",body:"A weil clause gives a reason. The conjugated verb moves to the end: Ich bleibe zu Hause, weil ich müde bin. A comma separates the clauses in writing."},
      {heading:"Modal verb at the end",body:"If the weil clause contains a modal verb, the modal verb goes to the end: … weil ich arbeiten muss."}
    ],
    exercises:[
      {id:"a1-invite-1",type:"multiple_choice",prompt:"Choose a friendly acceptance.",options:[{id:"a",label:"Ja, gern!"},{id:"b",label:"Leider kann ich nicht."}],correctOptionId:"a",explanation:"Ja, gern! is a friendly acceptance."},
      {id:"a1-invite-2",type:"text_entry",prompt:"Complete: Ich bleibe zu Hause, weil ich müde ___.",acceptedAnswers:["bin"],placeholder:"Verb",explanation:"The conjugated verb goes to the end of the weil clause."},
      {id:"a1-invite-3",type:"sentence_order",prompt:"Build the reason: “because I have to work”",tokens:[{id:"weil",text:"weil"},{id:"ich",text:"ich"},{id:"arbeiten",text:"arbeiten"},{id:"muss",text:"muss"}],correctOrder:["weil","ich","arbeiten","muss"],explanation:"weil ich arbeiten muss — the modal verb is last."},
      {id:"a1-invite-4",type:"matching",prompt:"Match invitation responses.",pairs:[{id:"accept",left:"Ja, gern!",right:"Yes, gladly!"},{id:"decline",left:"Leider kann ich nicht.",right:"Unfortunately I can't."},{id:"other",left:"Vielleicht ein anderes Mal.",right:"Maybe another time."}],explanation:"These phrases help you accept or decline politely."}
    ]
  },
  {
    id:"a1-u6-l2-integrated", level:"A1", unit:"Unit 6 · Invitations and messages", title:"Integrated A1 communication", estimatedMinutes:40,
    objective:"Combine routines, invitations, transport and simple reasons in a supported everyday exchange.",
    introduction:"This final lesson brings the course together. Listen for practical details, read the model exchange and use the patterns to arrange an activity.",
    dialogue:[
      {speaker:"Lea",german:"Wie sieht deine Woche aus?",english:"What does your week look like?"},
      {speaker:"Ben",german:"Ich arbeite von Montag bis Freitag. Am Abend lerne ich Deutsch.",english:"I work from Monday to Friday. In the evening I study German."},
      {speaker:"Lea",german:"Möchtest du am Samstag mit uns ins Museum gehen?",english:"Would you like to go to the museum with us on Saturday?"},
      {speaker:"Ben",german:"Ja, gern. Wie komme ich dorthin?",english:"Yes, gladly. How do I get there?"},
      {speaker:"Lea",german:"Fahr mit der Straßenbahn bis zum Marktplatz. Dann gehst du fünf Minuten zu Fuß.",english:"Take the tram as far as the market square. Then walk for five minutes."},
      {speaker:"Ben",german:"Super. Um drei Uhr vor dem Eingang?",english:"Great. At three o'clock in front of the entrance?"},
      {speaker:"Lea",german:"Genau. Bis Samstag!",english:"Exactly. See you Saturday!"}
    ],
    vocabulary:[
      {german:"Wie sieht deine Woche aus?",english:"What does your week look like?"},{german:"von Montag bis Freitag",english:"from Monday to Friday"},
      {german:"dorthin",english:"there / to that place"},{german:"der Eingang",english:"entrance"},
      {german:"genau",english:"exactly"},{german:"Bis Samstag!",english:"See you on Saturday!"}
    ],
    explanation:[
      {heading:"Combine familiar patterns",body:"Use a time phrase first, keep the conjugated verb in position two, and place an infinitive at the end after a modal verb."},
      {heading:"Check and confirm details",body:"Repeat the day, time or meeting place as a question to confirm: Um drei Uhr vor dem Eingang? Use Genau or Ja, das stimmt to confirm."},
      {heading:"Mediation",body:"If a friend understands only a little German, relay the essential details in simple language: the day, time, place and transport. Keep the information accurate and leave out unnecessary detail."}
    ],
    exercises:[
      {id:"a1-integrated-1",type:"multiple_choice",prompt:"On which days does Ben work?",options:[{id:"a",label:"Monday to Friday"},{id:"b",label:"Saturday and Sunday"},{id:"c",label:"Only Monday"}],correctOptionId:"a",explanation:"Ben says: Ich arbeite von Montag bis Freitag."},
      {id:"a1-integrated-2",type:"text_entry",prompt:"Complete: Ich lerne am Abend ___. (German)",acceptedAnswers:["Deutsch"],placeholder:"Language",explanation:"Deutsch means German."},
      {id:"a1-integrated-3",type:"sentence_order",prompt:"Build: “We meet at three.”",tokens:[{id:"wir",text:"Wir"},{id:"treffen",text:"treffen"},{id:"uns",text:"uns"},{id:"um",text:"um"},{id:"drei",text:"drei"},{id:"uhr",text:"Uhr."}],correctOrder:["wir","treffen","uns","um","drei","uhr"],explanation:"Wir treffen uns um drei Uhr."},
      {id:"a1-integrated-4",type:"matching",prompt:"Match the meeting details.",pairs:[{id:"samstag",left:"am Samstag",right:"on Saturday"},{id:"drei",left:"um drei Uhr",right:"at three o'clock"},{id:"eingang",left:"vor dem Eingang",right:"in front of the entrance"}],explanation:"Confirm day, time and meeting place before you finish the conversation."}
    ]
  }
];
