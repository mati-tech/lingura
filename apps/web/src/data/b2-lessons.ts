import type { Lesson } from "@/lib/lesson-types";

const makeLesson = (
  id: string,
  unit: string,
  title: string,
  objective: string,
  introduction: string,
  dialogue: Lesson["dialogue"],
  vocabulary: Lesson["vocabulary"],
  explanation: Lesson["explanation"],
  exercises: Lesson["exercises"],
): Lesson => ({ id, level: "B2", unit, title, estimatedMinutes: 50, objective, introduction, dialogue, vocabulary, explanation, exercises });

export const b2Lessons: Lesson[] = [
  makeLesson("b2-u1-l1-arguments","Unit 1 · Argumentation and professional communication","Developing a convincing argument",
    "Present a position, qualify it, support it with evidence and address a counterargument.",
    "At B2, an argument should do more than state an opinion. Make a clear claim, explain the reasoning, support it with an example and acknowledge a reasonable objection.",
    [
      {speaker:"Moderatorin",german:"Sollten Unternehmen dauerhaft mehr im Homeoffice arbeiten lassen?",english:"Should companies allow more permanent remote work?"},
      {speaker:"Dr. Weber",german:"Dafür spricht, dass Beschäftigte ihre Arbeitszeit oft flexibler gestalten können.",english:"One argument in favour is that employees can often organise their working time more flexibly."},
      {speaker:"Moderatorin",german:"Allerdings befürchten manche, dass der persönliche Austausch darunter leidet.",english:"However, some fear that personal interaction suffers as a result."},
      {speaker:"Dr. Weber",german:"Das ist ein berechtigter Einwand. Entscheidend ist deshalb, verbindliche Teamzeiten und klare Ziele zu vereinbaren.",english:"That is a legitimate objection. It is therefore crucial to agree on fixed team times and clear goals."}
    ],
    [{german:"der Einwand",english:"objection"},{german:"die Voraussetzung",english:"precondition"},{german:"etwas berücksichtigen",english:"to take something into account"},{german:"ausschlaggebend",english:"decisive"},{german:"eine These aufstellen",english:"to put forward a thesis"},{german:"belegen",english:"to substantiate"},{german:"hingegen",english:"by contrast"},{german:"infolgedessen",english:"as a result"}],
    [
      {heading:"Build an argument in stages",body:"State the claim, give a reason, add evidence or an example, then address a limitation. Frames include Dafür spricht …, Ein möglicher Einwand lautet … and Ausschlaggebend ist …."},
      {heading:"Qualify rather than overstate",body:"Use häufig, unter bestimmten Bedingungen, tendenziell and in vielen Fällen to avoid absolute claims when the evidence is limited."},
      {heading:"Connect contrast and consequence",body:"Hingegen and allerdings signal contrast; infolgedessen and folglich signal consequence. Check whether the connector begins a main clause or a subordinate clause."}
    ],
    [
      {id:"b2-arg-1",type:"multiple_choice",prompt:"Which phrase introduces a counterargument?",options:[{id:"a",label:"Ein möglicher Einwand lautet, dass …"},{id:"b",label:"Zusammenfassend lässt sich sagen, dass …"},{id:"c",label:"Zunächst möchte ich betonen, dass …"}],correctOptionId:"a",explanation:"Ein möglicher Einwand lautet, dass … explicitly introduces an objection."},
      {id:"b2-arg-2",type:"text_entry",prompt:"Complete: Das ist ein berechtigter ___.",acceptedAnswers:["Einwand"],placeholder:"Noun",explanation:"Einwand means objection."},
      {id:"b2-arg-3",type:"sentence_order",prompt:"Build: “Consequently, clear goals must be agreed.”",tokens:[{id:"infolgedessen",text:"Infolgedessen"},{id:"müssen",text:"müssen"},{id:"klare",text:"klare"},{id:"ziele",text:"Ziele"},{id:"vereinbart",text:"vereinbart"},{id:"werden",text:"werden."}],correctOrder:["infolgedessen","müssen","klare","ziele","vereinbart","werden"],explanation:"Infolgedessen müssen klare Ziele vereinbart werden."},
      {id:"b2-arg-4",type:"matching",prompt:"Match the argument function.",pairs:[{id:"claim",left:"eine These aufstellen",right:"to put forward a claim"},{id:"evidence",left:"eine Aussage belegen",right:"to substantiate a statement"},{id:"objection",left:"einen Einwand berücksichtigen",right:"to take an objection into account"}],explanation:"Precise argumentation depends on clear rhetorical functions."}
    ]),
  makeLesson("b2-u1-l2-register","Unit 1 · Argumentation and professional communication","Choosing register and nominal style",
    "Adapt language to formal and informal contexts and recognise common nominal constructions.",
    "Professional and academic German often uses nouns to package information compactly. In conversation, a verbal construction may sound more direct and natural.",
    [
      {speaker:"Redakteurin",german:"Warum wurde die Einführung des neuen Systems verschoben?",english:"Why was the introduction of the new system postponed?"},
      {speaker:"Projektleiter",german:"Weil die technische Prüfung noch nicht abgeschlossen war.",english:"Because the technical review had not yet been completed."},
      {speaker:"Redakteurin",german:"Können Sie die Verzögerung genauer erläutern?",english:"Can you explain the delay in more detail?"},
      {speaker:"Projektleiter",german:"Nach Abschluss der Prüfung wird ein neuer Termin bekannt gegeben.",english:"After completion of the review, a new date will be announced."}
    ],
    [{german:"die Einführung",english:"introduction / implementation"},{german:"die Verschiebung",english:"postponement"},{german:"die Durchführung",english:"implementation / carrying out"},{german:"nach Abschluss",english:"after completion"},{german:"die Verzögerung",english:"delay"},{german:"in Betracht ziehen",english:"to consider"},{german:"die Rückmeldung",english:"feedback"},{german:"die Vereinbarung",english:"agreement"}],
    [
      {heading:"Nominal style",body:"A verb can become a noun: das System einführen → die Einführung des Systems. This is common in reports, notices and formal discussions."},
      {heading:"Keep sentences readable",body:"Nominal phrases can become dense. When a sentence contains several nouns and genitives, consider rewriting part of it with a verb."},
      {heading:"Register choices",body:"Use formal greetings, complete polite requests and neutral vocabulary in professional correspondence. In familiar conversation, shorter verbal phrases may be more natural."}
    ],
    [
      {id:"b2-reg-1",type:"multiple_choice",prompt:"Which is a nominal construction?",options:[{id:"a",label:"Nachdem das System eingeführt wurde …"},{id:"b",label:"Nach der Einführung des Systems …"}],correctOptionId:"b",explanation:"Einführung is a noun formed from the verb einführen."},
      {id:"b2-reg-2",type:"text_entry",prompt:"Complete: Nach ___ der Prüfung wird der Termin bekannt gegeben.",acceptedAnswers:["Abschluss"],placeholder:"Noun",explanation:"Nach Abschluss is a common formal phrase."},
      {id:"b2-reg-3",type:"sentence_order",prompt:"Build: “The implementation of the project was delayed.”",tokens:[{id:"die",text:"Die"},{id:"durchführung",text:"Durchführung"},{id:"des",text:"des"},{id:"projekts",text:"Projekts"},{id:"wurde",text:"wurde"},{id:"verschoben",text:"verschoben."}],correctOrder:["die","durchführung","des","projekts","wurde","verschoben"],explanation:"Die Durchführung des Projekts wurde verschoben."},
      {id:"b2-reg-4",type:"matching",prompt:"Match verb and nominal form.",pairs:[{id:"einf",left:"einführen",right:"die Einführung"},{id:"versch",left:"verschieben",right:"die Verschiebung"},{id:"durch",left:"durchführen",right:"die Durchführung"}],explanation:"Recognising nominal forms helps with formal and academic texts."}
    ]),
  makeLesson("b2-u2-l1-reporting","Unit 2 · Media, research and reported information","Reporting claims and viewpoints",
    "Summarise another person's position and distinguish direct quotation from reported speech.",
    "In reports, interviews and formal writing, German often uses Konjunktiv I to mark reported speech. If the form is identical to the indicative, writers may choose an alternative form or use dass.",
    [
      {speaker:"Journalistin",german:"Die Sprecherin erklärte: „Die Lage verbessert sich.“",english:"The spokesperson explained: “The situation is improving.”"},
      {speaker:"Kollege",german:"In der Pressemitteilung heißt es, die Lage verbessere sich.",english:"The press release states that the situation is improving."},
      {speaker:"Journalistin",german:"Wird auch eine konkrete Zahl genannt?",english:"Is a specific figure also mentioned?"},
      {speaker:"Kollege",german:"Der Bericht gebe an, die Zahl der Anträge sei zurückgegangen.",english:"The report indicates that the number of applications has fallen."}
    ],
    [{german:"die Stellungnahme",english:"statement / position"},{german:"laut Aussage",english:"according to the statement"},{german:"angeblich",english:"allegedly"},{german:"wiedergeben",english:"to report / reproduce"},{german:"die Pressemitteilung",english:"press release"},{german:"der Bericht",english:"report"},{german:"die Behauptung",english:"claim"},{german:"zurückgehen",english:"to decrease"}],
    [
      {heading:"Konjunktiv I in reported speech",body:"Common forms include er sei, sie habe, er werde and sie könne. The form signals that the information is being reported rather than presented as the writer's own assertion."},
      {heading:"When forms overlap",body:"If a Konjunktiv I form is identical to the indicative, German may use a distinct Konjunktiv II form or a dass-clause. Follow the style and clarity of the text."},
      {heading:"Attribute the information",body:"Use laut dem Bericht, die Sprecherin erklärte, der Autor vertritt die Auffassung and dem Artikel zufolge to make the source clear."}
    ],
    [
      {id:"b2-report-1",type:"multiple_choice",prompt:"Which form marks reported speech?",options:[{id:"a",label:"Die Sprecherin sagt, die Lage sei stabil."},{id:"b",label:"Die Sprecherin sagt, die Lage ist stabil."}],correctOptionId:"a",explanation:"Sei is Konjunktiv I and marks reported speech."},
      {id:"b2-report-2",type:"text_entry",prompt:"Complete: Der Bericht sagt, die Zahl ___ zurückgegangen. (sein, Konjunktiv I)",acceptedAnswers:["sei"],placeholder:"Verb",explanation:"The Konjunktiv I form of sein is sei."},
      {id:"b2-report-3",type:"sentence_order",prompt:"Build: “The spokesperson says that the measure is necessary.”",tokens:[{id:"die",text:"Die"},{id:"sprecherin",text:"Sprecherin"},{id:"erklärt",text:"erklärt"},{id:"die2",text:"die"},{id:"maßnahme",text:"Maßnahme"},{id:"sei",text:"sei"},{id:"notwendig",text:"notwendig."}],correctOrder:["die","sprecherin","erklärt","die2","maßnahme","sei","notwendig"],explanation:"Die Sprecherin erklärt, die Maßnahme sei notwendig."},
      {id:"b2-report-4",type:"matching",prompt:"Match reporting phrases.",pairs:[{id:"laut",left:"laut dem Bericht",right:"according to the report"},{id:"zufolge",left:"dem Artikel zufolge",right:"according to the article"},{id:"auffassung",left:"die Auffassung vertreten",right:"to hold the view"}],explanation:"Attribution makes it clear whose position is being presented."}
    ]),
  makeLesson("b2-u2-l2-sources","Unit 2 · Media, research and reported information","Evaluating sources and evidence",
    "Evaluate the strength of information, qualify conclusions and discuss uncertainty.",
    "B2 learners need to distinguish evidence, interpretation and speculation. Use cautious language when a source is incomplete or a conclusion is not certain.",
    [
      {speaker:"Lea",german:"Die Studie zeigt einen deutlichen Zusammenhang zwischen Schlaf und Konzentration.",english:"The study shows a clear relationship between sleep and concentration."},
      {speaker:"Malik",german:"Das bedeutet jedoch nicht zwangsläufig, dass Schlafmangel die einzige Ursache ist.",english:"However, that does not necessarily mean that lack of sleep is the only cause."},
      {speaker:"Lea",german:"Welche Einschränkungen nennt die Untersuchung?",english:"What limitations does the study mention?"},
      {speaker:"Malik",german:"Die Stichprobe ist relativ klein, daher sollten die Ergebnisse mit Vorsicht interpretiert werden.",english:"The sample is relatively small, so the results should be interpreted with caution."}
    ],
    [{german:"die Stichprobe",english:"sample"},{german:"der Zusammenhang",english:"correlation / connection"},{german:"die Einschränkung",english:"limitation"},{german:"die Schlussfolgerung",english:"conclusion"},{german:"nachweisen",english:"to demonstrate / prove"},{german:"darauf hindeuten",english:"to indicate"},{german:"mit Vorsicht",english:"with caution"},{german:"zwangsläufig",english:"necessarily"}],
    [
      {heading:"Evidence and interpretation",body:"Eine Studie weist nach … is a strong claim. Die Ergebnisse deuten darauf hin … is more cautious. Avoid treating correlation as proof of causation."},
      {heading:"Qualifying a conclusion",body:"Use möglicherweise, vermutlich, tendenziell, unter diesen Bedingungen and lässt sich nicht ausschließen to express degrees of certainty."},
      {heading:"Discuss limitations",body:"Mention sample size, method, date, scope and possible bias. A reliable discussion explains what the evidence can and cannot support."}
    ],
    [
      {id:"b2-source-1",type:"multiple_choice",prompt:"Which phrase is the most cautious?",options:[{id:"a",label:"Das beweist eindeutig, dass …"},{id:"b",label:"Die Ergebnisse deuten darauf hin, dass …"},{id:"c",label:"Es steht zweifellos fest, dass …"}],correctOptionId:"b",explanation:"Deuten darauf hin signals an indication rather than definitive proof."},
      {id:"b2-source-2",type:"text_entry",prompt:"Complete: Die Ergebnisse sollten mit ___ interpretiert werden.",acceptedAnswers:["Vorsicht"],placeholder:"Noun",explanation:"The phrase is mit Vorsicht."},
      {id:"b2-source-3",type:"sentence_order",prompt:"Build: “The sample is relatively small.”",tokens:[{id:"die",text:"Die"},{id:"stichprobe",text:"Stichprobe"},{id:"ist",text:"ist"},{id:"relativ",text:"relativ"},{id:"klein",text:"klein."}],correctOrder:["die","stichprobe","ist","relativ","klein"],explanation:"Die Stichprobe ist relativ klein."},
      {id:"b2-source-4",type:"matching",prompt:"Match research terms.",pairs:[{id:"stichprobe",left:"die Stichprobe",right:"sample"},{id:"einschraenkung",left:"die Einschränkung",right:"limitation"},{id:"schluss",left:"die Schlussfolgerung",right:"conclusion"}],explanation:"Precise research vocabulary helps you evaluate claims."}
    ]),
  makeLesson("b2-u3-l1-collocations","Unit 3 · Study, work and complex information","Precise vocabulary and verb-noun collocations",
    "Use common formal collocations accurately in academic and workplace contexts.",
    "Advanced fluency depends on choosing natural word combinations, not simply translating each word. Learn frequent verb-noun pairs as complete units.",
    [
      {speaker:"Projektleiterin",german:"Wir müssen eine Entscheidung treffen, bevor wir den Antrag einreichen.",english:"We need to make a decision before submitting the application."},
      {speaker:"Kollege",german:"Ich würde zunächst eine Risikoanalyse durchführen.",english:"I would first carry out a risk analysis."},
      {speaker:"Projektleiterin",german:"Einverstanden. Anschließend sollten wir die Ergebnisse zur Verfügung stellen.",english:"Agreed. Afterwards we should make the results available."},
      {speaker:"Kollege",german:"Dann können alle Beteiligten Stellung dazu nehmen.",english:"Then all participants can comment on it."}
    ],
    [{german:"eine Entscheidung treffen",english:"to make a decision"},{german:"eine Analyse durchführen",english:"to carry out an analysis"},{german:"einen Antrag einreichen",english:"to submit an application"},{german:"zur Verfügung stellen",english:"to make available"},{german:"Stellung nehmen zu",english:"to comment on"},{german:"Maßnahmen ergreifen",english:"to take measures"},{german:"in Frage kommen",english:"to be considered"},{german:"Verantwortung übernehmen",english:"to take responsibility"}],
    [
      {heading:"Learn collocations as units",body:"German often uses a light verb with a noun: eine Entscheidung treffen, Maßnahmen ergreifen, Kritik üben. Memorise the full phrase and its case/preposition."},
      {heading:"Choose precise combinations",body:"Do not translate English combinations word for word. German uses eine Frage stellen, einen Antrag einreichen and Verantwortung übernehmen."},
      {heading:"Use collocations in context",body:"Build a short sentence around each phrase and note whether it is formal, neutral or conversational."}
    ],
    [
      {id:"b2-coll-1",type:"multiple_choice",prompt:"Choose the natural collocation.",options:[{id:"a",label:"eine Entscheidung machen"},{id:"b",label:"eine Entscheidung treffen"},{id:"c",label:"eine Entscheidung nehmen"}],correctOptionId:"b",explanation:"The standard collocation is eine Entscheidung treffen."},
      {id:"b2-coll-2",type:"text_entry",prompt:"Complete: Wir müssen Maßnahmen ___.",acceptedAnswers:["ergreifen"],placeholder:"Verb",explanation:"The collocation is Maßnahmen ergreifen."},
      {id:"b2-coll-3",type:"sentence_order",prompt:"Build: “We will make the results available.”",tokens:[{id:"wir",text:"Wir"},{id:"werden",text:"werden"},{id:"die",text:"die"},{id:"ergebnisse",text:"Ergebnisse"},{id:"zur",text:"zur"},{id:"verfügung",text:"Verfügung"},{id:"stellen",text:"stellen."}],correctOrder:["wir","werden","die","ergebnisse","zur","verfügung","stellen"],explanation:"Wir werden die Ergebnisse zur Verfügung stellen."},
      {id:"b2-coll-4",type:"matching",prompt:"Match collocations.",pairs:[{id:"entscheidung",left:"eine Entscheidung",right:"treffen"},{id:"antrag",left:"einen Antrag",right:"einreichen"},{id:"verantwortung",left:"Verantwortung",right:"übernehmen"}],explanation:"The verb is part of the collocation and should be learned with the noun."}
    ]),
  makeLesson("b2-u3-l2-participles","Unit 3 · Study, work and complex information","Compact descriptions with participle phrases",
    "Understand and use common participle adjectives to create concise descriptions.",
    "Written German often uses participles as adjectives to compress information. These forms agree with the noun and take adjective endings.",
    [
      {speaker:"Redakteur",german:"Die gestern veröffentlichte Studie sorgt für Diskussionen.",english:"The study published yesterday is causing discussion."},
      {speaker:"Kollegin",german:"Vor allem die darin beschriebenen Veränderungen sind interessant.",english:"The changes described in it are particularly interesting."},
      {speaker:"Redakteur",german:"Die beteiligten Fachleute haben unterschiedliche Einschätzungen.",english:"The experts involved have differing assessments."},
      {speaker:"Kollegin",german:"Das überrascht nicht, denn die langfristigen Folgen sind noch unklar.",english:"That is not surprising, because the long-term effects are still unclear."}
    ],
    [{german:"veröffentlicht",english:"published"},{german:"die Veränderung",english:"change"},{german:"beteiligt",english:"involved"},{german:"die Einschätzung",english:"assessment"},{german:"langfristig",english:"long-term"},{german:"die Folge",english:"consequence"},{german:"die Fachleute",english:"experts"},{german:"umfassend",english:"comprehensive"}],
    [
      {heading:"Participle I and II as adjectives",body:"Participle I often describes an ongoing or active quality: die steigenden Kosten. Participle II often describes a completed or passive result: die veröffentlichten Daten."},
      {heading:"Adjective endings still apply",body:"When a participle stands before a noun, it takes an adjective ending: die veröffentlichte Studie, mit den beteiligten Fachleuten."},
      {heading:"Expand a compact phrase",body:"Die gestern veröffentlichte Studie means Die Studie, die gestern veröffentlicht wurde. The shorter form is common in written German."}
    ],
    [
      {id:"b2-part-1",type:"multiple_choice",prompt:"Which phrase describes costs that are increasing?",options:[{id:"a",label:"die gestiegenen Kosten"},{id:"b",label:"die steigenden Kosten"}],correctOptionId:"b",explanation:"Steigend is Partizip I and describes an ongoing increase."},
      {id:"b2-part-2",type:"text_entry",prompt:"Complete: die gestern veröffentlicht___ Studie",acceptedAnswers:["e"],placeholder:"Adjective ending",explanation:"Feminine nominative with definite article takes -e: die veröffentlichte Studie."},
      {id:"b2-part-3",type:"sentence_order",prompt:"Build: “The data published yesterday are important.”",tokens:[{id:"die",text:"Die"},{id:"gestern",text:"gestern"},{id:"veröffentlichten",text:"veröffentlichten"},{id:"daten",text:"Daten"},{id:"sind",text:"sind"},{id:"wichtig",text:"wichtig."}],correctOrder:["die","gestern","veröffentlichten","daten","sind","wichtig"],explanation:"Die gestern veröffentlichten Daten sind wichtig."},
      {id:"b2-part-4",type:"matching",prompt:"Match the participle form to its sense.",pairs:[{id:"steigend",left:"steigend",right:"increasing / ongoing"},{id:"veroeffentlicht",left:"veröffentlicht",right:"published / completed"},{id:"beteiligt",left:"beteiligt",right:"involved"}],explanation:"Participle forms can function as adjectives before nouns."}
    ]),
  makeLesson("b2-u4-l1-concession","Unit 4 · Debate, nuance and hypothetical reasoning","Concession, emphasis and nuanced contrast",
    "Express concessions and nuanced contrasts without making an argument sound absolute.",
    "B2 discussions require a range of connectors. Choose a structure that matches the relationship between ideas and the register of the situation.",
    [
      {speaker:"Moderator",german:"Die Reform wird von vielen begrüßt, nichtsdestotrotz gibt es offene Fragen.",english:"The reform is welcomed by many; nevertheless, there are open questions."},
      {speaker:"Expertin",german:"So sinnvoll die Maßnahme auch sein mag, sie löst nicht jedes Problem.",english:"As sensible as the measure may be, it does not solve every problem."},
      {speaker:"Moderator",german:"Inwiefern müsste sie ergänzt werden?",english:"In what way would it need to be supplemented?"},
      {speaker:"Expertin",german:"Vorausgesetzt, die Finanzierung steht, könnte man zunächst eine Pilotphase einführen.",english:"Provided that funding is secured, a pilot phase could first be introduced."}
    ],
    [{german:"nichtsdestotrotz",english:"nevertheless"},{german:"so … auch",english:"however … may"},{german:"vorausgesetzt",english:"provided that"},{german:"inwiefern",english:"in what way / to what extent"},{german:"die Maßnahme",english:"measure"},{german:"die Pilotphase",english:"pilot phase"},{german:"allerdings",english:"however"},{german:"wohingegen",english:"whereas"}],
    [
      {heading:"Concession with obwohl and dennoch",body:"Obwohl introduces a subordinate clause; dennoch and nichtsdestotrotz can introduce a main clause. Avoid stacking several contrast markers unnecessarily."},
      {heading:"So … auch",body:"So sinnvoll die Idee auch ist, … is a concessive structure: however sensible the idea may be, … The finite verb appears at the end of the opening clause."},
      {heading:"Conditions and qualifications",body:"Vorausgesetzt, dass … and sofern … introduce conditions. Use them to state the limits under which a proposal is valid."}
    ],
    [
      {id:"b2-conc-1",type:"multiple_choice",prompt:"Choose the correct continuation: So überzeugend das Argument auch ___, es braucht Belege.",options:[{id:"a",label:"ist"},{id:"b",label:"es ist"},{id:"c",label:"sein"}],correctOptionId:"a",explanation:"In the concessive so … auch clause, the finite verb comes at the end."},
      {id:"b2-conc-2",type:"text_entry",prompt:"Complete: ___ die Finanzierung gesichert ist, kann das Projekt beginnen.",acceptedAnswers:["Sofern","Vorausgesetzt"],placeholder:"Conditional connector",explanation:"Sofern or vorausgesetzt introduces a condition."},
      {id:"b2-conc-3",type:"sentence_order",prompt:"Build: “Nevertheless, there are still questions.”",tokens:[{id:"nichtsdestotrotz",text:"Nichtsdestotrotz"},{id:"gibt",text:"gibt"},{id:"es",text:"es"},{id:"noch",text:"noch"},{id:"fragen",text:"Fragen."}],correctOrder:["nichtsdestotrotz","gibt","es","noch","fragen"],explanation:"Nichtsdestotrotz gibt es noch Fragen."},
      {id:"b2-conc-4",type:"matching",prompt:"Match connectors to their function.",pairs:[{id:"concession",left:"so … auch",right:"concession"},{id:"condition",left:"sofern",right:"condition"},{id:"contrast",left:"wohingegen",right:"contrast / whereas"}],explanation:"Precise connectors make complex relationships easier to follow."}
    ]),
  makeLesson("b2-u4-l2-past","Unit 4 · Debate, nuance and hypothetical reasoning","Discussing unreal past situations",
    "Reflect on alternative past outcomes using Konjunktiv II in the past.",
    "Use the past Konjunktiv II to say what would have happened under different circumstances. This structure is useful for reflection, criticism and missed opportunities.",
    [
      {speaker:"Mara",german:"Hättest du die Nachricht früher gelesen, hättest du noch reagieren können.",english:"If you had read the message earlier, you could still have responded."},
      {speaker:"Jonas",german:"Stimmt. Ich wäre pünktlich angekommen, wenn der Zug nicht ausgefallen wäre.",english:"True. I would have arrived on time if the train had not been cancelled."},
      {speaker:"Mara",german:"Dann hätten wir den Termin nicht verschieben müssen.",english:"Then we would not have had to postpone the appointment."},
      {speaker:"Jonas",german:"Im Nachhinein ist man immer klüger.",english:"Hindsight is always 20/20."}
    ],
    [{german:"im Nachhinein",english:"in retrospect"},{german:"der Verlauf",english:"course / sequence"},{german:"ausfallen",english:"to be cancelled"},{german:"verschieben",english:"to postpone"},{german:"die Gelegenheit",english:"opportunity"},{german:"verpassen",english:"to miss"},{german:"hätte … können",english:"could have"},{german:"wäre … gewesen",english:"would have been"}],
    [
      {heading:"Past Konjunktiv II structure",body:"Use hätte/wäre + past participle: Ich hätte angerufen; ich wäre früher gekommen. With a modal verb, use hätte + infinitive + modal infinitive: Ich hätte kommen können."},
      {heading:"Conditions can be fronted or placed later",body:"Wenn ich es gewusst hätte, wäre ich gekommen. Ich wäre gekommen, wenn ich es gewusst hätte. The comma separates the subordinate clause."},
      {heading:"Choose haben or sein",body:"The auxiliary generally follows the Perfekt pattern of the main verb: hätte gelernt; wäre gefahren. Modal constructions use hätte plus the infinitive group."}
    ],
    [
      {id:"b2-past-1",type:"multiple_choice",prompt:"Complete: Wenn ich früher losgefahren wäre, ___ ich den Zug erreicht.",options:[{id:"a",label:"hätte"},{id:"b",label:"wäre"},{id:"c",label:"habe"}],correctOptionId:"a",explanation:"Erreichen uses haben: hätte erreicht."},
      {id:"b2-past-2",type:"text_entry",prompt:"Complete: Ich hätte dir helfen ___. (können)",acceptedAnswers:["können"],placeholder:"Infinitive",explanation:"With a modal verb in this construction, use hätte + infinitive + modal infinitive."},
      {id:"b2-past-3",type:"sentence_order",prompt:"Build: “If I had known, I would have called.”",tokens:[{id:"wenn",text:"Wenn"},{id:"ich",text:"ich"},{id:"es",text:"es"},{id:"gewusst",text:"gewusst"},{id:"hätte",text:"hätte"},{id:"hätte2",text:"hätte"},{id:"ich2",text:"ich"},{id:"angerufen",text:"angerufen."}],correctOrder:["wenn","ich","es","gewusst","hätte","hätte2","ich2","angerufen"],explanation:"Wenn ich es gewusst hätte, hätte ich angerufen."},
      {id:"b2-past-4",type:"matching",prompt:"Match the past hypothetical form.",pairs:[{id:"hätte",left:"hätte gelernt",right:"would have learned"},{id:"waere",left:"wäre gefahren",right:"would have travelled"},{id:"modal",left:"hätte kommen können",right:"could have come"}],explanation:"The auxiliary and participle/infinitive group form the past hypothetical."}
    ]),
  makeLesson("b2-u5-l1-alternatives","Unit 5 · Systems, change and complex processes","Passive alternatives and process descriptions",
    "Choose between passive constructions and active alternatives when describing processes.",
    "Formal German often avoids repeating passive forms. Use man, sich lassen and sein + zu-infinitive when they express the intended meaning clearly.",
    [
      {speaker:"Ingenieurin",german:"Die Anlage lässt sich vollständig automatisieren.",english:"The facility can be fully automated."},
      {speaker:"Kollege",german:"Welche Schritte sind dafür zu berücksichtigen?",english:"Which steps need to be taken into account for that?"},
      {speaker:"Ingenieurin",german:"Zunächst ist die Stromversorgung zu sichern; anschließend kann man die Steuerung testen.",english:"First, the power supply must be secured; afterwards the controls can be tested."},
      {speaker:"Kollege",german:"Damit lässt sich der Ablauf deutlich vereinfachen.",english:"That makes it possible to simplify the process considerably."}
    ],
    [{german:"sich lassen",english:"can be / is possible to"},{german:"sein + zu-Infinitiv",english:"must / can be done"},{german:"die Anlage",english:"facility / system"},{german:"die Stromversorgung",english:"power supply"},{german:"sichern",english:"to secure"},{german:"die Steuerung",english:"control system"},{german:"vereinfachen",english:"to simplify"},{german:"berücksichtigen",english:"to take into account"}],
    [
      {heading:"sich lassen + infinitive",body:"Die Aufgabe lässt sich lösen means the task can be solved. This often expresses possibility and can replace a passive construction."},
      {heading:"sein + zu-infinitive",body:"Die Regeln sind zu beachten can mean the rules must be observed. The exact force depends on context and may express necessity or possibility."},
      {heading:"man as an active alternative",body:"Man prüft die Daten is often clearer than a passive when the general actor is understood. Choose the form that best fits the focus and register."}
    ],
    [
      {id:"b2-pass-1",type:"multiple_choice",prompt:"What does Die Aufgabe lässt sich lösen mean?",options:[{id:"a",label:"The task can be solved."},{id:"b",label:"The task has been solved."},{id:"c",label:"The task must be forgotten."}],correctOptionId:"a",explanation:"Sich lassen + infinitive commonly expresses possibility."},
      {id:"b2-pass-2",type:"text_entry",prompt:"Complete: Die Regeln sind zu ___. (beachten)",acceptedAnswers:["beachten"],placeholder:"Infinitive",explanation:"The sein + zu-infinitive structure expresses that the rules must be observed."},
      {id:"b2-pass-3",type:"sentence_order",prompt:"Build: “The process can be simplified.”",tokens:[{id:"der",text:"Der"},{id:"ablauf",text:"Ablauf"},{id:"lässt",text:"lässt"},{id:"sich",text:"sich"},{id:"vereinfachen",text:"vereinfachen."}],correctOrder:["der","ablauf","lässt","sich","vereinfachen"],explanation:"Der Ablauf lässt sich vereinfachen."},
      {id:"b2-pass-4",type:"matching",prompt:"Match the construction and meaning.",pairs:[{id:"lassen",left:"sich lösen lassen",right:"can be solved"},{id:"seinzu",left:"ist zu beachten",right:"must be observed"},{id:"man",left:"man prüft",right:"one checks"}],explanation:"These alternatives can reduce repetitive passive constructions."}
    ]),
  makeLesson("b2-u5-l2-connectors","Unit 5 · Systems, change and complex processes","Structuring complex explanations",
    "Organise complex explanations with cause, consequence, condition and contrast connectors.",
    "Long explanations are easier to follow when each sentence has a clear function. Choose connectors that make the logical relationship explicit.",
    [
      {speaker:"Analystin",german:"Da die Nachfrage gestiegen ist, muss die Kapazität erweitert werden.",english:"Since demand has increased, capacity must be expanded."},
      {speaker:"Kollege",german:"Sofern die Finanzierung gesichert ist, kann die Umsetzung im Herbst beginnen.",english:"Provided funding is secured, implementation can begin in autumn."},
      {speaker:"Analystin",german:"Die Kosten sind zwar höher als erwartet, dennoch bleibt das Vorhaben wirtschaftlich.",english:"The costs are higher than expected, it is true; nevertheless, the project remains economically viable."},
      {speaker:"Kollege",german:"Demnach sollten wir die nächsten Schritte zeitnah festlegen.",english:"Accordingly, we should determine the next steps promptly."}
    ],
    [{german:"da",english:"since / because"},{german:"sofern",english:"provided that"},{german:"zwar … dennoch",english:"it is true … nevertheless"},{german:"demnach",english:"accordingly"},{german:"die Nachfrage",english:"demand"},{german:"die Kapazität",english:"capacity"},{german:"die Umsetzung",english:"implementation"},{german:"zeitnah",english:"promptly"}],
    [
      {heading:"Cause and consequence",body:"Da and zumal introduce subordinate clauses; deshalb, demnach and folglich can introduce a main clause. Check verb position after each connector."},
      {heading:"Condition and concession",body:"Sofern introduces a condition. Zwar … dennoch acknowledges a fact before presenting a contrasting conclusion."},
      {heading:"Avoid connector overload",body:"Do not place several connectors with the same function in one sentence. Use paragraph structure and topic sentences to guide the reader."}
    ],
    [
      {id:"b2-conn-1",type:"multiple_choice",prompt:"Choose the correct word order: Da die Nachfrage gestiegen ___, …",options:[{id:"a",label:"ist"},{id:"b",label:"die Nachfrage ist"},{id:"c",label:"war"}],correctOptionId:"a",explanation:"Da introduces a subordinate clause; the finite verb goes to the end."},
      {id:"b2-conn-2",type:"text_entry",prompt:"Complete: ___ die Finanzierung gesichert ist, kann das Projekt starten.",acceptedAnswers:["Sofern"],placeholder:"Connector",explanation:"Sofern introduces a condition."},
      {id:"b2-conn-3",type:"sentence_order",prompt:"Build: “Accordingly, we should set the next steps.”",tokens:[{id:"demnach",text:"Demnach"},{id:"sollten",text:"sollten"},{id:"wir",text:"wir"},{id:"die",text:"die"},{id:"nächsten",text:"nächsten"},{id:"schritte",text:"Schritte"},{id:"festlegen",text:"festlegen."}],correctOrder:["demnach","sollten","wir","die","nächsten","schritte","festlegen"],explanation:"Demnach sollten wir die nächsten Schritte festlegen."},
      {id:"b2-conn-4",type:"matching",prompt:"Match connector and logic.",pairs:[{id:"cause",left:"da",right:"cause"},{id:"condition",left:"sofern",right:"condition"},{id:"result",left:"demnach",right:"consequence"}],explanation:"Connectors signal the relationship between ideas."}
    ]),
  makeLesson("b2-u6-l1-reports","Unit 6 · Presentations, reports and synthesis","Writing structured reports and proposals",
    "Write a coherent report with a clear purpose, organised findings and actionable recommendations.",
    "A strong report makes its purpose visible and separates findings from recommendations. Use headings, topic sentences and consistent terminology.",
    [
      {speaker:"Teamleiter",german:"Welche Ergebnisse sollten in den Bericht aufgenommen werden?",english:"Which findings should be included in the report?"},
      {speaker:"Mitarbeiterin",german:"Zunächst die wichtigsten Beobachtungen, anschließend eine Bewertung der Risiken.",english:"First the key observations, followed by an assessment of the risks."},
      {speaker:"Teamleiter",german:"Und welche Empfehlung schlagen Sie vor?",english:"And what recommendation do you suggest?"},
      {speaker:"Mitarbeiterin",german:"Ich empfehle, die Maßnahme zunächst in einer kleinen Gruppe zu erproben und danach auszuwerten.",english:"I recommend testing the measure first in a small group and evaluating it afterwards."}
    ],
    [{german:"die Beobachtung",english:"observation"},{german:"die Bewertung",english:"assessment"},{german:"die Empfehlung",english:"recommendation"},{german:"die Umsetzung",english:"implementation"},{german:"auswerten",english:"to evaluate"},{german:"die Erkenntnis",english:"finding / insight"},{german:"der Handlungsbedarf",english:"need for action"},{german:"die Zusammenfassung",english:"summary"}],
    [
      {heading:"A report structure",body:"Use an introduction and purpose, a short method or context section, findings, discussion of limitations, recommendations and a concise conclusion."},
      {heading:"Separate findings and recommendations",body:"Die Ergebnisse zeigen … reports findings. Daraus ergibt sich die Empfehlung, … introduces a recommendation. Avoid presenting a proposal as if it were already proven."},
      {heading:"Make recommendations actionable",body:"Name an action, responsible party, time frame and success measure where appropriate. Use sollte, empfiehlt sich and es wäre sinnvoll, … to calibrate strength."}
    ],
    [
      {id:"b2-reportw-1",type:"multiple_choice",prompt:"Which phrase introduces a recommendation?",options:[{id:"a",label:"Die Ergebnisse zeigen …"},{id:"b",label:"Daraus ergibt sich die Empfehlung, …"},{id:"c",label:"Im Folgenden wird zunächst beschrieben …"}],correctOptionId:"b",explanation:"Daraus ergibt sich die Empfehlung explicitly introduces a recommendation."},
      {id:"b2-reportw-2",type:"text_entry",prompt:"Complete: Die Maßnahme sollte zunächst in einer kleinen Gruppe ___ werden.",acceptedAnswers:["erprobt"],placeholder:"Past participle",explanation:"The passive construction is sollte … erprobt werden."},
      {id:"b2-reportw-3",type:"sentence_order",prompt:"Build: “The results should be evaluated afterwards.”",tokens:[{id:"die",text:"Die"},{id:"ergebnisse",text:"Ergebnisse"},{id:"sollten",text:"sollten"},{id:"anschließend",text:"anschließend"},{id:"ausgewertet",text:"ausgewertet"},{id:"werden",text:"werden."}],correctOrder:["die","ergebnisse","sollten","anschließend","ausgewertet","werden"],explanation:"Die Ergebnisse sollten anschließend ausgewertet werden."},
      {id:"b2-reportw-4",type:"matching",prompt:"Match report sections.",pairs:[{id:"findings",left:"Ergebnisse",right:"findings"},{id:"bewertung",left:"Bewertung",right:"assessment"},{id:"empfehlung",left:"Empfehlung",right:"recommendation"}],explanation:"A report separates what was found from what should happen next."}
    ]),
  makeLesson("b2-u6-l2-integrated","Unit 6 · Presentations, reports and synthesis","Integrated B2 communication challenge",
    "Synthesize information, defend a qualified position and recommend a practical course of action.",
    "This integrated lesson brings together B2 argumentation, reported information, precise collocations, complex connectors and formal recommendations. It is formative practice, not a certified examination.",
    [
      {speaker:"Vorsitzende",german:"Welche Schlussfolgerung ziehen Sie aus den vorliegenden Daten?",english:"What conclusion do you draw from the available data?"},
      {speaker:"Berater",german:"Die Ergebnisse deuten darauf hin, dass das Modell grundsätzlich funktioniert, sofern die Finanzierung langfristig gesichert ist.",english:"The results indicate that the model works in principle, provided that funding is secured in the long term."},
      {speaker:"Vorsitzende",german:"Welche Risiken müssten berücksichtigt werden?",english:"Which risks would need to be taken into account?"},
      {speaker:"Berater",german:"Ein möglicher Einwand betrifft die begrenzte Stichprobe. Nichtsdestotrotz empfehle ich eine zeitlich begrenzte Pilotphase.",english:"One possible objection concerns the limited sample. Nevertheless, I recommend a time-limited pilot phase."}
    ],
    [{german:"die Schlussfolgerung ziehen",english:"to draw a conclusion"},{german:"vorliegend",english:"available / at hand"},{german:"grundsätzlich",english:"in principle"},{german:"langfristig",english:"long-term"},{german:"berücksichtigen",english:"to take into account"},{german:"zeitlich begrenzt",english:"time-limited"},{german:"die Pilotphase",english:"pilot phase"},{german:"eine Empfehlung aussprechen",english:"to make a recommendation"}],
    [
      {heading:"Synthesize rather than list",body:"Group related findings, compare their significance and state what follows from them. Attribute claims to sources and distinguish evidence from your interpretation."},
      {heading:"Defend a qualified position",body:"Use a claim, evidence, limitation and response to an objection. Acknowledge uncertainty where the data do not support a categorical conclusion."},
      {heading:"Final communication check",body:"Check register, paragraph logic, connector word order, collocations and whether the recommendation follows from the evidence."}
    ],
    [
      {id:"b2-integrated-1",type:"multiple_choice",prompt:"Which phrase best qualifies a conclusion based on limited evidence?",options:[{id:"a",label:"Die Ergebnisse deuten darauf hin, dass …"},{id:"b",label:"Damit ist endgültig bewiesen, dass …"},{id:"c",label:"Es ist vollkommen ausgeschlossen, dass …"}],correctOptionId:"a",explanation:"Deuten darauf hin communicates a supported but qualified interpretation."},
      {id:"b2-integrated-2",type:"text_entry",prompt:"Complete: Ein möglicher ___ betrifft die begrenzte Stichprobe.",acceptedAnswers:["Einwand"],placeholder:"Noun",explanation:"Einwand means objection."},
      {id:"b2-integrated-3",type:"sentence_order",prompt:"Build: “Nevertheless, I recommend a pilot phase.”",tokens:[{id:"nichtsdestotrotz",text:"Nichtsdestotrotz"},{id:"empfehle",text:"empfehle"},{id:"ich",text:"ich"},{id:"eine",text:"eine"},{id:"pilotphase",text:"Pilotphase."}],correctOrder:["nichtsdestotrotz","empfehle","ich","eine","pilotphase"],explanation:"Nichtsdestotrotz empfehle ich eine Pilotphase."},
      {id:"b2-integrated-4",type:"matching",prompt:"Match the communicative move.",pairs:[{id:"evidence",left:"Die Daten deuten darauf hin …",right:"Qualify evidence"},{id:"objection",left:"Ein möglicher Einwand …",right:"Introduce a counterargument"},{id:"recommend",left:"Ich empfehle …",right:"Make a recommendation"}],explanation:"A strong B2 contribution combines evidence, qualification and a clear recommendation."}
    ])
];
