import type { Lesson } from "@/lib/lesson-types";

export const b1Lessons: Lesson[] = [
  {
    id:"b1-u1-l1-experience",level:"B1",unit:"Unit 1 · Work, study and applications",title:"Describing experience and achievements",estimatedMinutes:45,
    objective:"Describe work and study experience, explain responsibilities and connect past experience to current goals.",
    introduction:"At B1, move beyond lists of facts. Give a short account of what you did, what you learned and why it matters now. Use the Perfekt for many spoken accounts and the Präteritum especially for sein, haben and modal verbs.",
    dialogue:[
      {speaker:"Nora",german:"Wie bist du zu deinem Beruf gekommen?",english:"How did you get into your profession?"},
      {speaker:"Samir",german:"Zuerst habe ich ein Praktikum gemacht. Dabei habe ich viel über Kundenbetreuung gelernt.",english:"First I did an internship. During it I learned a lot about customer support."},
      {speaker:"Nora",german:"Welche Aufgaben hattest du?",english:"What responsibilities did you have?"},
      {speaker:"Samir",german:"Ich war für die Dokumentation zuständig und habe später ein kleines Team unterstützt.",english:"I was responsible for documentation and later supported a small team."}
    ],
    vocabulary:[
      {german:"die Berufserfahrung",english:"professional experience"},{german:"das Praktikum",english:"internship"},{german:"zuständig sein für",english:"to be responsible for"},
      {german:"die Aufgabe",english:"task / responsibility"},{german:"die Fähigkeit",english:"skill / ability"},{german:"Erfahrung sammeln",english:"to gain experience"},
      {german:"sich bewerben",english:"to apply"},{german:"die Weiterbildung",english:"further training"}
    ],
    explanation:[
      {heading:"Build a connected account",body:"Use zuerst, danach, später and schließlich to guide a listener through stages. Add a result: Dadurch konnte ich sicherer mit Kunden sprechen."},
      {heading:"Perfekt and Präteritum in accounts",body:"Perfekt is common in spoken accounts: Ich habe ein Praktikum gemacht. Präteritum is especially frequent with sein, haben and modal verbs: Ich war im Verkauf tätig; ich musste oft telefonieren."},
      {heading:"Useful responsibility patterns",body:"Say für etwas zuständig sein, Erfahrung in etwas haben, Erfahrung mit etwas sammeln and an einem Projekt arbeiten. Learn the preposition with the expression."}
    ],
    exercises:[
      {id:"b1-exp-1",type:"multiple_choice",prompt:"Choose the natural sentence: “I was responsible for documentation.”",options:[{id:"a",label:"Ich war für die Dokumentation zuständig."},{id:"b",label:"Ich war zuständig die Dokumentation."}],correctOptionId:"a",explanation:"The fixed pattern is für etwas zuständig sein."},
      {id:"b1-exp-2",type:"text_entry",prompt:"Complete: Ich habe viel Berufserfahrung ___ Kundenservice gesammelt.",acceptedAnswers:["im"],placeholder:"Preposition + article",explanation:"Use im Kundenservice for experience in customer service."},
      {id:"b1-exp-3",type:"sentence_order",prompt:"Build: “After that, I supported a small team.”",tokens:[{id:"danach",text:"Danach"},{id:"habe",text:"habe"},{id:"ich",text:"ich"},{id:"ein",text:"ein"},{id:"kleines",text:"kleines"},{id:"team",text:"Team"},{id:"unterstützt",text:"unterstützt."}],correctOrder:["danach","habe","ich","ein","kleines","team","unterstützt"],explanation:"Danach habe ich ein kleines Team unterstützt. The finite auxiliary is in position two."},
      {id:"b1-exp-4",type:"matching",prompt:"Match the work expressions.",pairs:[{id:"zust",left:"zuständig sein für",right:"to be responsible for"},{id:"sammeln",left:"Erfahrung sammeln",right:"to gain experience"},{id:"prakt",left:"ein Praktikum machen",right:"to do an internship"}],explanation:"Learn common work expressions as complete chunks."}
    ]
  },
  {
    id:"b1-u1-l2-applications",level:"B1",unit:"Unit 1 · Work, study and applications",title:"Applications and formal communication",estimatedMinutes:45,
    objective:"Write a clear formal enquiry or application message and use appropriate polite language.",
    introduction:"Formal communication uses a clear purpose, relevant details and a courteous closing. Use Sie forms with unfamiliar organisations unless the context invites informal address.",
    dialogue:[
      {speaker:"Mitarbeiterin",german:"Guten Tag, wie kann ich Ihnen helfen?",english:"Good day, how can I help you?"},
      {speaker:"Bewerber",german:"Ich interessiere mich für die ausgeschriebene Stelle und hätte gern weitere Informationen.",english:"I am interested in the advertised position and would like further information."},
      {speaker:"Mitarbeiterin",german:"Welche Informationen benötigen Sie?",english:"What information do you need?"},
      {speaker:"Bewerber",german:"Könnten Sie mir bitte mitteilen, bis wann ich meine Unterlagen einreichen soll?",english:"Could you please let me know by when I should submit my documents?"}
    ],
    vocabulary:[
      {german:"die Stellenausschreibung",english:"job advertisement"},{german:"die Unterlagen (Plural)",english:"application documents"},{german:"einreichen",english:"to submit"},
      {german:"die Rückmeldung",english:"response / feedback"},{german:"sich interessieren für",english:"to be interested in"},{german:"mitteilen",english:"to inform"},
      {german:"Sehr geehrte Damen und Herren",english:"Dear Sir or Madam"},{german:"Mit freundlichen Grüßen",english:"Yours sincerely / Kind regards"}
    ],
    explanation:[
      {heading:"A useful formal message structure",body:"Use a meaningful subject, a formal greeting, one sentence explaining your purpose, two or three relevant details, a specific question or next step, and a courteous closing."},
      {heading:"Polite requests with Konjunktiv II",body:"Könnten Sie mir bitte …? and Ich hätte gern … sound less direct than Können Sie …? and Ich will …. Use bitte and a clear request."},
      {heading:"Formal pronouns",body:"In formal address, Sie, Ihnen and Ihr are capitalised. Keep the form consistent throughout the message."}
    ],
    exercises:[
      {id:"b1-app-1",type:"multiple_choice",prompt:"Which is the most polite request?",options:[{id:"a",label:"Schicken Sie mir die Datei!"},{id:"b",label:"Könnten Sie mir bitte die Datei schicken?"},{id:"c",label:"Du schickst mir die Datei."}],correctOptionId:"b",explanation:"Könnten Sie … bitte? is a courteous formal request."},
      {id:"b1-app-2",type:"text_entry",prompt:"Complete the formal closing: Mit freundlichen ___.",acceptedAnswers:["Grüßen"],placeholder:"Noun",explanation:"The conventional closing is Mit freundlichen Grüßen."},
      {id:"b1-app-3",type:"sentence_order",prompt:"Build: “I would like further information.”",tokens:[{id:"ich",text:"Ich"},{id:"hätte",text:"hätte"},{id:"gern",text:"gern"},{id:"weitere",text:"weitere"},{id:"informationen",text:"Informationen."}],correctOrder:["ich","hätte","gern","weitere","informationen"],explanation:"Ich hätte gern weitere Informationen."},
      {id:"b1-app-4",type:"matching",prompt:"Match formal message phrases.",pairs:[{id:"greeting",left:"Sehr geehrte Damen und Herren",right:"Formal greeting"},{id:"closing",left:"Mit freundlichen Grüßen",right:"Formal closing"},{id:"request",left:"Könnten Sie mir bitte …?",right:"Polite request"}],explanation:"These phrases help establish a courteous formal tone."}
    ]
  },
  {
    id:"b1-u2-l1-narrating",level:"B1",unit:"Unit 2 · Stories, memories and change",title:"Telling a story in the past",estimatedMinutes:45,
    objective:"Narrate a past event with a clear sequence, background and outcome.",
    introduction:"A good story helps the listener follow what happened. Combine past-tense forms with time markers and background details rather than producing disconnected sentences.",
    dialogue:[
      {speaker:"Mira",german:"Was ist gestern passiert?",english:"What happened yesterday?"},
      {speaker:"Jonas",german:"Als ich nach Hause gegangen bin, hat es plötzlich stark geregnet.",english:"When I was going home, it suddenly started raining heavily."},
      {speaker:"Mira",german:"Und was hast du gemacht?",english:"And what did you do?"},
      {speaker:"Jonas",german:"Zum Glück hatte ich einen Schirm dabei, deshalb bin ich nicht nass geworden.",english:"Luckily I had an umbrella with me, so I did not get wet."}
    ],
    vocabulary:[
      {german:"plötzlich",english:"suddenly"},{german:"zum Glück",english:"luckily"},{german:"passieren",english:"to happen"},{german:"der Schirm",english:"umbrella"},
      {german:"nass werden",english:"to get wet"},{german:"inzwischen",english:"meanwhile / by now"},{german:"schließlich",english:"finally / after all"},{german:"die Erinnerung",english:"memory"}
    ],
    explanation:[
      {heading:"Set the scene and report events",body:"Use Präteritum often for background with sein/haben: Es war spät; ich hatte keine Zeit. Use Perfekt for many spoken event verbs: Dann habe ich den Bus verpasst."},
      {heading:"Time markers",body:"Begin with zuerst, kurz danach, plötzlich, inzwischen and schließlich. If a time phrase comes first, the finite verb remains in position two: Plötzlich hat es geregnet."},
      {heading:"Als for a single past situation",body:"Use als for a one-time event or period in the past: Als ich klein war, lebte ich auf dem Land. The conjugated verb goes to the end of the als-clause."}
    ],
    exercises:[
      {id:"b1-story-1",type:"multiple_choice",prompt:"Choose the correct connector: ___ ich klein war, wohnte ich in Bonn.",options:[{id:"a",label:"Als"},{id:"b",label:"Wenn"},{id:"c",label:"Obwohl"}],correctOptionId:"a",explanation:"Als is used for a single period or event in the past."},
      {id:"b1-story-2",type:"text_entry",prompt:"Complete: Als ich nach Hause kam, ___ es schon dunkel. (sein, Präteritum)",acceptedAnswers:["war"],placeholder:"Verb",explanation:"The Präteritum form of sein for ich is war."},
      {id:"b1-story-3",type:"sentence_order",prompt:"Build: “Suddenly it started to rain.”",tokens:[{id:"ploetzlich",text:"Plötzlich"},{id:"hat",text:"hat"},{id:"es",text:"es"},{id:"angefangen",text:"angefangen"},{id:"zu",text:"zu"},{id:"regnen",text:"regnen."}],correctOrder:["ploetzlich","hat","es","angefangen","zu","regnen"],explanation:"Plötzlich hat es angefangen zu regnen."},
      {id:"b1-story-4",type:"matching",prompt:"Match the story markers.",pairs:[{id:"zuerst",left:"zuerst",right:"first"},{id:"ploetzlich",left:"plötzlich",right:"suddenly"},{id:"schliesslich",left:"schließlich",right:"finally"}],explanation:"Sequence markers make a narrative easier to follow."}
    ]
  },
  {
    id:"b1-u2-l2-time",level:"B1",unit:"Unit 2 · Stories, memories and change",title:"Sequencing events and experiences",estimatedMinutes:45,
    objective:"Describe how events relate in time using nachdem, bevor, während and seitdem.",
    introduction:"Temporal conjunctions show whether one event happens before, after or during another. In a subordinate clause, the conjugated verb goes to the end.",
    dialogue:[
      {speaker:"Lena",german:"Was hast du gemacht, nachdem du angekommen bist?",english:"What did you do after you arrived?"},
      {speaker:"David",german:"Nachdem ich angekommen war, habe ich zuerst meine Familie angerufen.",english:"After I had arrived, I first called my family."},
      {speaker:"Lena",german:"Und während du gewartet hast?",english:"And while you were waiting?"},
      {speaker:"David",german:"Während ich gewartet habe, habe ich ein Buch gelesen.",english:"While I was waiting, I read a book."}
    ],
    vocabulary:[
      {german:"nachdem",english:"after"},{german:"bevor",english:"before"},{german:"während",english:"while / during"},{german:"seitdem",english:"since then"},
      {german:"solange",english:"as long as"},{german:"die Reihenfolge",english:"sequence / order"},{german:"stattfinden",english:"to take place"},{german:"vorher",english:"beforehand"}
    ],
    explanation:[
      {heading:"Subordinate clause word order",body:"After nachdem, bevor, während and seitdem, place the conjugated verb at the end: bevor der Film beginnt; nachdem ich gegessen hatte."},
      {heading:"Show which event came first",body:"For two past events, Plusquamperfekt can show the earlier event: Nachdem ich gegessen hatte, ging ich spazieren. At B1, recognise and practise common forms in context."},
      {heading:"Punctuation and clause order",body:"Separate a fronted subordinate clause with a comma. The main clause then begins with its finite verb: Nachdem ich angekommen war, rief ich an."}
    ],
    exercises:[
      {id:"b1-time-1",type:"multiple_choice",prompt:"Choose the correct word order: Bevor der Zug ___, kaufen wir Kaffee.",options:[{id:"a",label:"abfährt"},{id:"b",label:"fährt ab"},{id:"c",label:"abfahren"}],correctOptionId:"a",explanation:"The finite verb goes to the end of the subordinate clause."},
      {id:"b1-time-2",type:"text_entry",prompt:"Complete: Nachdem ich gegessen ___, ging ich spazieren.",acceptedAnswers:["hatte"],placeholder:"Auxiliary",explanation:"Plusquamperfekt uses hatte + participle for the earlier past event."},
      {id:"b1-time-3",type:"sentence_order",prompt:"Build: “While I was waiting, I read.”",tokens:[{id:"während",text:"Während"},{id:"ich",text:"ich"},{id:"gewartet",text:"gewartet"},{id:"habe",text:"habe"},{id:"habe2",text:"habe"},{id:"ich2",text:"ich"},{id:"gelesen",text:"gelesen."}],correctOrder:["während","ich","gewartet","habe","habe2","ich2","gelesen"],explanation:"Während ich gewartet habe, habe ich gelesen."},
      {id:"b1-time-4",type:"matching",prompt:"Match temporal conjunctions.",pairs:[{id:"nachdem",left:"nachdem",right:"after"},{id:"bevor",left:"bevor",right:"before"},{id:"wahrend",left:"während",right:"while"}],explanation:"These conjunctions introduce subordinate clauses."}
    ]
  },
  {
    id:"b1-u3-l1-arguments",level:"B1",unit:"Unit 3 · Opinions, media and society",title:"Giving reasons and contrasting ideas",estimatedMinutes:45,
    objective:"State an opinion, support it with reasons and acknowledge a contrasting point.",
    introduction:"B1 communication includes explaining why you think something and responding to a different view. Choose connectors according to their grammar and meaning.",
    dialogue:[
      {speaker:"Alex",german:"Ich finde, dass öffentliche Verkehrsmittel mehr gefördert werden sollten.",english:"I think public transport should receive more support."},
      {speaker:"Sara",german:"Da hast du recht, obwohl der Ausbau viel Geld kostet.",english:"You are right, although expansion costs a lot of money."},
      {speaker:"Alex",german:"Das stimmt. Trotzdem wäre es langfristig besser für die Umwelt.",english:"That is true. Nevertheless, it would be better for the environment in the long term."},
      {speaker:"Sara",german:"Einerseits ist es teuer, andererseits profitieren viele Menschen davon.",english:"On the one hand it is expensive; on the other hand many people benefit from it."}
    ],
    vocabulary:[
      {german:"einerseits … andererseits",english:"on the one hand … on the other hand"},{german:"trotzdem",english:"nevertheless"},{german:"obwohl",english:"although"},
      {german:"der Vorteil",english:"advantage"},{german:"der Nachteil",english:"disadvantage"},{german:"langfristig",english:"in the long term"},
      {german:"die Maßnahme",english:"measure"},{german:"davon profitieren",english:"to benefit from it"}
    ],
    explanation:[
      {heading:"Obwohl versus trotzdem",body:"Obwohl introduces a subordinate clause with the finite verb at the end: Obwohl es teuer ist, ist es sinnvoll. Trotzdem is an adverb in a main clause: Es ist teuer. Trotzdem ist es sinnvoll."},
      {heading:"Deshalb and daher",body:"Deshalb and daher introduce a consequence in a main clause: Der Bus fährt selten. Deshalb nehme ich oft das Fahrrad. The finite verb follows the connector."},
      {heading:"Structure a balanced opinion",body:"State your view, give a reason, acknowledge a limitation and conclude. Useful frames include Meiner Meinung nach …, Ein Vorteil ist …, Allerdings … and Zusammenfassend …."}
    ],
    exercises:[
      {id:"b1-arg-1",type:"multiple_choice",prompt:"Choose the correct clause: Obwohl es regnet, ___ wir spazieren.",options:[{id:"a",label:"gehen"},{id:"b",label:"wir gehen"},{id:"c",label:"gegangen"}],correctOptionId:"a",explanation:"After a fronted obwohl-clause, the main clause begins with the finite verb."},
      {id:"b1-arg-2",type:"text_entry",prompt:"Complete: Es ist spät. ___ nehme ich ein Taxi.",acceptedAnswers:["Deshalb","Daher","Trotzdem"],placeholder:"Connector",explanation:"Deshalb or daher expresses a consequence; trotzdem expresses contrast. Choose the meaning that fits your intended link."},
      {id:"b1-arg-3",type:"sentence_order",prompt:"Build: “It is expensive. Nevertheless, it is useful.”",tokens:[{id:"es",text:"Es"},{id:"ist",text:"ist"},{id:"teuer",text:"teuer."},{id:"trotzdem",text:"Trotzdem"},{id:"ist2",text:"ist"},{id:"es2",text:"es"},{id:"nützlich",text:"nützlich."}],correctOrder:["es","ist","teuer","trotzdem","ist2","es2","nützlich"],explanation:"Es ist teuer. Trotzdem ist es nützlich."},
      {id:"b1-arg-4",type:"matching",prompt:"Match the connectors and functions.",pairs:[{id:"obwohl",left:"obwohl",right:"concession"},{id:"deshalb",left:"deshalb",right:"consequence"},{id:"trotzdem",left:"trotzdem",right:"contrast / nevertheless"}],explanation:"Choose a connector for the relationship you want to express."}
    ]
  },
  {
    id:"b1-u3-l2-media",level:"B1",unit:"Unit 3 · Opinions, media and society",title:"Media, information and indirect questions",estimatedMinutes:45,
    objective:"Ask for information tactfully, report what you know and distinguish reliable information from opinion.",
    introduction:"Indirect questions are useful when asking for details politely or embedding a question in a longer sentence. The finite verb moves to the end of the indirect question.",
    dialogue:[
      {speaker:"Mina",german:"Weißt du, wann die Sendung beginnt?",english:"Do you know when the programme starts?"},
      {speaker:"Paul",german:"Ich bin nicht sicher, aber ich glaube, dass sie um acht anfängt.",english:"I am not sure, but I think it starts at eight."},
      {speaker:"Mina",german:"Kannst du mir sagen, ob die Information aktuell ist?",english:"Can you tell me whether the information is current?"},
      {speaker:"Paul",german:"Ich prüfe zuerst, aus welcher Quelle sie stammt.",english:"I will first check which source it comes from."}
    ],
    vocabulary:[
      {german:"die Quelle",english:"source"},{german:"zuverlässig",english:"reliable"},{german:"die Nachricht",english:"news item / message"},{german:"die Sendung",english:"programme / broadcast"},
      {german:"überprüfen",english:"to verify"},{german:"die Behauptung",english:"claim"},{german:"aktuell",english:"current"},{german:"ob",english:"whether"}
    ],
    explanation:[
      {heading:"W-questions inside a sentence",body:"Use a question word and put the finite verb at the end: Weißt du, wann der Zug kommt? Können Sie mir sagen, wo das Büro ist?"},
      {heading:"Yes/no questions with ob",body:"Use ob when the embedded question can be answered yes or no: Ich weiß nicht, ob die Meldung stimmt. The verb goes at the end."},
      {heading:"Separate fact and opinion",body:"Use Laut der Meldung … or Die Quelle berichtet, dass … for reported information. Use Ich vermute … or Meiner Ansicht nach … to mark your own interpretation."}
    ],
    exercises:[
      {id:"b1-media-1",type:"multiple_choice",prompt:"Choose the correct indirect question.",options:[{id:"a",label:"Weißt du, wann der Zug kommt?"},{id:"b",label:"Weißt du, wann kommt der Zug?"}],correctOptionId:"a",explanation:"The finite verb comes at the end of the indirect question."},
      {id:"b1-media-2",type:"text_entry",prompt:"Complete: Ich weiß nicht, ___ die Nachricht stimmt.",acceptedAnswers:["ob"],placeholder:"Connector",explanation:"Use ob for an embedded yes/no question."},
      {id:"b1-media-3",type:"sentence_order",prompt:"Build: “Can you tell me where the office is?”",tokens:[{id:"können",text:"Können"},{id:"sie",text:"Sie"},{id:"mir",text:"mir"},{id:"sagen",text:"sagen"},{id:"wo",text:"wo"},{id:"das",text:"das"},{id:"büro",text:"Büro"},{id:"ist",text:"ist?"}],correctOrder:["können","sie","mir","sagen","wo","das","büro","ist"],explanation:"Können Sie mir sagen, wo das Büro ist?"},
      {id:"b1-media-4",type:"matching",prompt:"Match information-literacy vocabulary.",pairs:[{id:"quelle",left:"die Quelle",right:"source"},{id:"zuver",left:"zuverlässig",right:"reliable"},{id:"beh",left:"die Behauptung",right:"claim"}],explanation:"Use these words to discuss and evaluate information."}
    ]
  },
  {
    id:"b1-u4-l1-wishes",level:"B1",unit:"Unit 4 · Plans, wishes and relationships",title:"Polite requests and hypothetical situations",estimatedMinutes:45,
    objective:"Make polite requests, express wishes and describe realistic hypothetical situations with Konjunktiv II.",
    introduction:"Konjunktiv II helps you sound considerate and talk about situations that are not real or not certain. Common forms include hätte, wäre, könnte, müsste and würde + infinitive.",
    dialogue:[
      {speaker:"Eva",german:"Könntest du mir bei der Vorbereitung helfen?",english:"Could you help me with the preparation?"},
      {speaker:"Tom",german:"Gern. Ich würde zuerst einen Plan machen.",english:"Gladly. I would make a plan first."},
      {speaker:"Eva",german:"Wenn ich mehr Zeit hätte, würde ich auch die Präsentation üben.",english:"If I had more time, I would also practise the presentation."},
      {speaker:"Tom",german:"Das wäre sinnvoll. Wir könnten morgen zusammen üben.",english:"That would make sense. We could practise together tomorrow."}
    ],
    vocabulary:[
      {german:"der Wunsch",english:"wish"},{german:"die Möglichkeit",english:"possibility"},{german:"könnte",english:"could"},
      {german:"hätte",english:"would have / had (subjunctive)"},{german:"wäre",english:"would be / were (subjunctive)"},{german:"würde",english:"would"},
      {german:"vorschlagen",english:"to suggest"},{german:"es wäre sinnvoll",english:"it would make sense"}
    ],
    explanation:[
      {heading:"Common Konjunktiv II forms",body:"Learn the frequent forms hätte, wäre, könnte, müsste and dürfte. They are common in polite requests and hypothetical statements."},
      {heading:"würde + infinitive",body:"For many verbs, use würde plus the infinitive: Ich würde mehr lesen. The infinitive goes to the end. Prefer established forms such as hätte and wäre where they are natural."},
      {heading:"Unreal or imagined conditions",body:"A common pattern is Wenn + Konjunktiv II, würde + infinitive: Wenn ich mehr Zeit hätte, würde ich öfter kochen. The verb goes to the end of the wenn-clause."}
    ],
    exercises:[
      {id:"b1-wish-1",type:"multiple_choice",prompt:"Choose the polite request.",options:[{id:"a",label:"Könntest du mir helfen?"},{id:"b",label:"Du hilfst mir jetzt!"}],correctOptionId:"a",explanation:"Könntest du …? is a polite informal request."},
      {id:"b1-wish-2",type:"text_entry",prompt:"Complete: Wenn ich mehr Zeit ___, würde ich mehr lesen.",acceptedAnswers:["hätte"],placeholder:"Konjunktiv II form",explanation:"The Konjunktiv II form of haben is hätte."},
      {id:"b1-wish-3",type:"sentence_order",prompt:"Build: “I would travel more often.”",tokens:[{id:"ich",text:"Ich"},{id:"würde",text:"würde"},{id:"öfter",text:"öfter"},{id:"reisen",text:"reisen."}],correctOrder:["ich","würde","öfter","reisen"],explanation:"The infinitive follows würde at the end."},
      {id:"b1-wish-4",type:"matching",prompt:"Match the common forms.",pairs:[{id:"waere",left:"wäre",right:"would be / were"},{id:"koennte",left:"könnte",right:"could"},{id:"haette",left:"hätte",right:"would have / had"}],explanation:"These high-frequency forms are useful for wishes and polite requests."}
    ]
  },
  {
    id:"b1-u4-l2-people",level:"B1",unit:"Unit 4 · Plans, wishes and relationships",title:"Describing people and things with relative clauses",estimatedMinutes:45,
    objective:"Add detail to descriptions by using relative pronouns in nominative and accusative.",
    introduction:"Relative clauses connect a noun to extra information. The relative pronoun agrees in gender and number with the noun it refers to, while its case depends on its role inside the relative clause.",
    dialogue:[
      {speaker:"Nina",german:"Kennst du den Mann, der nebenan wohnt?",english:"Do you know the man who lives next door?"},
      {speaker:"Omar",german:"Ja, das ist der Nachbar, den ich gestern getroffen habe.",english:"Yes, that is the neighbour whom I met yesterday."},
      {speaker:"Nina",german:"Ist das die Frau, die im Sprachkurs arbeitet?",english:"Is that the woman who works at the language school?"},
      {speaker:"Omar",german:"Genau. Sie ist die Lehrerin, die uns oft hilft.",english:"Exactly. She is the teacher who often helps us."}
    ],
    vocabulary:[
      {german:"der Nachbar / die Nachbarin",english:"neighbour"},{german:"die Eigenschaft",english:"quality / characteristic"},{german:"zuverlässig",english:"reliable"},
      {german:"die Person",english:"person"},{german:"derjenige / diejenige",english:"the person / one who"},{german:"der Gegenstand",english:"object"},
      {german:"beschreiben",english:"to describe"},{german:"auf den ersten Blick",english:"at first glance"}
    ],
    explanation:[
      {heading:"Relative clause punctuation and position",body:"A relative clause follows the noun it describes and is separated by commas: Das ist die Frau, die hier arbeitet. The finite verb goes to the end."},
      {heading:"Nominative relative pronouns",body:"When the pronoun is the subject, use der, die or das according to the noun: der Mann, der dort wohnt; die Frau, die dort wohnt; das Kind, das dort spielt."},
      {heading:"Accusative relative pronouns",body:"When the pronoun is the direct object, masculine changes to den: der Mann, den ich kenne. Feminine and neuter remain die and das in the accusative."}
    ],
    exercises:[
      {id:"b1-rel-1",type:"multiple_choice",prompt:"Complete: Das ist der Mann, ___ hier arbeitet.",options:[{id:"a",label:"der"},{id:"b",label:"den"},{id:"c",label:"dem"}],correctOptionId:"a",explanation:"The relative pronoun is the subject of arbeitet, so nominative der."},
      {id:"b1-rel-2",type:"text_entry",prompt:"Complete: Das ist der Film, ___ ich gestern gesehen habe.",acceptedAnswers:["den"],placeholder:"Relative pronoun",explanation:"Film is masculine and is the direct object of gesehen: den."},
      {id:"b1-rel-3",type:"sentence_order",prompt:"Build: “I know the woman who lives here.”",tokens:[{id:"ich",text:"Ich"},{id:"kenne",text:"kenne"},{id:"die",text:"die"},{id:"frau",text:"Frau"},{id:"die2",text:"die"},{id:"hier",text:"hier"},{id:"wohnt",text:"wohnt."}],correctOrder:["ich","kenne","die","frau","die2","hier","wohnt"],explanation:"Ich kenne die Frau, die hier wohnt."},
      {id:"b1-rel-4",type:"matching",prompt:"Match the relative pronoun to its role.",pairs:[{id:"subj",left:"der Mann, der arbeitet",right:"Subject — nominative"},{id:"obj",left:"der Mann, den ich sehe",right:"Direct object — accusative"}],explanation:"The case depends on the pronoun's role inside its own clause."}
    ]
  },
  {
    id:"b1-u5-l1-processes",level:"B1",unit:"Unit 5 · Environment, services and everyday systems",title:"Explaining processes with the passive",estimatedMinutes:45,
    objective:"Describe how everyday products, services and processes are made or organised using the present passive.",
    introduction:"Use the passive when the action or process is more important than the person doing it. The present passive is formed with werden + past participle.",
    dialogue:[
      {speaker:"Lea",german:"Wie wird das Papier recycelt?",english:"How is the paper recycled?"},
      {speaker:"Ben",german:"Zuerst wird es gesammelt und sortiert.",english:"First it is collected and sorted."},
      {speaker:"Lea",german:"Und was passiert danach?",english:"And what happens after that?"},
      {speaker:"Ben",german:"Dann wird es gereinigt und zu neuem Papier verarbeitet.",english:"Then it is cleaned and processed into new paper."}
    ],
    vocabulary:[
      {german:"recyceln",english:"to recycle"},{german:"sammeln",english:"to collect"},{german:"sortieren",english:"to sort"},
      {german:"verarbeiten",english:"to process"},{german:"der Abfall",english:"waste"},{german:"die Verpackung",english:"packaging"},
      {german:"der Rohstoff",english:"raw material"},{german:"der Ablauf",english:"process / sequence"}
    ],
    explanation:[
      {heading:"Present passive structure",body:"Use a form of werden plus the past participle: Das Papier wird gesammelt. Die Flaschen werden sortiert. The participle goes at the end."},
      {heading:"When to use passive",body:"Use passive when the process matters more than the agent, or when the agent is unknown: Hier wird Deutsch gesprochen; Die Straße wird repariert."},
      {heading:"Name the agent when useful",body:"Use von + dative for the person or organisation performing the action: Das Projekt wird von einer lokalen Gruppe organisiert. Do not add an agent if it is irrelevant."}
    ],
    exercises:[
      {id:"b1-pass-1",type:"multiple_choice",prompt:"Choose the correct passive form: Die Flaschen ___ sortiert.",options:[{id:"a",label:"werden"},{id:"b",label:"wird"},{id:"c",label:"ist"}],correctOptionId:"a",explanation:"Flaschen is plural, so use werden + sortiert."},
      {id:"b1-pass-2",type:"text_entry",prompt:"Complete: Das Papier ___ gesammelt.",acceptedAnswers:["wird"],placeholder:"Auxiliary",explanation:"Papier is singular: wird gesammelt."},
      {id:"b1-pass-3",type:"sentence_order",prompt:"Build: “The road is being repaired.”",tokens:[{id:"die",text:"Die"},{id:"straße",text:"Straße"},{id:"wird",text:"wird"},{id:"repariert",text:"repariert."}],correctOrder:["die","straße","wird","repariert"],explanation:"Die Straße wird repariert."},
      {id:"b1-pass-4",type:"matching",prompt:"Match process verbs.",pairs:[{id:"sammeln",left:"sammeln",right:"to collect"},{id:"sortieren",left:"sortieren",right:"to sort"},{id:"verarbeiten",left:"verarbeiten",right:"to process"}],explanation:"These verbs are useful when explaining systems and processes."}
    ]
  },
  {
    id:"b1-u5-l2-purpose",level:"B1",unit:"Unit 5 · Environment, services and everyday systems",title:"Explaining purpose and intention",estimatedMinutes:45,
    objective:"Explain why an action is taken using um … zu and damit clauses.",
    introduction:"Use um … zu when the subject of both actions is the same. Use damit when the clauses have different subjects or when you want a full subordinate clause.",
    dialogue:[
      {speaker:"Mara",german:"Warum lernst du jeden Tag?",english:"Why do you study every day?"},
      {speaker:"Yusuf",german:"Ich lerne regelmäßig, um die Prüfung zu bestehen.",english:"I study regularly in order to pass the exam."},
      {speaker:"Mara",german:"Und warum erklärst du deiner Schwester die Aufgaben?",english:"And why do you explain the tasks to your sister?"},
      {speaker:"Yusuf",german:"Ich erkläre sie langsam, damit sie alles versteht.",english:"I explain them slowly so that she understands everything."}
    ],
    vocabulary:[
      {german:"der Zweck",english:"purpose"},{german:"das Ziel",english:"goal"},{german:"bestehen",english:"to pass an exam"},
      {german:"vermeiden",english:"to avoid"},{german:"ermöglichen",english:"to make possible"},{german:"damit",english:"so that"},
      {german:"um … zu",english:"in order to"},{german:"die Voraussetzung",english:"requirement / precondition"}
    ],
    explanation:[
      {heading:"um … zu + infinitive",body:"Use um … zu when the understood subject is the same: Ich spare Geld, um ein Fahrrad zu kaufen. The infinitive phrase goes to the end."},
      {heading:"damit + subordinate clause",body:"Use damit when the subject changes: Ich spreche langsam, damit du mich verstehst. The conjugated verb goes to the end."},
      {heading:"Check the subject",body:"Compare Ich lerne, um die Prüfung zu bestehen (I will pass) with Ich helfe dir, damit du die Prüfung bestehst (you will pass)."}
    ],
    exercises:[
      {id:"b1-purpose-1",type:"multiple_choice",prompt:"Choose the best form: Ich mache Notizen, ___ mich besser zu erinnern.",options:[{id:"a",label:"um"},{id:"b",label:"damit"},{id:"c",label:"obwohl"}],correctOptionId:"a",explanation:"The subject is the same, so use um … zu."},
      {id:"b1-purpose-2",type:"text_entry",prompt:"Complete: Ich erkläre es noch einmal, damit du es ___.",acceptedAnswers:["verstehst"],placeholder:"Verb",explanation:"The subordinate-clause verb goes at the end and agrees with du: verstehst."},
      {id:"b1-purpose-3",type:"sentence_order",prompt:"Build: “I save money in order to travel.”",tokens:[{id:"ich",text:"Ich"},{id:"spare",text:"spare"},{id:"geld",text:"Geld"},{id:"um",text:"um"},{id:"zu",text:"zu"},{id:"reisen",text:"reisen."}],correctOrder:["ich","spare","geld","um","zu","reisen"],explanation:"Ich spare Geld, um zu reisen."},
      {id:"b1-purpose-4",type:"matching",prompt:"Match purpose structures.",pairs:[{id:"same",left:"Same subject",right:"um … zu"},{id:"diff",left:"Different subject",right:"damit + clause"}],explanation:"Choose the structure by checking who performs each action."}
    ]
  },
  {
    id:"b1-u6-l1-complaints",level:"B1",unit:"Unit 6 · Health, communication and independent use",title:"Explaining problems and making a complaint",estimatedMinutes:45,
    objective:"Describe a problem clearly, explain its impact and request a reasonable solution.",
    introduction:"A useful complaint is factual and specific. State what happened, when it happened, how it affects you and what action you would like the other person to take.",
    dialogue:[
      {speaker:"Kundin",german:"Guten Tag. Ich möchte ein Problem mit meiner Bestellung melden.",english:"Good day. I would like to report a problem with my order."},
      {speaker:"Service",german:"Was genau ist passiert?",english:"What exactly happened?"},
      {speaker:"Kundin",german:"Das Gerät funktioniert nicht, obwohl es erst gestern geliefert wurde.",english:"The device does not work, although it was only delivered yesterday."},
      {speaker:"Service",german:"Das tut mir leid. Wir können Ihnen einen Ersatz anbieten.",english:"I am sorry. We can offer you a replacement."}
    ],
    vocabulary:[
      {german:"die Bestellung",english:"order"},{german:"die Beschwerde",english:"complaint"},{german:"der Ersatz",english:"replacement"},
      {german:"der Mangel",english:"defect"},{german:"die Rückerstattung",english:"refund"},{german:"betreffen",english:"to concern / affect"},
      {german:"eine Lösung anbieten",english:"to offer a solution"},{german:"Ich wäre Ihnen dankbar, wenn …",english:"I would appreciate it if …"}
    ],
    explanation:[
      {heading:"Describe the issue precisely",body:"Include a date, reference number if relevant, what you expected and what actually happened. Avoid unnecessary emotional language."},
      {heading:"Request a solution politely",body:"Use Ich bitte Sie, … zu prüfen; Könnten Sie mir bitte …?; Ich wäre Ihnen dankbar, wenn Sie … könnten. These structures are firm but courteous."},
      {heading:"Although and despite the expectation",body:"Use obwohl + subordinate clause to show contrast: Das Gerät funktioniert nicht, obwohl es neu ist. The finite verb goes to the end."}
    ],
    exercises:[
      {id:"b1-complaint-1",type:"multiple_choice",prompt:"Choose the most constructive opening.",options:[{id:"a",label:"Ihr Service ist schrecklich!"},{id:"b",label:"Ich möchte ein Problem mit meiner Bestellung melden."}],correctOptionId:"b",explanation:"A neutral factual opening helps the recipient understand the issue."},
      {id:"b1-complaint-2",type:"text_entry",prompt:"Complete: Ich wäre Ihnen dankbar, wenn Sie mir helfen ___.",acceptedAnswers:["könnten"],placeholder:"Konjunktiv II",explanation:"Könnten is the polite Konjunktiv II form."},
      {id:"b1-complaint-3",type:"sentence_order",prompt:"Build: “The device does not work although it is new.”",tokens:[{id:"das",text:"Das"},{id:"gerät",text:"Gerät"},{id:"funktioniert",text:"funktioniert"},{id:"nicht",text:"nicht"},{id:"obwohl",text:"obwohl"},{id:"es",text:"es"},{id:"neu",text:"neu"},{id:"ist",text:"ist."}],correctOrder:["das","gerät","funktioniert","nicht","obwohl","es","neu","ist"],explanation:"Das Gerät funktioniert nicht, obwohl es neu ist."},
      {id:"b1-complaint-4",type:"matching",prompt:"Match complaint vocabulary.",pairs:[{id:"mangel",left:"der Mangel",right:"defect"},{id:"ersatz",left:"der Ersatz",right:"replacement"},{id:"rueckerstattung",left:"die Rückerstattung",right:"refund"}],explanation:"These terms help describe a problem and possible remedy."}
    ]
  },
  {
    id:"b1-u6-l2-integrated",level:"B1",unit:"Unit 6 · Health, communication and independent use",title:"Integrated B1 communication challenge",estimatedMinutes:50,
    objective:"Combine narration, explanation, opinion, polite interaction and connected writing in a realistic task.",
    introduction:"This lesson brings together the B1 skills practised across the course. Focus on communicating a clear message, supporting it with detail and responding appropriately to another person.",
    dialogue:[
      {speaker:"Moderatorin",german:"Können Sie kurz erklären, warum Sie das Projekt unterstützen?",english:"Can you briefly explain why you support the project?"},
      {speaker:"Teilnehmer",german:"Ich unterstütze es, weil dadurch mehr Menschen Zugang zu Sprachkursen bekommen.",english:"I support it because more people gain access to language courses through it."},
      {speaker:"Moderatorin",german:"Was würden Sie verbessern?",english:"What would you improve?"},
      {speaker:"Teilnehmer",german:"Ich würde zusätzliche Abendkurse anbieten, damit auch Berufstätige teilnehmen können.",english:"I would offer additional evening classes so that working people could also take part."}
    ],
    vocabulary:[
      {german:"Zugang zu etwas haben",english:"to have access to something"},{german:"teilnehmen an",english:"to take part in"},{german:"der Vorschlag",english:"suggestion"},
      {german:"die Voraussetzung",english:"requirement"},{german:"zusätzlich",english:"additional"},{german:"berufstätig",english:"employed / working"},
      {german:"zusammenfassen",english:"to summarise"},{german:"begründen",english:"to justify / give reasons"}
    ],
    explanation:[
      {heading:"A reliable response structure",body:"Answer the question directly, give one reason, add an example and finish with a consequence or suggestion. This makes a short spoken contribution coherent."},
      {heading:"Connect ideas accurately",body:"Use weil or dass with the verb at the end; deshalb or trotzdem in a main clause; and damit for purpose. Check the word order after each connector."},
      {heading:"Self-check before you finish",body:"Ask: Did I answer the task? Are my examples relevant? Are the verbs in the right position? Did I use an appropriate register? Can the listener follow my sequence?"}
    ],
    exercises:[
      {id:"b1-integrated-1",type:"multiple_choice",prompt:"Choose the correct clause: Ich unterstütze das Projekt, weil es vielen Menschen ___.",options:[{id:"a",label:"hilft"},{id:"b",label:"es hilft"},{id:"c",label:"helfen"}],correctOptionId:"a",explanation:"The finite verb goes to the end of a weil-clause."},
      {id:"b1-integrated-2",type:"text_entry",prompt:"Complete: Ich würde Abendkurse anbieten, damit mehr Menschen ___ können.",acceptedAnswers:["teilnehmen"],placeholder:"Infinitive",explanation:"With a modal verb at the end, the main infinitive comes immediately before können: teilnehmen können."},
      {id:"b1-integrated-3",type:"sentence_order",prompt:"Build: “I would offer more courses so that everyone can participate.”",tokens:[{id:"ich",text:"Ich"},{id:"würde",text:"würde"},{id:"mehr",text:"mehr"},{id:"kurse",text:"Kurse"},{id:"anbieten",text:"anbieten"},{id:"damit",text:"damit"},{id:"alle",text:"alle"},{id:"teilnehmen",text:"teilnehmen"},{id:"können",text:"können."}],correctOrder:["ich","würde","mehr","kurse","anbieten","damit","alle","teilnehmen","können"],explanation:"Ich würde mehr Kurse anbieten, damit alle teilnehmen können."},
      {id:"b1-integrated-4",type:"matching",prompt:"Match each task to the useful language.",pairs:[{id:"opinion",left:"Give an opinion",right:"Meiner Meinung nach …"},{id:"reason",left:"Give a reason",right:"weil …"},{id:"suggest",left:"Make a suggestion",right:"Ich würde vorschlagen, …"}],explanation:"These frames help organise a clear B1 response."}
    ]
  }
];
