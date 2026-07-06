/* ===== בנק שאלות בסגנון אמירנ"ט ===== */
/* difficulty: 1 = קל, 2 = בינוני, 3 = קשה */
/* בכל שאלה: q, choices, correct (אינדקס), explain (הסבר בעברית) */

/* ---------- השלמת משפטים (Sentence Completion) ---------- */
const AMIRNET_COMPLETIONS = [
  // ===== קל =====
  {
    difficulty: 1,
    q: "Dogs are very ____ animals; they always stay close to their owners.",
    choices: ["loyal", "empty", "narrow", "sudden"],
    correct: 0,
    explain: "loyal = נאמן. כלבים הם חיות נאמנות שנשארות קרובות לבעליהן. empty = ריק, narrow = צר, sudden = פתאומי."
  },
  {
    difficulty: 1,
    q: "Water is ____ for all living things; nothing can survive without it.",
    choices: ["boring", "essential", "quiet", "broken"],
    correct: 1,
    explain: "essential = חיוני. הרמז: 'nothing can survive without it' — שום דבר לא שורד בלעדיו."
  },
  {
    difficulty: 1,
    q: "The library is a ____ place; people are not allowed to talk loudly there.",
    choices: ["noisy", "dangerous", "quiet", "expensive"],
    correct: 2,
    explain: "quiet = שקט. הרמז: אסור לדבר בקול רם — סימן שהמקום שקט."
  },
  {
    difficulty: 1,
    q: "She was very ____ after running ten kilometers.",
    choices: ["tired", "tall", "early", "sweet"],
    correct: 0,
    explain: "tired = עייף. אחרי ריצה של 10 ק\"מ הגיוני להיות עייף."
  },
  {
    difficulty: 1,
    q: "You should wear a coat today because it is very ____ outside.",
    choices: ["warm", "cold", "soft", "light"],
    correct: 1,
    explain: "cold = קר. אם צריך מעיל — קר בחוץ. שימו לב ל-because שמסביר את הסיבה."
  },
  {
    difficulty: 1,
    q: "The children were ____ when they saw the presents under the tree.",
    choices: ["excited", "asleep", "absent", "heavy"],
    correct: 0,
    explain: "excited = נרגשים. ילדים שרואים מתנות מתרגשים. asleep = ישנים, absent = נעדרים, heavy = כבדים."
  },
  {
    difficulty: 1,
    q: "My grandfather is 92 years old; he is the ____ person in our family.",
    choices: ["youngest", "fastest", "oldest", "shortest"],
    correct: 2,
    explain: "oldest = המבוגר ביותר. בן 92 — המבוגר במשפחה. שימו לב לצורת ההפלגה est."
  },
  {
    difficulty: 1,
    q: "I could not open the door because I ____ my keys at the office.",
    choices: ["found", "forgot", "bought", "washed"],
    correct: 1,
    explain: "forgot = שכחתי. לא יכולתי לפתוח את הדלת כי שכחתי את המפתחות."
  },
  {
    difficulty: 1,
    q: "Please speak more ____; I cannot hear you.",
    choices: ["quietly", "loudly", "sadly", "rarely"],
    correct: 1,
    explain: "loudly = בקול רם. 'אני לא שומע אותך' → דבר יותר בקול. quietly = בשקט (הפוך מהנדרש)."
  },
  {
    difficulty: 1,
    q: "The bakery sells fresh ____ every morning.",
    choices: ["bread", "shoes", "books", "chairs"],
    correct: 0,
    explain: "bread = לחם. מאפייה (bakery) מוכרת לחם טרי. זו שאלת אוצר מילים בסיסית — צריך להכיר את המילה bakery."
  },
  {
    difficulty: 1,
    q: "He drinks a ____ of coffee every morning before work.",
    choices: ["slice", "cup", "pair", "piece"],
    correct: 1,
    explain: "a cup of coffee = כוס קפה. צירוף קבוע (collocation). slice = פרוסה, pair = זוג, piece = חתיכה."
  },
  {
    difficulty: 1,
    q: "The museum is ____ on Mondays, so we will visit it on Tuesday.",
    choices: ["open", "closed", "full", "free"],
    correct: 1,
    explain: "closed = סגור. הרמז: 'so we will visit on Tuesday' — לכן נבקר ביום אחר. מילת הקישור so מציינת תוצאה."
  },

  // ===== בינוני =====
  {
    difficulty: 2,
    q: "The company decided to ____ its prices in order to attract more customers.",
    choices: ["reduce", "punish", "translate", "celebrate"],
    correct: 0,
    explain: "reduce = להפחית. כדי למשוך לקוחות מורידים מחירים. 'in order to' = כדי ל... מציין מטרה."
  },
  {
    difficulty: 2,
    q: "Scientists have not yet found a ____ to this rare disease.",
    choices: ["salary", "cure", "habit", "profit"],
    correct: 1,
    explain: "cure = תרופה / מרפא. מדענים עוד לא מצאו מרפא למחלה הנדירה. salary = משכורת, habit = הרגל, profit = רווח."
  },
  {
    difficulty: 2,
    q: "Although the exam was difficult, most students ____ to pass it.",
    choices: ["refused", "failed", "managed", "avoided"],
    correct: 2,
    explain: "managed to = הצליחו. Although = למרות ש... — המבחן היה קשה, ובכל זאת רובם הצליחו לעבור. זהו ניגוד."
  },
  {
    difficulty: 2,
    q: "The bridge was closed to traffic because it was no longer ____.",
    choices: ["safe", "wide", "modern", "famous"],
    correct: 0,
    explain: "safe = בטוח. סוגרים גשר לתנועה כשהוא כבר לא בטוח. 'no longer' = כבר לא."
  },
  {
    difficulty: 2,
    q: "It is difficult to ____ between the twins; they look exactly alike.",
    choices: ["agree", "distinguish", "complain", "arrive"],
    correct: 1,
    explain: "distinguish = להבחין. קשה להבחין בין התאומים כי הם נראים זהים. distinguish between = להבחין בין."
  },
  {
    difficulty: 2,
    q: "The lecture was so ____ that several students fell asleep.",
    choices: ["fascinating", "boring", "brief", "useful"],
    correct: 1,
    explain: "boring = משעמם. התוצאה (סטודנטים נרדמו) מרמזת שההרצאה הייתה משעממת. so...that = כל כך... עד ש..."
  },
  {
    difficulty: 2,
    q: "Regular exercise can ____ the risk of heart disease.",
    choices: ["decrease", "invent", "describe", "borrow"],
    correct: 0,
    explain: "decrease = להפחית. פעילות גופנית סדירה מפחיתה את הסיכון למחלות לב."
  },
  {
    difficulty: 2,
    q: "The two countries signed an ____ to stop the fighting.",
    choices: ["opinion", "agreement", "argument", "invitation"],
    correct: 1,
    explain: "agreement = הסכם. מדינות חותמות על הסכם להפסקת לחימה. argument = ויכוח — מילה דומה אבל הפוכה במשמעות!"
  },
  {
    difficulty: 2,
    q: "Unlike his quiet brother, Daniel is very ____.",
    choices: ["shy", "silent", "talkative", "lazy"],
    correct: 2,
    explain: "talkative = דברן. Unlike = בניגוד ל... — האח שקט, ולכן דניאל ההפך: דברן. חפשו את מילת הניגוד!"
  },
  {
    difficulty: 2,
    q: "The instructions were so ____ that nobody understood how to build the shelf.",
    choices: ["confusing", "simple", "helpful", "short"],
    correct: 0,
    explain: "confusing = מבלבלות. אף אחד לא הבין — סימן שההוראות היו מבלבלות. so...that שוב מציין תוצאה."
  },
  {
    difficulty: 2,
    q: "You must get the manager's ____ before you change the work schedule.",
    choices: ["approval", "removal", "arrival", "survival"],
    correct: 0,
    explain: "approval = אישור. צריך את אישור המנהל לפני שינוי. שימו לב לסיומת al שהופכת פועל לשם עצם: approve → approval."
  },
  {
    difficulty: 2,
    q: "The population of the city has ____ rapidly over the last decade.",
    choices: ["grown", "slept", "cooked", "painted"],
    correct: 0,
    explain: "grown = גדלה. אוכלוסייה גדלה במהירות בעשור האחרון. decade = עשור. Present Perfect: has grown."
  },

  // ===== קשה =====
  {
    difficulty: 3,
    q: "The evidence presented in court was ____; it could not prove the suspect's guilt.",
    choices: ["conclusive", "inconclusive", "abundant", "irrelevant"],
    correct: 1,
    explain: "inconclusive = לא חד-משמעי. הראיות לא יכלו להוכיח אשמה — כלומר לא היו מכריעות. התחילית in = שלילה."
  },
  {
    difficulty: 3,
    q: "Despite its small size, the ant is capable of carrying objects many times its own ____.",
    choices: ["weight", "height", "length", "worth"],
    correct: 0,
    explain: "weight = משקל. נמלה נושאת חפצים כבדים פי כמה ממשקלה. Despite = למרות — ניגוד לגודל הקטן."
  },
  {
    difficulty: 3,
    q: "The government introduced new regulations to ____ air pollution in major cities.",
    choices: ["promote", "curb", "worship", "resemble"],
    correct: 1,
    explain: "curb = לרסן / לבלום. רגולציות נועדו לבלום זיהום אוויר. promote = לקדם (הפוך!), resemble = להידמות."
  },
  {
    difficulty: 3,
    q: "Her explanation was so ____ that even the experts had trouble following it.",
    choices: ["straightforward", "intricate", "obvious", "concise"],
    correct: 1,
    explain: "intricate = מסובך / מורכב. אפילו מומחים התקשו לעקוב — ההסבר היה מורכב. straightforward = פשוט וישיר (הפוך)."
  },
  {
    difficulty: 3,
    q: "The species is on the ____ of extinction; fewer than fifty individuals remain in the wild.",
    choices: ["verge", "surface", "margin", "peak"],
    correct: 0,
    explain: "on the verge of = על סף. המין על סף הכחדה — נותרו פחות מ-50 פרטים. צירוף קבוע שחוזר במבחנים."
  },
  {
    difficulty: 3,
    q: "The findings of the new study ____ the widely accepted theory.",
    choices: ["contradict", "anticipate", "accompany", "postpone"],
    correct: 0,
    explain: "contradict = סותרים. ממצאי המחקר סותרים את התיאוריה המקובלת. anticipate = לצפות מראש, postpone = לדחות."
  },
  {
    difficulty: 3,
    q: "Because the two languages developed in isolation, they bear little ____ to each other.",
    choices: ["resemblance", "resistance", "assistance", "insistence"],
    correct: 0,
    explain: "resemblance = דמיון. שפות שהתפתחו בנפרד כמעט לא דומות זו לזו. bear resemblance to = להיות דומה ל... שימו לב למילים הדומות בצליל!"
  },
  {
    difficulty: 3,
    q: "The committee's decision was ____ criticized by both supporters and opponents of the plan.",
    choices: ["harshly", "barely", "scarcely", "gently"],
    correct: 0,
    explain: "harshly = בחריפות. ההחלטה זכתה לביקורת חריפה משני הצדדים. barely/scarcely = בקושי, gently = בעדינות."
  },
  {
    difficulty: 3,
    q: "Ancient manuscripts are extremely ____ and must be handled with great care.",
    choices: ["durable", "fragile", "flexible", "portable"],
    correct: 1,
    explain: "fragile = שביר / עדין. כתבי יד עתיקים שבירים ודורשים זהירות. durable = עמיד (הפוך במשמעות)."
  },
  {
    difficulty: 3,
    q: "The witness's account of the accident was ____ with the police report.",
    choices: ["consistent", "reluctant", "proficient", "abundant"],
    correct: 0,
    explain: "consistent with = עולה בקנה אחד עם. עדות העד תאמה את דוח המשטרה. צירוף קבוע: consistent with."
  },
  {
    difficulty: 3,
    q: "Far from being ____, the professor's theory gained wide acceptance within a few years.",
    choices: ["endorsed", "dismissed", "confirmed", "praised"],
    correct: 1,
    explain: "dismissed = נדחתה. Far from being X = רחוק מלהיות X, כלומר ההפך: התיאוריה לא נדחתה אלא התקבלה. מבנה מכשיל נפוץ!"
  },
  {
    difficulty: 3,
    q: "The medication should be taken ____ to the doctor's instructions.",
    choices: ["according", "regarding", "owing", "relating"],
    correct: 0,
    explain: "according to = בהתאם ל... / על פי. יש לקחת את התרופה לפי הוראות הרופא. צירוף קבוע שחובה להכיר."
  }
];

