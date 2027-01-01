import type { Lesson } from "@/lib/lesson-types";

export const a2Lessons: Lesson[] = [
  {
    id:"a2-u1-l1-location",level:"A2",unit:"Unit 1 · Housing and neighbourhood",title:"Rooms, furniture and dative location",estimatedMinutes:40,
    objective:"Describe where objects are and ask about locations using common dative phrases.",
    introduction:"Use Wo? to ask about a location. Many location phrases with in, an, auf, neben and vor use the dative case. Learn the article together with the noun.",
    dialogue:[
      {speaker:"Mia",german:"Wo steht der Schreibtisch?",english:"Where is the desk?"},
      {speaker:"Noah",german:"Er steht am Fenster, neben dem Regal.",english:"It is by the window, next to the shelf."},
      {speaker:"Mia",german:"Und wo liegt der Teppich?",english:"And where is the rug?"},
      {speaker:"Noah",german:"Er liegt vor dem Sofa.",english:"It is in front of the sofa."}
    ],
    vocabulary:[
      {german:"das Regal",english:"shelf / bookcase"},{german:"der Schreibtisch",english:"desk"},{german:"der Teppich",english:"rug"},
      {german:"das Sofa",english:"sofa"},{german:"am Fenster",english:"by the window"},{german:"neben dem Regal",english:"next to the shelf"},
      {german:"vor dem Sofa",english:"in front of the sofa"}
    ],
    explanation:[
      {heading:"Location: Wo?",body:"Ask Wo? when you want to know where something is. Common phrases include im Zimmer (in the room), am Fenster (by the window), neben dem Sofa and vor der Tür."},
      {heading:"Dative articles",body:"In these location phrases, masculine and neuter singular often use dem, feminine uses der, and plural uses den plus an -n on the noun where possible: neben dem Tisch, an der Wand, zwischen den Stühlen."},
      {heading:"Position verbs",body:"Use stehen for objects positioned upright, liegen for objects lying flat and hängen for things hanging. Sein is also useful when the position verb is not important."}
    ],
    exercises:[
      {id:"a2-location-1",type:"multiple_choice",prompt:"Complete: Der Stuhl steht neben ___ Tisch.",options:[{id:"a",label:"dem"},{id:"b",label:"den"},{id:"c",label:"der"}],correctOptionId:"a",explanation:"Tisch is masculine; the dative form is dem Tisch."},
      {id:"a2-location-2",type:"text_entry",prompt:"Complete: Das Bild hängt an ___ Wand.",acceptedAnswers:["der"],placeholder:"Article",explanation:"Wand is feminine; the dative form is der Wand."},
      {id:"a2-location-3",type:"sentence_order",prompt:"Build: “The books are in the bookcase.”",tokens:[{id:"die",text:"Die"},{id:"buecher",text:"Bücher"},{id:"stehen",text:"stehen"},{id:"im",text:"im"},{id:"regal",text:"Regal."}],correctOrder:["die","buecher","stehen","im","regal"],explanation:"Die Bücher stehen im Regal."},
      {id:"a2-location-4",type:"matching",prompt:"Match the location phrases.",pairs:[{id:"im",left:"im Zimmer",right:"in the room"},{id:"am",left:"am Fenster",right:"by the window"},{id:"neben",left:"neben dem Sofa",right:"next to the sofa"}],explanation:"These common location phrases use dative forms."}
    ]
  },
  {
    id:"a2-u1-l2-moving",level:"A2",unit:"Unit 1 · Housing and neighbourhood",title:"Moving and two-way prepositions",estimatedMinutes:40,
    objective:"Explain where furniture is placed and distinguish location from destination.",
    introduction:"Two-way prepositions can take dative for a location (Wo?) and accusative for a destination or change of position (Wohin?).",
    dialogue:[
      {speaker:"Lea",german:"Wohin stellst du den Tisch?",english:"Where are you putting the table?"},
      {speaker:"Ben",german:"Ich stelle ihn an die Wand.",english:"I am putting it against the wall."},
      {speaker:"Lea",german:"Und wohin kommt das Sofa?",english:"And where is the sofa going?"},
      {speaker:"Ben",german:"Es kommt vor das Fenster.",english:"It is going in front of the window."}
    ],
    vocabulary:[
      {german:"stellen",english:"to put / place upright"},{german:"legen",english:"to lay / put flat"},{german:"hängen",english:"to hang"},
      {german:"die Wand",english:"wall"},{german:"die Ecke",english:"corner"},{german:"umziehen",english:"to move house"},
      {german:"einziehen",english:"to move in"},{german:"ausziehen",english:"to move out"}
    ],
    explanation:[
      {heading:"Wo? or Wohin?",body:"Dative describes a location: Der Tisch steht an der Wand. Accusative describes a destination: Ich stelle den Tisch an die Wand."},
      {heading:"Choose the right verb",body:"Stehen, liegen and hängen often describe a state. Stellen, legen and hängen can describe placing something. The verb and the question help you choose the case."},
      {heading:"Two-way prepositions",body:"Common two-way prepositions include in, an, auf, neben, unter, über, vor, hinter and zwischen. Learn them in contrasting location/destination pairs."}
    ],
    exercises:[
      {id:"a2-moving-1",type:"multiple_choice",prompt:"Complete the location: Das Bild hängt über ___ Sofa.",options:[{id:"a",label:"dem"},{id:"b",label:"das"}],correctOptionId:"a",explanation:"This describes where the picture is: dative dem Sofa."},
      {id:"a2-moving-2",type:"text_entry",prompt:"Complete the destination: Ich hänge das Bild über ___ Sofa.",acceptedAnswers:["das"],placeholder:"Article",explanation:"This describes where the picture is being placed: accusative das Sofa."},
      {id:"a2-moving-3",type:"sentence_order",prompt:"Build: “I put the lamp on the table.”",tokens:[{id:"ich",text:"Ich"},{id:"stelle",text:"stelle"},{id:"die",text:"die"},{id:"lampe",text:"Lampe"},{id:"auf",text:"auf"},{id:"den",text:"den"},{id:"tisch",text:"Tisch."}],correctOrder:["ich","stelle","die","lampe","auf","den","tisch"],explanation:"Ich stelle die Lampe auf den Tisch. The destination takes accusative."},
      {id:"a2-moving-4",type:"matching",prompt:"Match the question and case.",pairs:[{id:"wo",left:"Wo? — location",right:"Dative"},{id:"wohin",left:"Wohin? — destination",right:"Accusative"}],explanation:"With two-way prepositions, location commonly uses dative and destination uses accusative."}
    ]
  },
  {
    id:"a2-u2-l1-trips",level:"A2",unit:"Unit 2 · Travel and accommodation",title:"Talking about past trips with Perfekt",estimatedMinutes:40,
    objective:"Recount a short trip using Perfekt with haben and sein.",
    introduction:"Perfekt uses a present-tense auxiliary and a past participle. Many transitive verbs use haben; a number of movement and change-of-state verbs use sein.",
    dialogue:[
      {speaker:"Mia",german:"Wie war dein Wochenende?",english:"How was your weekend?"},
      {speaker:"Noah",german:"Ich bin nach Hamburg gefahren.",english:"I travelled to Hamburg."},
      {speaker:"Mia",german:"Was hast du dort gemacht?",english:"What did you do there?"},
      {speaker:"Noah",german:"Ich habe den Hafen besucht und Fisch gegessen.",english:"I visited the harbour and ate fish."}
    ],
    vocabulary:[
      {german:"fahren — ist gefahren",english:"to travel / go by vehicle"},{german:"besuchen — hat besucht",english:"to visit"},
      {german:"essen — hat gegessen",english:"to eat"},{german:"sehen — hat gesehen",english:"to see"},
      {german:"der Hafen",english:"harbour"},{german:"die Reise",english:"trip"},{german:"unterwegs",english:"on the way"}
    ],
    explanation:[
      {heading:"Perfekt structure",body:"Use a present-tense form of haben or sein plus the past participle: Ich habe ein Museum besucht. Wir sind nach Berlin gefahren."},
      {heading:"Choose the auxiliary",body:"Many verbs with a direct object use haben. A number of verbs expressing movement or a change of state use sein: fahren — ist gefahren; ankommen — ist angekommen. Learn common combinations."},
      {heading:"Participle forms",body:"Many regular verbs use ge- plus the stem plus -t: gemacht. Common irregular verbs have forms such as gegessen, gesehen and gefahren. Prefixes affect the pattern, so learn frequent forms individually."}
    ],
    exercises:[
      {id:"a2-trips-1",type:"multiple_choice",prompt:"Complete: Ich ___ ein Museum besucht.",options:[{id:"a",label:"habe"},{id:"b",label:"bin"}],correctOptionId:"a",explanation:"Besuchen takes haben in Perfekt: habe besucht."},
      {id:"a2-trips-2",type:"text_entry",prompt:"Complete: Wir ___ nach Köln gefahren.",acceptedAnswers:["sind"],placeholder:"Auxiliary",explanation:"Fahren to a destination commonly uses sein: sind gefahren."},
      {id:"a2-trips-3",type:"sentence_order",prompt:"Build: “Yesterday I saw a film.”",tokens:[{id:"gestern",text:"Gestern"},{id:"habe",text:"habe"},{id:"ich",text:"ich"},{id:"einen",text:"einen"},{id:"film",text:"Film"},{id:"gesehen",text:"gesehen."}],correctOrder:["gestern","habe","ich","einen","film","gesehen"],explanation:"Gestern habe ich einen Film gesehen."},
      {id:"a2-trips-4",type:"matching",prompt:"Match the infinitive and participle.",pairs:[{id:"essen",left:"essen",right:"gegessen"},{id:"sehen",left:"sehen",right:"gesehen"},{id:"besuchen",left:"besuchen",right:"besucht"}],explanation:"These are common participles used when recounting a trip."}
    ]
  },
  {
    id:"a2-u2-l2-hotel",level:"A2",unit:"Unit 2 · Travel and accommodation",title:"Hotels, tickets and travel problems",estimatedMinutes:40,
    objective:"Check into accommodation, ask about tickets and explain a simple travel problem.",
    introduction:"Use polite service phrases to confirm a reservation and ask for help. In everyday German, frequent past forms of sein, haben and modal verbs often use Präteritum.",
    dialogue:[
      {speaker:"Gast",german:"Guten Abend. Ich habe ein Zimmer reserviert.",english:"Good evening. I have reserved a room."},
      {speaker:"Rezeption",german:"Auf welchen Namen?",english:"Under what name?"},
      {speaker:"Gast",german:"Auf den Namen Weber. Ist das Frühstück inklusive?",english:"Under the name Weber. Is breakfast included?"},
      {speaker:"Rezeption",german:"Ja, von sieben bis zehn Uhr.",english:"Yes, from seven to ten."}
    ],
    vocabulary:[
      {german:"reservieren",english:"to reserve"},{german:"die Buchung",english:"booking"},{german:"die Rezeption",english:"reception"},
      {german:"der Aufzug",english:"lift"},{german:"inklusive",english:"included"},{german:"verspätet",english:"delayed"},
      {german:"umsteigen",english:"to change transport"},{german:"Ich habe ein Problem mit …",english:"I have a problem with …"}
    ],
    explanation:[
      {heading:"Useful hotel questions",body:"Ask Auf welchen Namen? to confirm the booking name, Ist das Frühstück inklusive? about breakfast, and Wo ist der Aufzug? to ask for the lift."},
      {heading:"Frequent Präteritum forms",body:"In everyday German, sein and haben often use Präteritum: Ich war müde; wir hatten keine Zeit. Modal verbs also commonly use it: Ich musste warten; ich konnte nicht schlafen."},
      {heading:"Report a travel problem",body:"Use Ich habe ein Problem mit … or Der Zug ist verspätet. Then ask for the next practical step: Was kann ich machen? or Wann fährt der nächste Zug?"}
    ],
    exercises:[
      {id:"a2-hotel-1",type:"multiple_choice",prompt:"Complete: Gestern ___ ich im Hotel.",options:[{id:"a",label:"war"},{id:"b",label:"habe gewesen"}],correctOptionId:"a",explanation:"War is the common Präteritum form of sein."},
      {id:"a2-hotel-2",type:"text_entry",prompt:"Complete: Wir ___ keine Fahrkarten.",acceptedAnswers:["hatten"],placeholder:"Past form",explanation:"Hatten is the Präteritum form of haben for wir."},
      {id:"a2-hotel-3",type:"multiple_choice",prompt:"What does Der Zug ist verspätet mean?",options:[{id:"a",label:"The train is delayed."},{id:"b",label:"The train is cancelled."},{id:"c",label:"The train is full."}],correctOptionId:"a",explanation:"Verspätet means delayed."},
      {id:"a2-hotel-4",type:"matching",prompt:"Match the travel service words.",pairs:[{id:"buchung",left:"die Buchung",right:"booking"},{id:"rezeption",left:"die Rezeption",right:"reception"},{id:"aufzug",left:"der Aufzug",right:"lift"}],explanation:"These words are useful at a hotel."}
    ]
  },
  {
    id:"a2-u3-l1-symptoms",level:"A2",unit:"Unit 3 · Health and everyday problems",title:"Symptoms and reflexive verbs",estimatedMinutes:40,
    objective:"Describe a common symptom and explain how you feel using reflexive verbs.",
    introduction:"Some German verbs use a reflexive pronoun. The pronoun changes with the subject: ich fühle mich, du fühlst dich, wir fühlen uns.",
    dialogue:[
      {speaker:"Lea",german:"Was fehlt dir?",english:"What is wrong?"},
      {speaker:"Ben",german:"Ich fühle mich heute nicht gut. Mein Kopf tut weh.",english:"I don't feel well today. My head hurts."},
      {speaker:"Lea",german:"Seit wann fühlst du dich so?",english:"Since when have you felt like this?"},
      {speaker:"Ben",german:"Seit gestern Abend.",english:"Since yesterday evening."}
    ],
    vocabulary:[
      {german:"der Kopf",english:"head"},{german:"der Rücken",english:"back"},{german:"der Bauch",english:"stomach / abdomen"},
      {german:"weh tun",english:"to hurt"},{german:"sich fühlen",english:"to feel"},{german:"sich ausruhen",english:"to rest"},
      {german:"sich erkälten",english:"to catch a cold"},{german:"seit gestern",english:"since yesterday"}
    ],
    explanation:[
      {heading:"Reflexive pronouns",body:"A reflexive verb uses a pronoun that refers back to the subject: ich fühle mich, du fühlst dich, er/sie fühlt sich, wir fühlen uns, ihr fühlt euch, sie/Sie fühlen sich."},
      {heading:"Learn the whole phrase",body:"Learn frequent patterns as chunks: sich ausruhen, sich erkälten, sich besser fühlen. Some reflexive verbs use accusative and others use dative in particular constructions."},
      {heading:"Use seit for a continuing situation",body:"Use seit with a present-tense verb when something started in the past and continues now: Ich habe seit gestern Kopfschmerzen; Ich fühle mich seit gestern nicht gut."}
    ],
    exercises:[
      {id:"a2-symptoms-1",type:"multiple_choice",prompt:"Complete: Ich fühle ___ heute gut.",options:[{id:"a",label:"mich"},{id:"b",label:"dich"},{id:"c",label:"uns"}],correctOptionId:"a",explanation:"The reflexive pronoun for ich is mich."},
      {id:"a2-symptoms-2",type:"text_entry",prompt:"Complete: Wir ruhen ___ aus.",acceptedAnswers:["uns"],placeholder:"Reflexive pronoun",explanation:"The reflexive pronoun for wir is uns."},
      {id:"a2-symptoms-3",type:"sentence_order",prompt:"Build: “I don't feel well.”",tokens:[{id:"ich",text:"Ich"},{id:"fuehle",text:"fühle"},{id:"mich",text:"mich"},{id:"nicht",text:"nicht"},{id:"gut",text:"gut."}],correctOrder:["ich","fuehle","mich","nicht","gut"],explanation:"Ich fühle mich nicht gut."},
      {id:"a2-symptoms-4",type:"matching",prompt:"Match the health phrases.",pairs:[{id:"kopf",left:"der Kopf",right:"head"},{id:"ruecken",left:"der Rücken",right:"back"},{id:"bauch",left:"der Bauch",right:"stomach / abdomen"}],explanation:"These words help describe common symptoms."}
    ]
  },
  {
    id:"a2-u3-l2-appointments",level:"A2",unit:"Unit 3 · Health and everyday problems",title:"Appointments, advice and past experiences",estimatedMinutes:40,
    objective:"Arrange a routine appointment, understand simple advice and describe a past difficulty.",
    introduction:"Use sollten for advice and müssen for necessity. Frequent modal verbs often use Präteritum when describing a past situation.",
    dialogue:[
      {speaker:"Patient",german:"Guten Tag. Ich brauche einen Termin.",english:"Good afternoon. I need an appointment."},
      {speaker:"Praxis",german:"Was ist das Problem?",english:"What is the problem?"},
      {speaker:"Patient",german:"Ich habe seit zwei Tagen Rückenschmerzen.",english:"I have had back pain for two days."},
      {speaker:"Praxis",german:"Können Sie morgen um zehn Uhr kommen?",english:"Can you come tomorrow at ten?"}
    ],
    vocabulary:[
      {german:"einen Termin vereinbaren",english:"to arrange an appointment"},{german:"die Schmerzen",english:"pain"},
      {german:"die Praxis",english:"medical practice / clinic"},{german:"die Apotheke",english:"pharmacy"},
      {german:"sollten",english:"should"},{german:"müssen",english:"must / have to"},{german:"besser werden",english:"to get better"}
    ],
    explanation:[
      {heading:"Advice with sollten",body:"Use sollten to give advice: Sie sollten sich ausruhen. It is less strong than müssen, which expresses necessity."},
      {heading:"Past modal forms",body:"Frequent modal verbs often use Präteritum: ich musste, ich konnte, ich wollte. Example: Gestern musste ich lange warten."},
      {heading:"Confirm an appointment",body:"Repeat the day and time to confirm: Also morgen um zehn Uhr? Ask Haben Sie noch einen Termin frei? if you need another option."}
    ],
    exercises:[
      {id:"a2-appointments-1",type:"multiple_choice",prompt:"Complete: Sie ___ mehr Wasser trinken.",options:[{id:"a",label:"sollten"},{id:"b",label:"soll"}],correctOptionId:"a",explanation:"Sie sollten is the polite advice form."},
      {id:"a2-appointments-2",type:"text_entry",prompt:"Complete: Gestern ___ ich lange warten.",acceptedAnswers:["musste"],placeholder:"Past modal form",explanation:"The Präteritum form for ich is musste."},
      {id:"a2-appointments-3",type:"sentence_order",prompt:"Build: “Do you have an appointment tomorrow?”",tokens:[{id:"haben",text:"Haben"},{id:"sie",text:"Sie"},{id:"morgen",text:"morgen"},{id:"einen",text:"einen"},{id:"termin",text:"Termin?"}],correctOrder:["haben","sie","morgen","einen","termin"],explanation:"Haben Sie morgen einen Termin?"},
      {id:"a2-appointments-4",type:"matching",prompt:"Match the appointment phrases.",pairs:[{id:"termin",left:"einen Termin vereinbaren",right:"to arrange an appointment"},{id:"praxis",left:"die Praxis",right:"clinic / practice"},{id:"schmerzen",left:"die Schmerzen",right:"pain"}],explanation:"These phrases are useful in a routine appointment exchange."}
    ]
  },
  {
    id:"a2-u4-l1-reasons",level:"A2",unit:"Unit 4 · Work and education",title:"Work tasks and subordinate clauses",estimatedMinutes:40,
    objective:"Describe work or study tasks and give reasons with weil and dass.",
    introduction:"After weil and dass, the conjugated verb normally goes to the end of the subordinate clause. Use a comma to separate the clauses.",
    dialogue:[
      {speaker:"Mia",german:"Warum lernst du Deutsch?",english:"Why are you learning German?"},
      {speaker:"Noah",german:"Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.",english:"I am learning German because I would like to work in Germany."},
      {speaker:"Mia",german:"Was glaubst du? Ist Deutsch schwierig?",english:"What do you think? Is German difficult?"},
      {speaker:"Noah",german:"Ich denke, dass die Aussprache am Anfang schwierig ist.",english:"I think that pronunciation is difficult at the beginning."}
    ],
    vocabulary:[
      {german:"die Aufgabe",english:"task"},{german:"die Besprechung",english:"meeting"},{german:"die Bewerbung",english:"application"},
      {german:"die Erfahrung",english:"experience"},{german:"weil",english:"because"},{german:"dass",english:"that"},
      {german:"pünktlich",english:"punctual"},{german:"verantwortlich für",english:"responsible for"}
    ],
    explanation:[
      {heading:"Reason with weil",body:"A weil clause gives a reason. The conjugated verb moves to the end: Ich lerne, weil ich morgen eine Prüfung habe."},
      {heading:"Report a thought with dass",body:"Use dass to introduce what you think or know: Ich denke, dass die Aufgabe interessant ist. The conjugated verb goes to the end."},
      {heading:"Modal verbs at the end",body:"When a modal verb is in a subordinate clause, it goes at the end after the infinitive: … weil ich arbeiten muss; … weil ich in Deutschland arbeiten möchte."}
    ],
    exercises:[
      {id:"a2-reasons-1",type:"multiple_choice",prompt:"Choose the correct word order.",options:[{id:"a",label:"weil ich heute arbeiten muss"},{id:"b",label:"weil ich muss heute arbeiten"}],correctOptionId:"a",explanation:"The conjugated modal verb muss goes at the end of the weil clause."},
      {id:"a2-reasons-2",type:"text_entry",prompt:"Complete: Ich denke, dass Deutsch interessant ___.",acceptedAnswers:["ist"],placeholder:"Verb",explanation:"The conjugated verb ist goes to the end of the dass clause."},
      {id:"a2-reasons-3",type:"sentence_order",prompt:"Build: “I study because I have an exam tomorrow.”",tokens:[{id:"ich",text:"Ich"},{id:"lerne",text:"lerne"},{id:"weil",text:"weil"},{id:"ich2",text:"ich"},{id:"morgen",text:"morgen"},{id:"eine",text:"eine"},{id:"pruefung",text:"Prüfung"},{id:"habe",text:"habe."}],correctOrder:["ich","lerne","weil","ich2","morgen","eine","pruefung","habe"],explanation:"Ich lerne, weil ich morgen eine Prüfung habe."},
      {id:"a2-reasons-4",type:"matching",prompt:"Match the conjunctions and functions.",pairs:[{id:"weil",left:"weil",right:"because — gives a reason"},{id:"dass",left:"dass",right:"that — introduces a statement"},{id:"wenn",left:"wenn",right:"if / when — introduces a condition or repeated time"}],explanation:"These conjunctions introduce subordinate clauses with verb-final order."}
    ]
  },
  {
    id:"a2-u4-l2-goals",level:"A2",unit:"Unit 4 · Work and education",title:"Courses, goals and infinitive with zu",estimatedMinutes:40,
    objective:"Describe a goal and make a plan using common infinitive-with-zu patterns.",
    introduction:"Some verbs and expressions are followed by zu plus an infinitive. With a separable verb, zu appears between the prefix and verb.",
    dialogue:[
      {speaker:"Lea",german:"Was möchtest du dieses Jahr erreichen?",english:"What would you like to achieve this year?"},
      {speaker:"Ben",german:"Ich plane, eine Prüfung zu machen.",english:"I plan to take an exam."},
      {speaker:"Lea",german:"Hast du schon angefangen, regelmäßig zu lernen?",english:"Have you already started studying regularly?"},
      {speaker:"Ben",german:"Ja, ich versuche, jeden Tag eine halbe Stunde zu üben.",english:"Yes, I try to practise for half an hour every day."}
    ],
    vocabulary:[
      {german:"das Ziel",english:"goal"},{german:"erreichen",english:"to achieve"},{german:"planen",english:"to plan"},
      {german:"versuchen",english:"to try"},{german:"anfangen",english:"to begin"},{german:"regelmäßig",english:"regularly"},
      {german:"die Prüfung",english:"exam"},{german:"sich anmelden",english:"to register"}
    ],
    explanation:[
      {heading:"Infinitive with zu",body:"Some verbs and expressions are followed by zu plus an infinitive: Ich plane, eine Prüfung zu machen. Sie versucht, jeden Tag zu lernen."},
      {heading:"Separable verbs",body:"With a separable verb, zu goes between the prefix and the verb: aufzustehen, einzukaufen, anzufangen."},
      {heading:"After modal verbs",body:"After a modal verb, do not add zu: Ich muss lernen, not Ich muss zu lernen."}
    ],
    exercises:[
      {id:"a2-goals-1",type:"multiple_choice",prompt:"Complete: Ich plane, mehr Deutsch ___ lernen.",options:[{id:"a",label:"zu"},{id:"b",label:"um"},{id:"c",label:"dass"}],correctOptionId:"a",explanation:"Use zu with the infinitive after planen."},
      {id:"a2-goals-2",type:"text_entry",prompt:"Write the infinitive with zu: (aufstehen)",acceptedAnswers:["aufzustehen"],placeholder:"Part of the infinitive",explanation:"With a separable verb, zu goes between prefix and verb: aufzustehen."},
      {id:"a2-goals-3",type:"multiple_choice",prompt:"Choose the correct sentence.",options:[{id:"a",label:"Ich muss lernen."},{id:"b",label:"Ich muss zu lernen."}],correctOptionId:"a",explanation:"Do not use zu after a modal verb."},
      {id:"a2-goals-4",type:"matching",prompt:"Match the goal verbs.",pairs:[{id:"planen",left:"planen",right:"to plan"},{id:"versuchen",left:"versuchen",right:"to try"},{id:"erreichen",left:"erreichen",right:"to achieve"}],explanation:"These verbs help you describe plans and goals."}
    ]
  },
  {
    id:"a2-u5-l1-comparisons",level:"A2",unit:"Unit 5 · Services and administration",title:"Comparisons and shopping choices",estimatedMinutes:40,
    objective:"Compare options and ask about quantities or availability.",
    introduction:"Many short adjectives add -er for the comparative. Use als to compare two things. The superlative often uses am plus the adjective ending in -sten.",
    dialogue:[
      {speaker:"Mia",german:"Welche Jacke gefällt dir besser?",english:"Which jacket do you like better?"},
      {speaker:"Noah",german:"Die blaue ist günstiger, aber die schwarze ist wärmer.",english:"The blue one is cheaper, but the black one is warmer."},
      {speaker:"Mia",german:"Welche Größe brauchst du?",english:"Which size do you need?"},
      {speaker:"Noah",german:"Eine Nummer größer, bitte.",english:"One size bigger, please."}
    ],
    vocabulary:[
      {german:"günstig",english:"inexpensive / good value"},{german:"teuer",english:"expensive"},{german:"bequem",english:"comfortable"},
      {german:"größer / kleiner",english:"bigger / smaller"},{german:"am besten",english:"best"},{german:"die Größe",english:"size"},
      {german:"genug",english:"enough"},{german:"mehr / weniger",english:"more / less"}
    ],
    explanation:[
      {heading:"Comparative",body:"Many short adjectives add -er: klein → kleiner, günstig → günstiger. Use als to compare: Die blaue Jacke ist günstiger als die schwarze."},
      {heading:"Superlative",body:"A common superlative pattern is am plus adjective plus -sten: am günstigsten, am bequemsten. Some frequent adjectives are irregular: gut → besser → am besten."},
      {heading:"Umlaut changes",body:"Some common adjectives add an umlaut in the comparative: groß → größer, warm → wärmer, alt → älter. Learn frequent forms in context."}
    ],
    exercises:[
      {id:"a2-comparison-1",type:"multiple_choice",prompt:"Complete: Mein Zimmer ist ___ als dein Zimmer.",options:[{id:"a",label:"größer"},{id:"b",label:"groß"},{id:"c",label:"am größten"}],correctOptionId:"a",explanation:"Use the comparative plus als: größer als."},
      {id:"a2-comparison-2",type:"text_entry",prompt:"Complete: Dieses Angebot ist am ___. (günstig)",acceptedAnswers:["günstigsten"],placeholder:"Superlative",explanation:"The superlative here is am günstigsten."},
      {id:"a2-comparison-3",type:"sentence_order",prompt:"Build: “The train is faster than the bus.”",tokens:[{id:"der",text:"Der"},{id:"zug",text:"Zug"},{id:"ist",text:"ist"},{id:"schneller",text:"schneller"},{id:"als",text:"als"},{id:"derbus",text:"der Bus."}],correctOrder:["der","zug","ist","schneller","als","derbus"],explanation:"Der Zug ist schneller als der Bus."},
      {id:"a2-comparison-4",type:"matching",prompt:"Match the adjective forms.",pairs:[{id:"gut",left:"gut",right:"besser"},{id:"gross",left:"groß",right:"größer"},{id:"warm",left:"warm",right:"wärmer"}],explanation:"These common comparative forms include irregular changes."}
    ]
  },
  {
    id:"a2-u5-l2-services",level:"A2",unit:"Unit 5 · Services and administration",title:"Forms, quantities and service requests",estimatedMinutes:45,
    objective:"Ask for service information, use quantity words and complete a routine administrative exchange.",
    introduction:"Use quantity expressions such as einige, mehrere, genug and ein bisschen. Indefinite pronouns such as jemand, niemand, etwas and nichts refer to people or things without naming them.",
    dialogue:[
      {speaker:"Kunde",german:"Guten Tag. Ich möchte meine Adresse ändern.",english:"Good afternoon. I would like to change my address."},
      {speaker:"Mitarbeiterin",german:"Haben Sie das Formular dabei?",english:"Do you have the form with you?"},
      {speaker:"Kunde",german:"Ja. Welche Unterlagen brauchen Sie noch?",english:"Yes. Which documents do you still need?"},
      {speaker:"Mitarbeiterin",german:"Bitte zeigen Sie Ihren Ausweis.",english:"Please show your identity document."}
    ],
    vocabulary:[
      {german:"das Formular",english:"form"},{german:"die Unterlage",english:"document"},{german:"der Ausweis",english:"identity document"},
      {german:"die Adresse",english:"address"},{german:"die Bearbeitung",english:"processing"},{german:"ungefähr",english:"approximately"},
      {german:"einige / mehrere",english:"some / several"},{german:"niemand / etwas / nichts",english:"nobody / something / nothing"}
    ],
    explanation:[
      {heading:"Quantity expressions",body:"Use ein bisschen, ein paar, einige, mehrere, genug, zu viel and zu wenig to describe amounts. The form depends on the noun phrase that follows."},
      {heading:"Indefinite pronouns",body:"Jemand means someone, niemand means nobody, etwas means something and nichts means nothing. Example: Niemand ist im Büro; Ich brauche noch etwas."},
      {heading:"Adjective endings in common phrases",body:"Notice frequent patterns: ein neues Formular, eine wichtige Unterlage, mit einem gültigen Ausweis. These examples show endings after different articles and cases; the full declension system is developed over time."}
    ],
    exercises:[
      {id:"a2-services-1",type:"multiple_choice",prompt:"Complete: Ich brauche ___ Informationen.",options:[{id:"a",label:"einige"},{id:"b",label:"einiger"},{id:"c",label:"einiges"}],correctOptionId:"a",explanation:"Informationen is plural; use einige."},
      {id:"a2-services-2",type:"text_entry",prompt:"Complete: Das ist ___ neues Formular.",acceptedAnswers:["ein"],placeholder:"Article",explanation:"Formular is neuter: ein neues Formular."},
      {id:"a2-services-3",type:"multiple_choice",prompt:"What does niemand mean?",options:[{id:"a",label:"nobody"},{id:"b",label:"someone"},{id:"c",label:"something"}],correctOptionId:"a",explanation:"Niemand means nobody."},
      {id:"a2-services-4",type:"matching",prompt:"Match the service documents.",pairs:[{id:"formular",left:"das Formular",right:"form"},{id:"ausweis",left:"der Ausweis",right:"identity document"},{id:"unterlage",left:"die Unterlage",right:"document"}],explanation:"These words are useful in routine administrative exchanges."}
    ]
  },
  {
    id:"a2-u6-l1-experiences",level:"A2",unit:"Unit 6 · Experiences, media and plans",title:"Experiences and connected messages",estimatedMinutes:40,
    objective:"Recount an experience and write a connected message with a clear sequence.",
    introduction:"Use Perfekt for many spoken past events. Frequent Präteritum forms of sein and haben are common for describing states. Connect events with sequencing words.",
    dialogue:[
      {speaker:"Lea",german:"Hast du die Ausstellung gesehen?",english:"Did you see the exhibition?"},
      {speaker:"Ben",german:"Ja, ich bin am Samstag hingegangen. Sie war sehr interessant.",english:"Yes, I went there on Saturday. It was very interesting."},
      {speaker:"Lea",german:"Was hat dir am besten gefallen?",english:"What did you like best?"},
      {speaker:"Ben",german:"Die Fotos. Danach habe ich noch einen Kaffee getrunken.",english:"The photographs. Afterwards I had a coffee."}
    ],
    vocabulary:[
      {german:"die Ausstellung",english:"exhibition"},{german:"die Erfahrung",english:"experience"},{german:"zuerst",english:"first"},
      {german:"danach",english:"afterwards"},{german:"später",english:"later"},{german:"schließlich",english:"finally"},
      {german:"gefallen",english:"to be liked"},{german:"die Nachricht",english:"message / news item"}
    ],
    explanation:[
      {heading:"Connect past events",body:"Use Perfekt for many spoken past events: Ich bin hingegangen; ich habe Fotos gesehen. Use frequent Präteritum forms of sein and haben for states: Es war interessant; ich hatte viel Zeit."},
      {heading:"Sequence words",body:"Zuerst, danach, später and schließlich help the listener follow the order of events."},
      {heading:"Say what you liked",body:"Use gefallen with dative: Die Ausstellung hat mir gefallen. Ask Was hat dir am besten gefallen? to find out what someone liked most."}
    ],
    exercises:[
      {id:"a2-experience-1",type:"multiple_choice",prompt:"Complete: Wir ___ am Sonntag ins Kino gegangen.",options:[{id:"a",label:"sind"},{id:"b",label:"haben"}],correctOptionId:"a",explanation:"Gehen uses sein in Perfekt: sind gegangen."},
      {id:"a2-experience-2",type:"text_entry",prompt:"Complete: Die Ausstellung ___ sehr interessant.",acceptedAnswers:["war"],placeholder:"Past form of sein",explanation:"War is the Präteritum form of sein."},
      {id:"a2-experience-3",type:"sentence_order",prompt:"Build: “Afterwards I drank a coffee.”",tokens:[{id:"danach",text:"Danach"},{id:"habe",text:"habe"},{id:"ich",text:"ich"},{id:"einen",text:"einen"},{id:"kaffee",text:"Kaffee"},{id:"getrunken",text:"getrunken."}],correctOrder:["danach","habe","ich","einen","kaffee","getrunken"],explanation:"Danach habe ich einen Kaffee getrunken."},
      {id:"a2-experience-4",type:"matching",prompt:"Match the sequence words.",pairs:[{id:"zuerst",left:"zuerst",right:"first"},{id:"danach",left:"danach",right:"afterwards"},{id:"schliesslich",left:"schließlich",right:"finally"}],explanation:"Sequence words make a past account easier to follow."}
    ]
  },
  {
    id:"a2-u6-l2-integrated",level:"A2",unit:"Unit 6 · Experiences, media and plans",title:"Integrated A2 communication",estimatedMinutes:45,
    objective:"Combine a past experience, a practical problem and a future arrangement in connected communication.",
    introduction:"This final lesson combines location, past events, reasons and plans. Listen for practical details, confirm the new arrangement and relay the important information.",
    dialogue:[
      {speaker:"Mia",german:"Wie war deine Reise nach Dresden?",english:"How was your trip to Dresden?"},
      {speaker:"Noah",german:"Sehr schön. Ich bin am Freitag angekommen und habe die Altstadt besucht.",english:"Very nice. I arrived on Friday and visited the old town."},
      {speaker:"Mia",german:"Gab es ein Problem?",english:"Was there a problem?"},
      {speaker:"Noah",german:"Ja, mein Zug hatte Verspätung. Deshalb bin ich später im Hotel angekommen.",english:"Yes, my train was delayed. So I arrived at the hotel later."},
      {speaker:"Mia",german:"Möchtest du nächste Woche wieder fahren?",english:"Would you like to go again next week?"},
      {speaker:"Noah",german:"Ja. Ich plane, am Samstag früh loszufahren, weil ich mehr Zeit haben möchte.",english:"Yes. I plan to set off early on Saturday because I would like to have more time."}
    ],
    vocabulary:[
      {german:"Verspätung haben",english:"to be delayed"},{german:"deshalb",english:"therefore"},{german:"losfahren",english:"to set off"},
      {german:"vorhaben",english:"to intend"},{german:"wieder",english:"again"},{german:"zusammenfassen",english:"to summarise"},
      {german:"weitergeben",english:"to pass on"},{german:"mehr Zeit haben",english:"to have more time"}
    ],
    explanation:[
      {heading:"Connect a problem and result",body:"Use deshalb to introduce a result in a main clause: Der Zug hatte Verspätung. Deshalb bin ich später angekommen. The conjugated verb stays in position two."},
      {heading:"Give a reason with weil",body:"Use weil to put the reason in a subordinate clause: Ich fahre früh los, weil ich mehr Zeit haben möchte. The conjugated verb goes to the end."},
      {heading:"Mediation",body:"When relaying a plan, preserve the essential details: date, time, place, transport and any change. You do not need to translate every word."}
    ],
    exercises:[
      {id:"a2-integrated-1",type:"multiple_choice",prompt:"Where did Noah travel?",options:[{id:"a",label:"Dresden"},{id:"b",label:"Hamburg"},{id:"c",label:"Bonn"}],correctOptionId:"a",explanation:"Noah says: Meine Reise nach Dresden."},
      {id:"a2-integrated-2",type:"text_entry",prompt:"Complete: Der Zug hatte Verspätung. Deshalb bin ich später ___.",acceptedAnswers:["angekommen"],placeholder:"Past participle",explanation:"Ankommen uses sein: bin angekommen."},
      {id:"a2-integrated-3",type:"sentence_order",prompt:"Build: “I am leaving early because I want more time.”",tokens:[{id:"ich",text:"Ich"},{id:"fahre",text:"fahre"},{id:"frueh",text:"früh"},{id:"los",text:"los"},{id:"weil",text:"weil"},{id:"ich2",text:"ich"},{id:"mehr",text:"mehr"},{id:"zeit",text:"Zeit"},{id:"haben",text:"haben"},{id:"moechte",text:"möchte."}],correctOrder:["ich","fahre","frueh","los","weil","ich2","mehr","zeit","haben","moechte"],explanation:"Ich fahre früh los, weil ich mehr Zeit haben möchte."},
      {id:"a2-integrated-4",type:"matching",prompt:"Match the practical details.",pairs:[{id:"samstag",left:"am Samstag",right:"on Saturday"},{id:"frueh",left:"früh losfahren",right:"to set off early"},{id:"verspaetung",left:"Verspätung haben",right:"to be delayed"}],explanation:"These details help you explain and relay a changed travel plan."}
    ]
  }
];
