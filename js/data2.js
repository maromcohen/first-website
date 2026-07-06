/* ===== לומדים אנגלית — אוצר מילים רמה 2-3 + אוצר מילים אקדמי לאמירנ"ט ===== */
/* אותו פורמט: en = אנגלית, he = תרגום, t = תעתיק */

const VOCAB2 = {
  feelings: {
    title: "רגשות ותחושות",
    icon: "😊",
    level: 2,
    words: [
      { en: "Feeling", he: "רגש / תחושה", t: "פִילִינְג" },
      { en: "Angry", he: "כועס", t: "אֶנְגְרִי" },
      { en: "Afraid / Scared", he: "מפחד", t: "אַפְרֵייד / סְקֶרְד" },
      { en: "Worried", he: "מודאג", t: "ווֹרִיד" },
      { en: "Excited", he: "נרגש", t: "אֶקְסַייטֶד" },
      { en: "Surprised", he: "מופתע", t: "סֶרְפְּרַייזְד" },
      { en: "Bored", he: "משועמם", t: "בּוֹרְד" },
      { en: "Proud", he: "גאה", t: "פְּרַאוּד" },
      { en: "Nervous", he: "לחוץ / עצבני", t: "נֶרְבֶס" },
      { en: "Calm", he: "רגוע", t: "קַאם" },
      { en: "Lonely", he: "בודד", t: "לוֹנְלִי" },
      { en: "Jealous", he: "מקנא", t: "גֶ'לֶס" },
      { en: "Disappointed", he: "מאוכזב", t: "דִיסָאפּוֹיְנְטֶד" },
      { en: "Grateful", he: "אסיר תודה", t: "גְרֵייטְפוּל" },
      { en: "Confused", he: "מבולבל", t: "קוֹנְפְיוּזְד" },
      { en: "Comfortable", he: "נוח / מרגיש בנוח", t: "קוֹמְפְטֶבֶּל" },
      { en: "Hope", he: "תקווה / לקוות", t: "הוֹפּ" },
      { en: "Fear", he: "פחד", t: "פִיר" },
      { en: "Joy", he: "שמחה", t: "ג'וֹי" },
      { en: "Stress", he: "לחץ", t: "סְטְרֶס" }
    ]
  },

  work: {
    title: "עבודה ולימודים",
    icon: "💼",
    level: 2,
    words: [
      { en: "Job", he: "עבודה / משרה", t: "ג'וֹבּ" },
      { en: "Office", he: "משרד", t: "אוֹפִיס" },
      { en: "Boss / Manager", he: "בוס / מנהל", t: "בּוֹס / מֶנֶגֶ'ר" },
      { en: "Employee", he: "עובד / שכיר", t: "אֶמְפְּלוֹיִי" },
      { en: "Salary", he: "משכורת", t: "סָלָרִי" },
      { en: "Meeting", he: "פגישה / ישיבה", t: "מִיטִינְג" },
      { en: "Interview", he: "ראיון", t: "אִינְטֶרְוְיוּ" },
      { en: "Experience", he: "ניסיון", t: "אֶקְסְפִּירִיאֶנְס" },
      { en: "University", he: "אוניברסיטה", t: "יוּנִיבֶרְסִיטִי" },
      { en: "Student", he: "סטודנט / תלמיד", t: "סְטוּדֶנְט" },
      { en: "Teacher / Professor", he: "מורה / פרופסור", t: "טִיצֶ'ר / פְּרוֹפֶסוֹר" },
      { en: "Course", he: "קורס", t: "קוֹרְס" },
      { en: "Degree", he: "תואר", t: "דִיגְרִי" },
      { en: "Exam / Test", he: "מבחן", t: "אֶגְזֶם / טֶסְט" },
      { en: "Grade", he: "ציון / כיתה", t: "גְרֵייד" },
      { en: "Homework", he: "שיעורי בית", t: "הוֹמְווֹרְק" },
      { en: "Lesson", he: "שיעור", t: "לֶסֶן" },
      { en: "Success", he: "הצלחה", t: "סַקְסֶס" },
      { en: "Mistake", he: "טעות", t: "מִיסְטֵייק" },
      { en: "Skill", he: "מיומנות / כישור", t: "סְקִיל" }
    ]
  },

  travel: {
    title: "נסיעות וטיולים",
    icon: "✈️",
    level: 2,
    words: [
      { en: "Trip / Journey", he: "טיול / מסע", t: "טְרִיפּ / גֶ'רְנִי" },
      { en: "Vacation", he: "חופשה", t: "וֵויקֵיישֶׁן" },
      { en: "Flight", he: "טיסה", t: "פְלַייט" },
      { en: "Ticket", he: "כרטיס", t: "טִיקֶט" },
      { en: "Passport", he: "דרכון", t: "פַּסְפּוֹרְט" },
      { en: "Hotel", he: "מלון", t: "הוֹטֶל" },
      { en: "Suitcase / Luggage", he: "מזוודה / מטען", t: "סוּטְקֵייס / לַאגֶג'" },
      { en: "Map", he: "מפה", t: "מֶפּ" },
      { en: "Tourist", he: "תייר", t: "טוּרִיסְט" },
      { en: "Abroad", he: "בחו\"ל", t: "אַבְּרוֹד" },
      { en: "Train", he: "רכבת", t: "טְרֵיין" },
      { en: "Taxi", he: "מונית", t: "טֶקְסִי" },
      { en: "To travel", he: "לנסוע / לטייל", t: "טוּ טְרָוֶול" },
      { en: "To arrive", he: "להגיע", t: "טוּ אָרַייב" },
      { en: "To leave", he: "לעזוב / לצאת", t: "טוּ לִיב" },
      { en: "To visit", he: "לבקר", t: "טוּ וִיזִיט" },
      { en: "To book / reserve", he: "להזמין (מקום)", t: "טוּ בּוּק / רִיזֶרְב" },
      { en: "Direction", he: "כיוון", t: "דִירֶקְשֶׁן" },
      { en: "Distance", he: "מרחק", t: "דִיסְטֶנְס" },
      { en: "Foreign", he: "זר", t: "פוֹרֶן" }
    ]
  },

  health: {
    title: "בריאות",
    icon: "🏥",
    level: 2,
    words: [
      { en: "Health", he: "בריאות", t: "הֶלְת'" },
      { en: "Healthy", he: "בריא", t: "הֶלְתִ'י" },
      { en: "Sick / Ill", he: "חולה", t: "סִיק / אִיל" },
      { en: "Doctor", he: "רופא", t: "דוֹקְטוֹר" },
      { en: "Nurse", he: "אח / אחות", t: "נֶרְס" },
      { en: "Medicine", he: "תרופה", t: "מֶדִיסִין" },
      { en: "Pain", he: "כאב", t: "פֵּיין" },
      { en: "Headache", he: "כאב ראש", t: "הֶדֵייק" },
      { en: "Fever", he: "חום", t: "פִיבֶר" },
      { en: "Cold (illness)", he: "הצטננות", t: "קוֹלְד" },
      { en: "Cough", he: "שיעול", t: "קוֹף" },
      { en: "Blood", he: "דם", t: "בְּלַאד" },
      { en: "Injury", he: "פציעה", t: "אִינְגֶ'רִי" },
      { en: "Treatment", he: "טיפול", t: "טְרִיטְמֶנְט" },
      { en: "Appointment", he: "תור / פגישה", t: "אַפּוֹיְנְטְמֶנְט" },
      { en: "Emergency", he: "מקרה חירום", t: "אִימֶרְגֶ'נְסִי" },
      { en: "To hurt", he: "לכאוב / לפגוע", t: "טוּ הֶרְט" },
      { en: "To rest", he: "לנוח", t: "טוּ רֶסְט" },
      { en: "To recover", he: "להחלים", t: "טוּ רִיקַאבֶר" },
      { en: "Exercise", he: "פעילות גופנית", t: "אֶקְסֶרְסַייז" }
    ]
  },

  nature: {
    title: "טבע ומזג אוויר",
    icon: "🌳",
    level: 2,
    words: [
      { en: "Weather", he: "מזג אוויר", t: "ווֶדֶ'ר" },
      { en: "Sun", he: "שמש", t: "סַאן" },
      { en: "Rain", he: "גשם", t: "רֵיין" },
      { en: "Wind", he: "רוח", t: "ווִינְד" },
      { en: "Cloud", he: "ענן", t: "קְלַאוּד" },
      { en: "Snow", he: "שלג", t: "סְנוֹ" },
      { en: "Storm", he: "סערה", t: "סְטוֹרְם" },
      { en: "Sky", he: "שמיים", t: "סְקַיי" },
      { en: "Sea", he: "ים", t: "סִי" },
      { en: "River", he: "נהר", t: "רִיבֶר" },
      { en: "Mountain", he: "הר", t: "מַאוּנְטֶן" },
      { en: "Desert", he: "מדבר", t: "דֶזֶרְט" },
      { en: "Forest", he: "יער", t: "פוֹרֶסְט" },
      { en: "Tree", he: "עץ", t: "טְרִי" },
      { en: "Flower", he: "פרח", t: "פְלַאוּאֶר" },
      { en: "Animal", he: "חיה", t: "אֶנִימָל" },
      { en: "Bird", he: "ציפור", t: "בֶּרְד" },
      { en: "Environment", he: "סביבה", t: "אֶנְוַויְרוֹנְמֶנְט" },
      { en: "Temperature", he: "טמפרטורה", t: "טֶמְפְּרָצֶ'ר" },
      { en: "Season", he: "עונה", t: "סִיזֶן" }
    ]
  },

  tech: {
    title: "טכנולוגיה ותקשורת",
    icon: "💻",
    level: 2,
    words: [
      { en: "Technology", he: "טכנולוגיה", t: "טֶקְנוֹלוֹגִ'י" },
      { en: "Internet", he: "אינטרנט", t: "אִינְטֶרְנֶט" },
      { en: "Website", he: "אתר אינטרנט", t: "ווֶבְּסַייט" },
      { en: "Email", he: "אימייל / דוא\"ל", t: "אִימֵייל" },
      { en: "Message", he: "הודעה", t: "מֶסֶג'" },
      { en: "Screen", he: "מסך", t: "סְקְרִין" },
      { en: "Keyboard", he: "מקלדת", t: "קִיבּוֹרְד" },
      { en: "Password", he: "סיסמה", t: "פַּסְווֹרְד" },
      { en: "File", he: "קובץ", t: "פַייל" },
      { en: "Software", he: "תוכנה", t: "סוֹפְטְווֶר" },
      { en: "Application (app)", he: "אפליקציה", t: "אַפְּלִיקֵיישֶׁן" },
      { en: "Camera", he: "מצלמה", t: "קֶמֶרָה" },
      { en: "News", he: "חדשות", t: "נְיוּז" },
      { en: "Information", he: "מידע", t: "אִינְפוֹרְמֵיישֶׁן" },
      { en: "To download", he: "להוריד (קובץ)", t: "טוּ דַאוּנְלוֹד" },
      { en: "To send", he: "לשלוח", t: "טוּ סֶנְד" },
      { en: "To receive", he: "לקבל", t: "טוּ רִיסִיב" },
      { en: "To search", he: "לחפש", t: "טוּ סֶרְץ'" },
      { en: "To connect", he: "להתחבר", t: "טוּ קוֹנֶקְט" },
      { en: "Online", he: "מקוון / ברשת", t: "אוֹנְלַיין" }
    ]
  },

  academic1: {
    title: "מילים אקדמיות לאמירנ\"ט — חלק א'",
    icon: "🎓",
    level: 3,
    words: [
      { en: "Achieve", he: "להשיג", t: "אָצִ'יב" },
      { en: "Affect", he: "להשפיע על", t: "אָפֶקְט" },
      { en: "Although", he: "למרות ש...", t: "אוֹלְדוֹ'" },
      { en: "Amount", he: "כמות", t: "אָמַאוּנְט" },
      { en: "Ancient", he: "עתיק", t: "אֵיינְצֶ'נְט" },
      { en: "Approach", he: "גישה / להתקרב", t: "אַפְּרוֹץ'" },
      { en: "Argue", he: "לטעון / להתווכח", t: "אַרְגְיוּ" },
      { en: "Available", he: "זמין", t: "אָבֵיילֶבֶּל" },
      { en: "Avoid", he: "להימנע מ...", t: "אָבוֹיְד" },
      { en: "Benefit", he: "תועלת / יתרון", t: "בֶּנֶפִיט" },
      { en: "Cause", he: "לגרום / סיבה", t: "קוֹז" },
      { en: "Century", he: "מאה (שנים)", t: "סֶנְצֶ'רִי" },
      { en: "Common", he: "נפוץ / משותף", t: "קוֹמוֹן" },
      { en: "Compare", he: "להשוות", t: "קוֹמְפֶּר" },
      { en: "Consider", he: "לשקול / להחשיב", t: "קוֹנְסִידֶר" },
      { en: "Consist of", he: "להיות מורכב מ...", t: "קוֹנְסִיסְט אוֹב" },
      { en: "Contain", he: "להכיל", t: "קוֹנְטֵיין" },
      { en: "Create", he: "ליצור", t: "קְרִיאֵייט" },
      { en: "Decrease", he: "לרדת / ירידה", t: "דִיקְרִיס" },
      { en: "Increase", he: "לעלות / עלייה", t: "אִינְקְרִיס" },
      { en: "Despite", he: "למרות", t: "דִיסְפַּייט" },
      { en: "Develop", he: "לפתח", t: "דִיבֶלוֹפּ" },
      { en: "Discover", he: "לגלות", t: "דִיסְקַאבֶר" },
      { en: "Effect", he: "השפעה / תוצאה", t: "אִיפֶקְט" },
      { en: "Efficient", he: "יעיל", t: "אִיפִישֶנְט" },
      { en: "Encourage", he: "לעודד", t: "אִינְקַארֶג'" },
      { en: "Entire", he: "שלם / כל ה...", t: "אֶנְטַייר" },
      { en: "Essential", he: "חיוני", t: "אִיסֶנְשֶל" },
      { en: "Evidence", he: "ראיה / הוכחה", t: "אֶבִידֶנְס" },
      { en: "Expand", he: "להתרחב / להרחיב", t: "אֶקְסְפֶּנְד" },
      { en: "Explain", he: "להסביר", t: "אֶקְסְפְּלֵיין" },
      { en: "Familiar", he: "מוכר", t: "פָמִילְיָאר" },
      { en: "Frequent", he: "תכוף / תדיר", t: "פְרִיקְוֶונְט" },
      { en: "Gain", he: "להרוויח / לצבור", t: "גֵיין" },
      { en: "However", he: "אולם / עם זאת", t: "הַאוּאֶבֶר" },
      { en: "Identify", he: "לזהות", t: "אַיידֶנְטִיפַיי" },
      { en: "Improve", he: "לשפר", t: "אִימְפְּרוּב" },
      { en: "Include", he: "לכלול", t: "אִינְקְלוּד" },
      { en: "Influence", he: "השפעה / להשפיע", t: "אִינְפְלוּאֶנְס" }
    ]
  },

  academic2: {
    title: "מילים אקדמיות לאמירנ\"ט — חלק ב'",
    icon: "📖",
    level: 3,
    words: [
      { en: "Lack", he: "מחסור / חוסר", t: "לֶק" },
      { en: "Maintain", he: "לתחזק / לשמר", t: "מֵיינְטֵיין" },
      { en: "Major", he: "עיקרי / מרכזי", t: "מֵייגֶ'ר" },
      { en: "Method", he: "שיטה", t: "מֶתוֹ'ד" },
      { en: "Moreover", he: "יתרה מזאת", t: "מוֹרְאוֹבֶר" },
      { en: "Necessary", he: "הכרחי / נחוץ", t: "נֶסֶסֶרִי" },
      { en: "Obtain", he: "להשיג / לקבל", t: "אוֹבְּטֵיין" },
      { en: "Occur", he: "להתרחש / לקרות", t: "אוֹקֶר" },
      { en: "Opportunity", he: "הזדמנות", t: "אוֹפּוֹרְטוּנִיטִי" },
      { en: "Particular", he: "מסוים / מיוחד", t: "פַּרְטִיקְיוּלָר" },
      { en: "Population", he: "אוכלוסייה", t: "פּוֹפּיוּלֵיישֶׁן" },
      { en: "Prevent", he: "למנוע", t: "פְּרִיבֶנְט" },
      { en: "Process", he: "תהליך", t: "פְּרוֹסֶס" },
      { en: "Produce", he: "לייצר", t: "פְּרוֹדְיוּס" },
      { en: "Provide", he: "לספק", t: "פְּרוֹבַייד" },
      { en: "Purpose", he: "מטרה", t: "פֶּרְפֶּס" },
      { en: "Rare", he: "נדיר", t: "רֶר" },
      { en: "Recent", he: "לאחרונה / עדכני", t: "רִיסֶנְט" },
      { en: "Reduce", he: "להפחית / לצמצם", t: "רִידְיוּס" },
      { en: "Remain", he: "להישאר", t: "רִימֵיין" },
      { en: "Require", he: "לדרוש / להצריך", t: "רִיקְוַוייר" },
      { en: "Research", he: "מחקר", t: "רִיסֶרְץ'" },
      { en: "Resource", he: "משאב", t: "רִיסוֹרְס" },
      { en: "Respond", he: "להגיב", t: "רִיסְפּוֹנְד" },
      { en: "Result", he: "תוצאה", t: "רִיזַלְט" },
      { en: "Reveal", he: "לחשוף / לגלות", t: "רִיבִיל" },
      { en: "Several", he: "כמה / מספר", t: "סֶבְרָל" },
      { en: "Significant", he: "משמעותי", t: "סִיגְנִיפִיקֶנְט" },
      { en: "Similar", he: "דומה", t: "סִימִילָר" },
      { en: "Society", he: "חברה (אנושית)", t: "סוֹסַייאֶטִי" },
      { en: "Source", he: "מקור", t: "סוֹרְס" },
      { en: "Suggest", he: "להציע / לרמוז", t: "סַגֶ'סְט" },
      { en: "Support", he: "לתמוך / תמיכה", t: "סַפּוֹרְט" },
      { en: "Therefore", he: "לכן / לפיכך", t: "דֶ'רְפוֹר" },
      { en: "Threat", he: "איום", t: "תְ'רֶט" },
      { en: "Various", he: "שונים / מגוונים", t: "וֶרִיוֹס" },
      { en: "Whereas", he: "בעוד ש... / לעומת זאת", t: "ווֶרְאָז" },
      { en: "Whole", he: "שלם / כל", t: "הוֹל" },
      { en: "Widespread", he: "נפוץ / נרחב", t: "ווַיידְסְפְּרֶד" }
    ]
  }
};