/* ---------- ניסוח מחדש (Restatement) ---------- */
const AMIRNET_RESTATEMENTS = [
  // ===== קל =====
  {
    difficulty: 1,
    q: "Dan is taller than his brother.",
    choices: [
      "Dan's brother is shorter than Dan.",
      "Dan's brother is taller than Dan.",
      "Dan and his brother are the same height.",
      "Dan is the shortest in his family."
    ],
    correct: 0,
    explain: "דן גבוה מאחיו = אחיו נמוך מדן. אותה משמעות מכיוון הפוך. השאר הופכים את היחס או משנים אותו."
  },
  {
    difficulty: 1,
    q: "The store is closed on Saturdays.",
    choices: [
      "The store is open every day.",
      "You cannot shop there on Saturdays.",
      "The store closes early on Saturdays.",
      "The store is only open on Saturdays."
    ],
    correct: 1,
    explain: "החנות סגורה בשבתות = אי אפשר לקנות שם בשבתות. 'closes early' = נסגרת מוקדם — זה שונה מסגורה כל היום!"
  },
  {
    difficulty: 1,
    q: "Maya rarely eats meat.",
    choices: [
      "Maya eats meat very often.",
      "Maya never eats meat.",
      "Maya does not eat meat very often.",
      "Maya loves eating meat."
    ],
    correct: 2,
    explain: "rarely = לעיתים רחוקות = לא לעיתים קרובות. שימו לב: rarely אינו never (אף פעם) — היא כן אוכלת בשר, רק מעט."
  },
  {
    difficulty: 1,
    q: "It is too cold to swim today.",
    choices: [
      "We cannot swim today because of the cold.",
      "The water is warm enough for swimming.",
      "We will swim even though it is cold.",
      "Swimming makes you feel cold."
    ],
    correct: 0,
    explain: "too cold to swim = קר מדי בשביל לשחות = אי אפשר לשחות בגלל הקור. too + תואר + to = 'מדי... בשביל ל...'"
  },
  {
    difficulty: 1,
    q: "Everyone in the class passed the test except Tom.",
    choices: [
      "Tom was the only student who failed the test.",
      "Tom passed the test easily.",
      "Nobody in the class passed the test.",
      "Tom did not take the test."
    ],
    correct: 0,
    explain: "כולם עברו חוץ מטום = טום היחיד שנכשל. except = חוץ מ... שימו לב ש'לא ניגש' זה לא אותו דבר כמו 'נכשל'... אבל מבין האפשרויות זו הקרובה היחידה במשמעות."
  },
  {
    difficulty: 1,
    q: "I have never been to Paris.",
    choices: [
      "I visit Paris every year.",
      "This is my first time in Paris.",
      "I have not visited Paris even once.",
      "I do not want to go to Paris."
    ],
    correct: 2,
    explain: "never = אף פעם = אפילו לא פעם אחת. 'This is my first time in Paris' אומר שאני שם עכשיו — תוספת מידע שלא במקור."
  },

  // ===== בינוני =====
  {
    difficulty: 2,
    q: "Had I known about the traffic, I would have left earlier.",
    choices: [
      "I knew about the traffic, so I left early.",
      "I did not know about the traffic, so I did not leave earlier.",
      "I left early even though there was no traffic.",
      "I always leave early because of the traffic."
    ],
    correct: 1,
    explain: "Had I known = If I had known = אילו ידעתי (אבל לא ידעתי). תנאי 3: המשמעות היא שבפועל לא ידעתי ולכן לא יצאתי מוקדם."
  },
  {
    difficulty: 2,
    q: "Not only did she win the competition, but she also broke the record.",
    choices: [
      "She won the competition but failed to break the record.",
      "She broke the record but lost the competition.",
      "She both won the competition and broke the record.",
      "She almost won the competition and the record."
    ],
    correct: 2,
    explain: "Not only X but also Y = גם X וגם Y. היא גם ניצחה וגם שברה שיא. מבנה ההיפוך (did she win) הוא רק תחביר — לא שלילה!"
  },
  {
    difficulty: 2,
    q: "The meeting was postponed due to the manager's illness.",
    choices: [
      "The meeting was canceled because the manager quit.",
      "The meeting took place despite the manager's illness.",
      "The meeting was delayed because the manager was sick.",
      "The manager became ill during the meeting."
    ],
    correct: 2,
    explain: "postponed = נדחתה = delayed. due to = בגלל. שימו לב: canceled = בוטלה (לא נדחתה!), despite = למרות (הפוך מ'בגלל')."
  },
  {
    difficulty: 2,
    q: "Few people attended the lecture.",
    choices: [
      "The lecture was not well attended.",
      "Quite a few people came to the lecture.",
      "Nobody came to the lecture.",
      "The lecture was canceled due to low attendance."
    ],
    correct: 0,
    explain: "Few = מעט (מעט אנשים הגיעו) = ההרצאה לא הייתה מלאה. זהירות: 'quite a few' = דווקא הרבה! ו-few אינו nobody."
  },
  {
    difficulty: 2,
    q: "Unless you hurry, you will miss the train.",
    choices: [
      "If you hurry, you will miss the train.",
      "If you do not hurry, you will miss the train.",
      "Even if you hurry, you will miss the train.",
      "You missed the train because you did not hurry."
    ],
    correct: 1,
    explain: "Unless = אם לא / אלא אם. Unless you hurry = If you don't hurry = אם לא תמהר, תפספס את הרכבת."
  },
  {
    difficulty: 2,
    q: "The novel was written by a relatively unknown author.",
    choices: [
      "A fairly obscure writer wrote the novel.",
      "The novel made its author famous.",
      "Nobody knows who wrote the novel.",
      "The author refused to publish the novel."
    ],
    correct: 0,
    explain: "סביל→פעיל: The novel was written by X = X wrote the novel. relatively unknown = fairly obscure = לא מוכר יחסית. 'אף אחד לא יודע מי כתב' — משמעות שונה לגמרי."
  },

  // ===== קשה =====
  {
    difficulty: 3,
    q: "Seldom has the city witnessed such widespread celebrations.",
    choices: [
      "The city often holds large celebrations.",
      "Such large celebrations are very unusual in the city.",
      "The city has never celebrated anything.",
      "The celebrations in the city were disappointing."
    ],
    correct: 1,
    explain: "Seldom = לעיתים נדירות. ההיפוך (Seldom has the city...) הוא תחבירי בלבד. משמעות: חגיגות כאלה נדירות מאוד בעיר — אבל לא 'אף פעם'."
  },
  {
    difficulty: 3,
    q: "But for his quick thinking, the accident would have been far worse.",
    choices: [
      "The accident was worse because he thought quickly.",
      "His quick thinking prevented the accident from being much worse.",
      "He caused the accident by acting too quickly.",
      "Despite his quick thinking, the accident was terrible."
    ],
    correct: 1,
    explain: "But for X = אלמלא X. אלמלא החשיבה המהירה שלו, התאונה הייתה חמורה בהרבה = החשיבה המהירה מנעה החמרה."
  },
  {
    difficulty: 3,
    q: "The results of the experiment were anything but conclusive.",
    choices: [
      "The experiment produced clear and definite results.",
      "The results of the experiment were far from definite.",
      "The experiment was not carried out properly.",
      "Only part of the results were conclusive."
    ],
    correct: 1,
    explain: "anything but X = הכול חוץ מ-X = ממש לא X. התוצאות היו ממש לא חד-משמעיות = far from definite. ביטוי מכשיל קלאסי!"
  },
  {
    difficulty: 3,
    q: "It was not until the 20th century that women gained the right to vote in most countries.",
    choices: [
      "Women could vote in most countries before the 20th century.",
      "In most countries, women received the right to vote only in the 20th century.",
      "By the 20th century, women had lost the right to vote.",
      "Women in most countries still cannot vote."
    ],
    correct: 1,
    explain: "It was not until X that Y = רק ב-X קרה Y. רק במאה ה-20 נשים קיבלו זכות הצבעה ברוב המדינות."
  },
  {
    difficulty: 3,
    q: "However talented he may be, he still needs years of training.",
    choices: [
      "Because he is talented, he does not need training.",
      "No matter how talented he is, he still requires years of training.",
      "He is not talented enough to benefit from training.",
      "After years of training, he became very talented."
    ],
    correct: 1,
    explain: "However + תואר = לא משנה כמה... = No matter how. גם אם הוא מוכשר מאוד, עדיין דרושות שנות אימון."
  },
  {
    difficulty: 3,
    q: "The new policy is likely to benefit consumers at the expense of manufacturers.",
    choices: [
      "The policy will probably help consumers while hurting manufacturers.",
      "The policy will make products more expensive for consumers.",
      "Both consumers and manufacturers will gain from the policy.",
      "Manufacturers convinced the government to change the policy."
    ],
    correct: 0,
    explain: "at the expense of X = על חשבון X. המדיניות כנראה תיטיב עם צרכנים על חשבון היצרנים = תעזור לצרכנים ותפגע ביצרנים."
  }
];