/* ===== שאלות דקדוק לרמות 2-3 ===== */
const GRAMMAR_QUESTIONS2 = [
  {
    q: "השלימו: I ___ never eaten sushi.",
    choices: ["am", "have", "was", "did"],
    correct: 1,
    explain: "Present Perfect: have + V3. I have never eaten = אף פעם לא אכלתי (בחיי)."
  },
  {
    q: "השלימו: She ___ here since 2020.",
    choices: ["lives", "is living", "has lived", "living"],
    correct: 2,
    explain: "since = מאז ← Present Perfect: She has lived here since 2020 = היא גרה כאן מאז 2020 (ועדיין)."
  },
  {
    q: "השלימו: He ___ finished his homework yet.",
    choices: ["hasn't", "doesn't", "isn't", "didn't"],
    correct: 0,
    explain: "yet בשלילה הולך עם Present Perfect: He hasn't finished yet = הוא עדיין לא סיים."
  },
  {
    q: "השלימו: While I ___ dinner, the phone rang.",
    choices: ["cook", "was cooking", "am cooking", "have cooked"],
    correct: 1,
    explain: "פעולה ארוכה שנקטעה = עבר ממושך: While I was cooking = בזמן שבישלתי."
  },
  {
    q: "מה פירוש: You mustn't park here?",
    choices: ["אתה לא חייב לחנות כאן", "אסור לחנות כאן", "כדאי לחנות כאן", "אפשר לחנות כאן"],
    correct: 1,
    explain: "mustn't = אסור! (לא 'לא חייב' — זה don't have to)."
  },
  {
    q: "השלימו: You ___ see a doctor about that cough.",
    choices: ["should", "would", "did", "were"],
    correct: 0,
    explain: "should = כדאי / רצוי: כדאי שתלך לרופא עם השיעול הזה."
  },
  {
    q: "השלימו: This test is ___ than the last one.",
    choices: ["easy", "easier", "easiest", "more easy"],
    correct: 1,
    explain: "השוואה של תואר קצר: easy → easier than. the easiest = הכי קל (הפלגה)."
  },
  {
    q: "השלימו: This is ___ restaurant in the city.",
    choices: ["good", "better", "the best", "the most good"],
    correct: 2,
    explain: "הפלגה של good היא יוצאת דופן: good → better → the best."
  },
  {
    q: "השלימו (תנאי 1): If it rains, we ___ home.",
    choices: ["stay", "will stay", "stayed", "would stay"],
    correct: 1,
    explain: "תנאי 1: If + הווה ← will + פועל. אם ירד גשם, נישאר בבית."
  },
  {
    q: "השלימו (תנאי 2): If I ___ rich, I would travel the world.",
    choices: ["am", "will be", "were", "have been"],
    correct: 2,
    explain: "תנאי 2 (דמיוני): If + עבר ← would. באנגלית תקנית: If I were rich."
  },
  {
    q: "השלימו: I enjoy ___ books in the evening.",
    choices: ["read", "to read", "reading", "reads"],
    correct: 2,
    explain: "אחרי enjoy תמיד בא gerund (ing): I enjoy reading = אני נהנה לקרוא."
  },
  {
    q: "השלימו: They decided ___ to Haifa.",
    choices: ["moving", "to move", "move", "moved"],
    correct: 1,
    explain: "אחרי decide בא to + פועל: They decided to move = הם החליטו לעבור."
  },
  {
    q: "השלימו: I don't have ___ money.",
    choices: ["some", "any", "many", "a few"],
    correct: 1,
    explain: "בשלילה משתמשים ב-any: I don't have any money = אין לי כסף."
  },
  {
    q: "השלימו: How ___ sugar do you want?",
    choices: ["many", "much", "few", "any"],
    correct: 1,
    explain: "sugar הוא לא-ספיר ← much. How much sugar = כמה סוכר. many — רק לספירים (books, cars)."
  },
  {
    q: "השלימו: She loves him and he loves ___.",
    choices: ["she", "hers", "her", "herself"],
    correct: 2,
    explain: "כינוי מושא: she ← her. הוא אוהב אותה = he loves her."
  },
  {
    q: "איזה משפט הוא בסביל (Passive)?",
    choices: ["They built the bridge in 1990.", "The bridge was built in 1990.", "They were building the bridge.", "The bridge is very old."],
    correct: 1,
    explain: "סביל = to be + V3: The bridge was built = הגשר נבנה. הדגש על מה שקרה לגשר, לא על מי בנה."
  },
  {
    q: "השלימו: When we arrived, the movie ___ already started.",
    choices: ["has", "had", "was", "is"],
    correct: 1,
    explain: "Past Perfect — פעולה שקרתה לפני פעולה אחרת בעבר: had already started = כבר התחיל (לפני שהגענו)."
  },
  {
    q: "השלימו (תנאי 3): If I had studied, I ___ the exam.",
    choices: ["would pass", "will pass", "would have passed", "passed"],
    correct: 2,
    explain: "תנאי 3: If + had + V3 ← would have + V3. אילו למדתי, הייתי עובר (אבל לא למדתי)."
  },
  {
    q: "השלימו: The woman ___ lives next door is a doctor.",
    choices: ["which", "who", "whose", "where"],
    correct: 1,
    explain: "פסוקית זיקה לאנשים: who. האישה שגרה ליד היא רופאה."
  },
  {
    q: "השלימו: The man ___ car was stolen called the police.",
    choices: ["who", "which", "whose", "that"],
    correct: 2,
    explain: "whose = שייכות: האיש שמכוניתו נגנבה. whose car = המכונית שלו."
  },
  {
    q: "מה פירוש המשפט: He said he would call me?",
    choices: ["הוא אמר שהוא התקשר אליי", "הוא אמר שהוא יתקשר אליי", "הוא אומר שהוא מתקשר אליי", "הוא שאל אם התקשרתי"],
    correct: 1,
    explain: "דיבור עקיף: will ← would. \"I will call you\" ← He said he would call me = שהוא יתקשר."
  },
  {
    q: "מה המשמעות של: Despite the rain, the game continued?",
    choices: ["בגלל הגשם המשחק נמשך", "למרות הגשם המשחק נמשך", "המשחק הופסק בגלל הגשם", "אם ירד גשם המשחק יימשך"],
    correct: 1,
    explain: "Despite = למרות. despite + שם עצם (the rain). למרות הגשם, המשחק נמשך."
  },
  {
    q: "השלימו: Prices rose; ___, sales dropped.",
    choices: ["moreover", "as a result", "for instance", "in addition"],
    correct: 1,
    explain: "יש כאן סיבה ותוצאה: המחירים עלו ← כתוצאה מכך המכירות ירדו. as a result = כתוצאה מכך."
  },
  {
    q: "מה פירוש: give up?",
    choices: ["לתת מתנה", "לוותר", "לקום", "להתחיל"],
    correct: 1,
    explain: "give up = לוותר. Never give up! = לעולם אל תוותרו! (phrasal verb — משמעות שונה מ-give)."
  },
  {
    q: "מה פירוש: find out?",
    choices: ["לאבד", "לצאת החוצה", "לגלות / לברר", "למצוא חן"],
    correct: 2,
    explain: "find out = לגלות, לברר: I found out the truth = גיליתי את האמת."
  },
  {
    q: "המילה unhappiness בנויה מ:",
    choices: ["un + happi + ness: לא + שמח + סיומת שם עצם = אומללות", "פועל בעבר", "שם תואר בהשוואה", "צורת רבים"],
    correct: 0,
    explain: "un (שלילה) + happy (שמח) + ness (הופך לשם עצם) = חוסר אושר. פירוק מילים עוזר לנחש משמעות!"
  }
];

/* חבילות כרטיסיות נוספות לרמות 2-3 */
const FLASHCARD_DECKS2 = {
  level2: { title: "רמה 2 — בינוני", categories: ["feelings", "work", "travel", "health", "nature", "tech"] },
  academic: { title: "מילים אקדמיות לאמירנ\"ט", categories: ["academic1", "academic2"] }
};