/* ---------- הבנת הנקרא (Reading Comprehension) ---------- */
const AMIRNET_PASSAGES = [
  {
    difficulty: 2,
    title: "The History of Coffee",
    text: `Coffee is one of the most popular drinks in the world, but few people know its long history. According to legend, coffee was discovered in Ethiopia over a thousand years ago by a goat herder named Kaldi. He noticed that his goats became unusually energetic after eating red berries from a certain tree. Curious, he tried the berries himself and felt their stimulating effect.

From Ethiopia, coffee spread to the Arabian Peninsula, where it was first grown as a crop in Yemen in the fifteenth century. Coffee houses, called "qahveh khaneh," soon appeared in cities across the Middle East. These were not merely places to drink coffee; they became important centers of social life, where people gathered to talk, listen to music, and discuss the news of the day.

Coffee arrived in Europe in the seventeenth century. At first, some people were suspicious of the dark drink, and in some places religious leaders even tried to ban it. However, coffee quickly won popularity, and by the middle of the century, coffee houses had opened in major European cities. Today, more than two billion cups of coffee are consumed around the world every day.`,
    questions: [
      {
        q: "What is the main purpose of this passage?",
        choices: [
          "To explain how to prepare good coffee",
          "To describe the history of coffee",
          "To compare coffee houses in different countries",
          "To warn about the dangers of drinking coffee"
        ],
        correct: 1,
        explain: "שאלת מטרה ראשית: הקטע עוקב אחרי ההיסטוריה של הקפה — מאתיופיה, דרך תימן, ועד אירופה. אין הוראות הכנה ואין אזהרות."
      },
      {
        q: "According to the legend, Kaldi discovered coffee when he –",
        choices: [
          "planted coffee trees in Ethiopia",
          "bought berries at a local market",
          "saw the effect of certain berries on his goats",
          "opened the first coffee house"
        ],
        correct: 2,
        explain: "בפסקה הראשונה: קלדי שם לב שהעזים נעשו אנרגטיות אחרי שאכלו את הפירות האדומים — כך גילה את הקפה."
      },
      {
        q: "The phrase \"not merely\" (paragraph 2) suggests that coffee houses were –",
        choices: [
          "more than just places to drink coffee",
          "not popular in the Middle East",
          "the only places to hear music",
          "less important than people think"
        ],
        correct: 0,
        explain: "not merely = לא רק. בתי הקפה היו לא רק מקום לשתות קפה אלא גם מרכזים חברתיים."
      },
      {
        q: "According to the passage, when coffee first arrived in Europe –",
        choices: [
          "it immediately became the most popular drink",
          "some people did not trust it",
          "it was cheaper than in the Middle East",
          "only religious leaders were allowed to drink it"
        ],
        correct: 1,
        explain: "בפסקה השלישית: 'some people were suspicious of the dark drink' — חלק חשדו במשקה, ומנהיגים דתיים אף ניסו לאסור אותו."
      },
      {
        q: "It can be inferred from the passage that coffee today is –",
        choices: [
          "consumed in enormous quantities worldwide",
          "grown mainly in Europe",
          "banned in several countries",
          "losing its popularity"
        ],
        correct: 0,
        explain: "שאלת הסקה: יותר משני מיליארד כוסות ביום = כמויות עצומות בכל העולם. שימו לב למספר בסוף הקטע."
      }
    ]
  },

  {
    difficulty: 2,
    title: "Sleep and Memory",
    text: `Scientists have long known that sleep is essential for good health, but recent research has revealed that it also plays a critical role in learning and memory. During sleep, the brain does not simply rest; instead, it actively processes the information gathered during the day.

Researchers at several universities have conducted experiments in which two groups of students were asked to memorize lists of words. The first group slept normally after studying, while the second group stayed awake through the night. When both groups were tested the following evening, the students who had slept remembered significantly more words than those who had not.

The explanation lies in a process known as memory consolidation. While we sleep, the brain transfers new information from short-term storage to long-term memory, strengthening the connections between brain cells. Without enough sleep, this process is disrupted, and much of what we learn is lost.

These findings have important implications for students. Staying up all night to study before an exam — a common practice known as "cramming" — may actually harm performance rather than improve it. Experts therefore recommend that students spread their studying over several days and get a full night's sleep before a test.`,
    questions: [
      {
        q: "What is the main idea of this passage?",
        choices: [
          "Students should study in groups.",
          "Sleep is important for memory and learning.",
          "The brain rests completely during sleep.",
          "Exams cause students to lose sleep."
        ],
        correct: 1,
        explain: "הרעיון המרכזי: שינה חיונית לזיכרון וללמידה. הקטע כולו — הניסוי, ההסבר וההמלצות — תומך ברעיון הזה."
      },
      {
        q: "In the experiment described in paragraph 2, the students who slept normally –",
        choices: [
          "forgot most of the words",
          "were tested a week later",
          "remembered more words than the other group",
          "studied longer than the other group"
        ],
        correct: 2,
        explain: "הקבוצה שישנה זכרה משמעותית יותר מילים מהקבוצה שנשארה ערה. 'significantly more words'."
      },
      {
        q: "According to the passage, memory consolidation is –",
        choices: [
          "a method of studying for exams",
          "the transfer of information to long-term memory during sleep",
          "a disease that causes memory loss",
          "a technique invented by university researchers"
        ],
        correct: 1,
        explain: "בפסקה השלישית: במהלך השינה המוח מעביר מידע מאחסון קצר-טווח לזיכרון ארוך-טווח — זהו תהליך הקיבוע (consolidation)."
      },
      {
        q: "The word \"cramming\" (paragraph 4) refers to –",
        choices: [
          "studying all night before an exam",
          "sleeping before an important test",
          "spreading studying over several days",
          "memorizing lists of words"
        ],
        correct: 0,
        explain: "ההגדרה מופיעה ממש לפני המילה: 'Staying up all night to study before an exam — a common practice known as cramming'."
      },
      {
        q: "What do experts recommend, according to the last paragraph?",
        choices: [
          "Studying through the night before an exam",
          "Taking exams in the evening",
          "Studying over several days and sleeping well before a test",
          "Avoiding difficult courses"
        ],
        correct: 2,
        explain: "ההמלצה בסוף: לפרוס את הלמידה על פני כמה ימים ולישון לילה מלא לפני מבחן."
      }
    ]
  },

  {
    difficulty: 3,
    title: "The Placebo Effect",
    text: `One of the most puzzling phenomena in medicine is the placebo effect — the improvement in a patient's condition that results not from a treatment itself, but from the patient's belief that the treatment will work. In clinical trials, patients who receive nothing more than a sugar pill frequently report reduced pain, better sleep, and improved mood, provided they believe they are receiving genuine medicine.

The placebo effect is far from imaginary. Brain-imaging studies have demonstrated that when patients expect relief, their brains release natural chemicals, such as endorphins, which resemble the effects of actual drugs. In other words, expectation alone can trigger measurable biological changes.

This phenomenon presents a serious challenge for medical researchers. When testing a new drug, scientists must prove that it works better than a placebo; otherwise, any improvement might be due to patients' expectations rather than the drug itself. For this reason, modern clinical trials are usually "double-blind": neither the patients nor the doctors know who is receiving the real drug and who is receiving the placebo, until the trial is over.

Some researchers argue that the placebo effect should be viewed not as an obstacle, but as a valuable tool. If belief alone can reduce suffering, they suggest, doctors might harness this power deliberately — for example, by strengthening patients' confidence in their treatment. Others, however, warn that deceiving patients, even for their own benefit, raises troubling ethical questions.`,
    questions: [
      {
        q: "The main purpose of this passage is to –",
        choices: [
          "prove that most medicines do not really work",
          "discuss the placebo effect and its implications",
          "describe the history of clinical trials",
          "explain how endorphins are produced"
        ],
        correct: 1,
        explain: "הקטע מציג את אפקט הפלצבו, מסביר את הביולוגיה שלו, את האתגר המחקרי ואת הוויכוח סביבו — דיון רחב בתופעה והשלכותיה."
      },
      {
        q: "According to paragraph 1, patients may improve after taking a sugar pill if they –",
        choices: [
          "take it together with real medicine",
          "believe they are receiving real treatment",
          "are told it is only a placebo",
          "suffer from imaginary illnesses"
        ],
        correct: 1,
        explain: "בתנאי שהם מאמינים שהם מקבלים תרופה אמיתית — 'provided they believe they are receiving genuine medicine'. provided = בתנאי ש..."
      },
      {
        q: "The author mentions brain-imaging studies (paragraph 2) in order to –",
        choices: [
          "show that the placebo effect has a real biological basis",
          "prove that endorphins are stronger than drugs",
          "explain how new drugs are developed",
          "argue that expectations cannot be measured"
        ],
        correct: 0,
        explain: "שאלת 'in order to': מחקרי הדמיה מוזכרים כדי להראות שהאפקט אינו דמיוני — יש לו בסיס ביולוגי מדיד."
      },
      {
        q: "In a double-blind trial –",
        choices: [
          "patients know which treatment they receive, but doctors do not",
          "doctors know which treatment each patient receives, but patients do not",
          "neither patients nor doctors know who receives the real drug",
          "both patients and doctors choose the treatment together"
        ],
        correct: 2,
        explain: "מוגדר במפורש בפסקה השלישית: לא המטופלים ולא הרופאים יודעים מי מקבל את התרופה האמיתית עד סוף הניסוי."
      },
      {
        q: "It can be inferred from the last paragraph that using the placebo effect deliberately is –",
        choices: [
          "accepted by all researchers as good medical practice",
          "a matter of debate among researchers",
          "forbidden in modern medicine",
          "impossible without new technology"
        ],
        correct: 1,
        explain: "שאלת הסקה: 'Some researchers argue... Others, however, warn...' — יש מחלוקת. חלק בעד ניצול האפקט, אחרים מזהירים מבעיות אתיות."
      }
    ]
  }
];
