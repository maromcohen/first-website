/* ===== לומדים אנגלית — כל הדאטה ===== */
/* כל מילה: en = אנגלית, he = תרגום לעברית, t = תעתיק (איך מבטאים) */

const VOCAB = {
  greetings: {
    title: "ברכות ומשפטים ראשונים",
    icon: "👋",
    words: [
      { en: "Hello", he: "שלום", t: "הֶלוֹ" },
      { en: "Hi", he: "היי (שלום לא רשמי)", t: "הַיי" },
      { en: "Good morning", he: "בוקר טוב", t: "גוּד מוֹרְנִינְג" },
      { en: "Good evening", he: "ערב טוב", t: "גוּד אִיבְנִינְג" },
      { en: "Good night", he: "לילה טוב", t: "גוּד נַייט" },
      { en: "Goodbye", he: "להתראות", t: "גוּדְבַּיי" },
      { en: "Please", he: "בבקשה (כשמבקשים)", t: "פְּלִיז" },
      { en: "Thank you", he: "תודה", t: "תֶ'נְק יוּ" },
      { en: "You're welcome", he: "בבקשה / על לא דבר", t: "יוֹר וֶלְקָם" },
      { en: "Sorry", he: "סליחה", t: "סוֹרִי" },
      { en: "Excuse me", he: "סליחה (כשפונים למישהו)", t: "אֶקְסְקְיוּז מִי" },
      { en: "How are you?", he: "מה שלומך?", t: "הַאוּ אַר יוּ?" },
      { en: "I'm fine, thanks", he: "אני בסדר, תודה", t: "אַיים פַיין, תֶ'נְקְס" },
      { en: "What is your name?", he: "מה שמך?", t: "ווֹט אִיז יוֹר נֵיים?" },
      { en: "My name is...", he: "שמי הוא...", t: "מַיי נֵיים אִיז..." },
      { en: "Nice to meet you", he: "נעים להכיר", t: "נַייס טוּ מִיט יוּ" },
      { en: "Yes", he: "כן", t: "יֶס" },
      { en: "No", he: "לא", t: "נוֹ" },
      { en: "I don't understand", he: "אני לא מבין/ה", t: "אַיי דוֹנְט אַנְדֶרְסְטֶנְד" },
      { en: "Can you help me?", he: "אתה יכול לעזור לי?", t: "קֶן יוּ הֶלְפּ מִי?" }
    ]
  },

  questions: {
    title: "מילות שאלה",
    icon: "❓",
    words: [
      { en: "What", he: "מה", t: "ווֹט" },
      { en: "Where", he: "איפה", t: "ווֶר" },
      { en: "When", he: "מתי", t: "ווֶן" },
      { en: "Who", he: "מי", t: "הוּ" },
      { en: "Why", he: "למה", t: "ווַיי" },
      { en: "How", he: "איך", t: "הַאוּ" },
      { en: "How much", he: "כמה (כמות/מחיר)", t: "הַאוּ מָאץ'" },
      { en: "How many", he: "כמה (מספר)", t: "הַאוּ מֶנִי" },
      { en: "Which", he: "איזה", t: "ווִיץ'" },
      { en: "Whose", he: "של מי", t: "הוּז" }
    ]
  },

  pronouns: {
    title: "כינויי גוף",
    icon: "🙋",
    words: [
      { en: "I", he: "אני", t: "אַיי" },
      { en: "You", he: "אתה / את / אתם", t: "יוּ" },
      { en: "He", he: "הוא", t: "הִי" },
      { en: "She", he: "היא", t: "שִׁי" },
      { en: "It", he: "זה (חפץ/חיה)", t: "אִיט" },
      { en: "We", he: "אנחנו", t: "ווִי" },
      { en: "They", he: "הם / הן", t: "דֵיי" },
      { en: "My", he: "שלי", t: "מַיי" },
      { en: "Your", he: "שלך / שלכם", t: "יוֹר" },
      { en: "His", he: "שלו", t: "הִיז" },
      { en: "Her", he: "שלה", t: "הֶר" },
      { en: "Our", he: "שלנו", t: "אַוּר" },
      { en: "Their", he: "שלהם", t: "דֵר" }
    ]
  },

  numbers: {
    title: "מספרים",
    icon: "🔢",
    words: [
      { en: "One", he: "אחת (1)", t: "ווָאן" },
      { en: "Two", he: "שתיים (2)", t: "טוּ" },
      { en: "Three", he: "שלוש (3)", t: "תְ'רִי" },
      { en: "Four", he: "ארבע (4)", t: "פוֹר" },
      { en: "Five", he: "חמש (5)", t: "פַייב" },
      { en: "Six", he: "שש (6)", t: "סִיקְס" },
      { en: "Seven", he: "שבע (7)", t: "סֶבֶן" },
      { en: "Eight", he: "שמונה (8)", t: "אֵייט" },
      { en: "Nine", he: "תשע (9)", t: "נַיין" },
      { en: "Ten", he: "עשר (10)", t: "טֶן" },
      { en: "Eleven", he: "אחת עשרה (11)", t: "אִילֶבֶן" },
      { en: "Twelve", he: "שתים עשרה (12)", t: "טְוֶולְב" },
      { en: "Thirteen", he: "שלוש עשרה (13)", t: "תֶ'רְטִין" },
      { en: "Twenty", he: "עשרים (20)", t: "טְוֶונְטִי" },
      { en: "Thirty", he: "שלושים (30)", t: "תֶ'רְטִי" },
      { en: "Forty", he: "ארבעים (40)", t: "פוֹרְטִי" },
      { en: "Fifty", he: "חמישים (50)", t: "פִיפְטִי" },
      { en: "Sixty", he: "שישים (60)", t: "סִיקְסְטִי" },
      { en: "Seventy", he: "שבעים (70)", t: "סֶבֶנְטִי" },
      { en: "Eighty", he: "שמונים (80)", t: "אֵייטִי" },
      { en: "Ninety", he: "תשעים (90)", t: "נַיינְטִי" },
      { en: "One hundred", he: "מאה (100)", t: "ווָאן הַאנְדְרֶד" }
    ]
  },

  time: {
    title: "ימים, חודשים וזמן",
    icon: "📅",
    words: [
      { en: "Sunday", he: "יום ראשון", t: "סַאנְדֵיי" },
      { en: "Monday", he: "יום שני", t: "מַאנְדֵיי" },
      { en: "Tuesday", he: "יום שלישי", t: "טְיוּזְדֵיי" },
      { en: "Wednesday", he: "יום רביעי", t: "ווֶנְזְדֵיי" },
      { en: "Thursday", he: "יום חמישי", t: "תֶ'רְזְדֵיי" },
      { en: "Friday", he: "יום שישי", t: "פְרַיידֵיי" },
      { en: "Saturday", he: "שבת", t: "סָטֶרְדֵיי" },
      { en: "Today", he: "היום", t: "טוּדֵיי" },
      { en: "Tomorrow", he: "מחר", t: "טוּמוֹרוֹ" },
      { en: "Yesterday", he: "אתמול", t: "יֶסְטֶרְדֵיי" },
      { en: "Week", he: "שבוע", t: "ווִיק" },
      { en: "Month", he: "חודש", t: "מַאנְת'" },
      { en: "Year", he: "שנה", t: "יִיר" },
      { en: "Hour", he: "שעה", t: "אַוּר" },
      { en: "Minute", he: "דקה", t: "מִינִיט" },
      { en: "Morning", he: "בוקר", t: "מוֹרְנִינְג" },
      { en: "Afternoon", he: "אחר הצהריים", t: "אַפְטֶרְנוּן" },
      { en: "Evening", he: "ערב", t: "אִיבְנִינְג" },
      { en: "Night", he: "לילה", t: "נַייט" },
      { en: "Now", he: "עכשיו", t: "נַאוּ" }
    ]
  },

  colors: {
    title: "צבעים",
    icon: "🎨",
    words: [
      { en: "Red", he: "אדום", t: "רֶד" },
      { en: "Blue", he: "כחול", t: "בְּלוּ" },
      { en: "Green", he: "ירוק", t: "גְרִין" },
      { en: "Yellow", he: "צהוב", t: "יֶלוֹ" },
      { en: "Orange", he: "כתום", t: "אוֹרֶנְג'" },
      { en: "Purple", he: "סגול", t: "פֶּרְפֶּל" },
      { en: "Pink", he: "ורוד", t: "פִּינְק" },
      { en: "Brown", he: "חום", t: "בְּרַאוּן" },
      { en: "Black", he: "שחור", t: "בְּלֶק" },
      { en: "White", he: "לבן", t: "ווַייט" },
      { en: "Gray", he: "אפור", t: "גְרֵיי" }
    ]
  },

  family: {
    title: "משפחה",
    icon: "👨‍👩‍👧‍👦",
    words: [
      { en: "Family", he: "משפחה", t: "פֶמִילִי" },
      { en: "Mother", he: "אמא", t: "מַאדֶ'ר" },
      { en: "Father", he: "אבא", t: "פַאדֶ'ר" },
      { en: "Parents", he: "הורים", t: "פֶּרֶנְטְס" },
      { en: "Brother", he: "אח", t: "בְּרַאדֶ'ר" },
      { en: "Sister", he: "אחות", t: "סִיסְטֶר" },
      { en: "Son", he: "בן", t: "סַאן" },
      { en: "Daughter", he: "בת", t: "דוֹטֶר" },
      { en: "Baby", he: "תינוק", t: "בֵּייבִּי" },
      { en: "Child", he: "ילד/ה", t: "צַ'יילְד" },
      { en: "Children", he: "ילדים", t: "צִ'ילְדְרֶן" },
      { en: "Grandmother", he: "סבתא", t: "גְרֶנְדְמַאדֶ'ר" },
      { en: "Grandfather", he: "סבא", t: "גְרֶנְדְפַאדֶ'ר" },
      { en: "Husband", he: "בעל", t: "הַאזְבֶּנְד" },
      { en: "Wife", he: "אישה (רעיה)", t: "ווַייף" },
      { en: "Friend", he: "חבר/ה", t: "פְרֶנְד" }
    ]
  },

  food: {
    title: "אוכל ושתייה",
    icon: "🍎",
    words: [
      { en: "Food", he: "אוכל", t: "פוּד" },
      { en: "Water", he: "מים", t: "ווֹטֶר" },
      { en: "Bread", he: "לחם", t: "בְּרֶד" },
      { en: "Milk", he: "חלב", t: "מִילְק" },
      { en: "Egg", he: "ביצה", t: "אֶג" },
      { en: "Cheese", he: "גבינה", t: "צִ'יז" },
      { en: "Apple", he: "תפוח", t: "אֶפֶּל" },
      { en: "Banana", he: "בננה", t: "בָּנָאנָה" },
      { en: "Orange (fruit)", he: "תפוז", t: "אוֹרֶנְג'" },
      { en: "Vegetables", he: "ירקות", t: "וֶוגְ'טֶבֶּלְס" },
      { en: "Fruit", he: "פרי / פירות", t: "פְרוּט" },
      { en: "Meat", he: "בשר", t: "מִיט" },
      { en: "Chicken", he: "עוף", t: "צִ'יקֶן" },
      { en: "Fish", he: "דג", t: "פִיש" },
      { en: "Rice", he: "אורז", t: "רַייס" },
      { en: "Salad", he: "סלט", t: "סָלָד" },
      { en: "Coffee", he: "קפה", t: "קוֹפִי" },
      { en: "Tea", he: "תה", t: "טִי" },
      { en: "Juice", he: "מיץ", t: "ג'וּס" },
      { en: "Breakfast", he: "ארוחת בוקר", t: "בְּרֶקְפֶסְט" },
      { en: "Lunch", he: "ארוחת צהריים", t: "לַאנְץ'" },
      { en: "Dinner", he: "ארוחת ערב", t: "דִינֶר" },
      { en: "Hungry", he: "רעב", t: "הַאנְגְרִי" },
      { en: "Thirsty", he: "צמא", t: "תֶ'רְסְטִי" }
    ]
  },

  house: {
    title: "בית וחפצים",
    icon: "🏠",
    words: [
      { en: "House", he: "בית", t: "הַאוּס" },
      { en: "Home", he: "בית (המקום שגרים בו)", t: "הוֹם" },
      { en: "Room", he: "חדר", t: "רוּם" },
      { en: "Kitchen", he: "מטבח", t: "קִיצֶ'ן" },
      { en: "Bathroom", he: "חדר אמבטיה / שירותים", t: "בָּאת'רוּם" },
      { en: "Bedroom", he: "חדר שינה", t: "בֶּדְרוּם" },
      { en: "Door", he: "דלת", t: "דוֹר" },
      { en: "Window", he: "חלון", t: "ווִינְדוֹ" },
      { en: "Table", he: "שולחן", t: "טֵייבֶּל" },
      { en: "Chair", he: "כיסא", t: "צֶ'ר" },
      { en: "Bed", he: "מיטה", t: "בֶּד" },
      { en: "Key", he: "מפתח", t: "קִי" },
      { en: "Phone", he: "טלפון", t: "פוֹן" },
      { en: "Computer", he: "מחשב", t: "קוֹמְפְּיוּטֶר" },
      { en: "Book", he: "ספר", t: "בּוּק" },
      { en: "Bag", he: "תיק", t: "בֶּג" },
      { en: "Money", he: "כסף", t: "מַאנִי" },
      { en: "Clock", he: "שעון", t: "קְלוֹק" },
      { en: "Light", he: "אור", t: "לַייט" },
      { en: "Car", he: "מכונית", t: "קַאר" }
    ]
  },

  body: {
    title: "גוף האדם",
    icon: "🧍",
    words: [
      { en: "Head", he: "ראש", t: "הֶד" },
      { en: "Face", he: "פנים", t: "פֵייס" },
      { en: "Eye", he: "עין", t: "אַיי" },
      { en: "Ear", he: "אוזן", t: "אִיר" },
      { en: "Nose", he: "אף", t: "נוֹז" },
      { en: "Mouth", he: "פה", t: "מַאוּת'" },
      { en: "Tooth", he: "שן", t: "טוּת'" },
      { en: "Hair", he: "שיער", t: "הֶר" },
      { en: "Hand", he: "יד (כף יד)", t: "הֶנְד" },
      { en: "Arm", he: "זרוע", t: "אַרְם" },
      { en: "Leg", he: "רגל", t: "לֶג" },
      { en: "Foot", he: "כף רגל", t: "פוּט" },
      { en: "Finger", he: "אצבע", t: "פִינְגֶר" },
      { en: "Back", he: "גב", t: "בֶּק" },
      { en: "Heart", he: "לב", t: "הַארְט" },
      { en: "Stomach", he: "בטן", t: "סְטַאמָק" }
    ]
  },

  clothes: {
    title: "בגדים",
    icon: "👕",
    words: [
      { en: "Clothes", he: "בגדים", t: "קְלוֹת'ז" },
      { en: "Shirt", he: "חולצה", t: "שֶׁרְט" },
      { en: "T-shirt", he: "חולצת טי", t: "טִי-שֶׁרְט" },
      { en: "Pants", he: "מכנסיים", t: "פֶּנְטְס" },
      { en: "Dress", he: "שמלה", t: "דְרֶס" },
      { en: "Skirt", he: "חצאית", t: "סְקֶרְט" },
      { en: "Shoes", he: "נעליים", t: "שׁוּז" },
      { en: "Socks", he: "גרביים", t: "סוֹקְס" },
      { en: "Hat", he: "כובע", t: "הֶט" },
      { en: "Coat", he: "מעיל", t: "קוֹט" },
      { en: "Jacket", he: "ז'קט / מעיל קצר", t: "גֶ'קֶט" },
      { en: "Sweater", he: "סוודר", t: "סְוֶוטֶר" },
      { en: "Glasses", he: "משקפיים", t: "גְלַאסֶס" }
    ]
  },

  places: {
    title: "מקומות בעיר",
    icon: "🏙️",
    words: [
      { en: "City", he: "עיר", t: "סִיטִי" },
      { en: "Street", he: "רחוב", t: "סְטְרִיט" },
      { en: "School", he: "בית ספר", t: "סְקוּל" },
      { en: "Work", he: "עבודה", t: "ווֹרְק" },
      { en: "Shop / Store", he: "חנות", t: "שׁוֹפּ / סְטוֹר" },
      { en: "Supermarket", he: "סופרמרקט", t: "סוּפֶּרְמַרְקֶט" },
      { en: "Restaurant", he: "מסעדה", t: "רֶסְטוֹרַנְט" },
      { en: "Hospital", he: "בית חולים", t: "הוֹסְפִּיטָל" },
      { en: "Bank", he: "בנק", t: "בֶּנְק" },
      { en: "Park", he: "פארק / גן", t: "פַּארְק" },
      { en: "Beach", he: "חוף ים", t: "בִּיץ'" },
      { en: "Bus station", he: "תחנת אוטובוס", t: "בַּאס סְטֵיישֶׁן" },
      { en: "Airport", he: "שדה תעופה", t: "אֶרְפּוֹרְט" },
      { en: "Post office", he: "דואר", t: "פּוֹסְט אוֹפִיס" },
      { en: "Pharmacy", he: "בית מרקחת", t: "פַרְמָסִי" }
    ]
  },

  verbs: {
    title: "פעלים חשובים",
    icon: "🏃",
    words: [
      { en: "To be", he: "להיות", t: "טוּ בִּי" },
      { en: "To have", he: "שיהיה ל... (להחזיק)", t: "טוּ הֶב" },
      { en: "To do", he: "לעשות", t: "טוּ דוּ" },
      { en: "To go", he: "ללכת", t: "טוּ גוֹ" },
      { en: "To come", he: "לבוא", t: "טוּ קַאם" },
      { en: "To eat", he: "לאכול", t: "טוּ אִיט" },
      { en: "To drink", he: "לשתות", t: "טוּ דְרִינְק" },
      { en: "To sleep", he: "לישון", t: "טוּ סְלִיפּ" },
      { en: "To speak", he: "לדבר", t: "טוּ סְפִּיק" },
      { en: "To say", he: "להגיד", t: "טוּ סֵיי" },
      { en: "To see", he: "לראות", t: "טוּ סִי" },
      { en: "To hear", he: "לשמוע", t: "טוּ הִיר" },
      { en: "To read", he: "לקרוא", t: "טוּ רִיד" },
      { en: "To write", he: "לכתוב", t: "טוּ רַייט" },
      { en: "To learn", he: "ללמוד", t: "טוּ לֶרְן" },
      { en: "To teach", he: "ללמד", t: "טוּ טִיץ'" },
      { en: "To work", he: "לעבוד", t: "טוּ ווֹרְק" },
      { en: "To play", he: "לשחק", t: "טוּ פְּלֵיי" },
      { en: "To walk", he: "ללכת ברגל", t: "טוּ ווֹק" },
      { en: "To run", he: "לרוץ", t: "טוּ רַאן" },
      { en: "To buy", he: "לקנות", t: "טוּ בַּיי" },
      { en: "To give", he: "לתת", t: "טוּ גִיב" },
      { en: "To take", he: "לקחת", t: "טוּ טֵייק" },
      { en: "To want", he: "לרצות", t: "טוּ ווֹנְט" },
      { en: "To like", he: "לחבב / לאהוב", t: "טוּ לַייק" },
      { en: "To love", he: "לאהוב", t: "טוּ לַאב" },
      { en: "To know", he: "לדעת", t: "טוּ נוֹ" },
      { en: "To think", he: "לחשוב", t: "טוּ תִ'ינְק" },
      { en: "To live", he: "לגור / לחיות", t: "טוּ לִיב" },
      { en: "To open", he: "לפתוח", t: "טוּ אוֹפֶּן" },
      { en: "To close", he: "לסגור", t: "טוּ קְלוֹז" },
      { en: "To help", he: "לעזור", t: "טוּ הֶלְפּ" },
      { en: "To ask", he: "לשאול", t: "טוּ אַסְק" },
      { en: "To answer", he: "לענות", t: "טוּ אַנְסֶר" },
      { en: "To wait", he: "לחכות", t: "טוּ ווֵייט" }
    ]
  },

  adjectives: {
    title: "שמות תואר",
    icon: "✨",
    words: [
      { en: "Big", he: "גדול", t: "בִּיג" },
      { en: "Small", he: "קטן", t: "סְמוֹל" },
      { en: "Good", he: "טוב", t: "גוּד" },
      { en: "Bad", he: "רע", t: "בֶּד" },
      { en: "New", he: "חדש", t: "נְיוּ" },
      { en: "Old", he: "ישן / זקן", t: "אוֹלְד" },
      { en: "Young", he: "צעיר", t: "יַאנְג" },
      { en: "Hot", he: "חם", t: "הוֹט" },
      { en: "Cold", he: "קר", t: "קוֹלְד" },
      { en: "Happy", he: "שמח", t: "הֶפִּי" },
      { en: "Sad", he: "עצוב", t: "סֶד" },
      { en: "Beautiful", he: "יפה", t: "בְּיוּטִיפוּל" },
      { en: "Fast", he: "מהיר", t: "פַאסְט" },
      { en: "Slow", he: "איטי", t: "סְלוֹ" },
      { en: "Easy", he: "קל", t: "אִיזִי" },
      { en: "Hard / Difficult", he: "קשה", t: "הַארְד / דִיפִיקוּלְט" },
      { en: "Expensive", he: "יקר", t: "אֶקְסְפֶּנְסִיב" },
      { en: "Cheap", he: "זול", t: "צִ'יפּ" },
      { en: "Tall", he: "גבוה", t: "טוֹל" },
      { en: "Short", he: "נמוך / קצר", t: "שׁוֹרְט" },
      { en: "Long", he: "ארוך", t: "לוֹנְג" },
      { en: "Tired", he: "עייף", t: "טַאיֶרְד" },
      { en: "Full", he: "מלא / שבע", t: "פוּל" },
      { en: "Empty", he: "ריק", t: "אֶמְפְּטִי" }
    ]
  }
};

/* ===== האלפבית האנגלי ===== */
const ALPHABET = [
  { letter: "A a", name: "אֵיי", sound: "כמו א' ב'אבא' או כמו אֵיי", example: "Apple", exampleHe: "תפוח" },
  { letter: "B b", name: "בִּי", sound: "כמו בּ' (ב' דגושה)", example: "Book", exampleHe: "ספר" },
  { letter: "C c", name: "סִי", sound: "כמו ק' או ס'", example: "Cat", exampleHe: "חתול" },
  { letter: "D d", name: "דִי", sound: "כמו ד'", example: "Dog", exampleHe: "כלב" },
  { letter: "E e", name: "אִי", sound: "כמו אֶ' או אִי", example: "Egg", exampleHe: "ביצה" },
  { letter: "F f", name: "אֶף", sound: "כמו פ' רפה", example: "Fish", exampleHe: "דג" },
  { letter: "G g", name: "גִ'י", sound: "כמו ג' או ג'", example: "Good", exampleHe: "טוב" },
  { letter: "H h", name: "אֵייץ'", sound: "כמו ה' נשופה", example: "House", exampleHe: "בית" },
  { letter: "I i", name: "אַיי", sound: "כמו אִי או אַיי", example: "Ice", exampleHe: "קרח" },
  { letter: "J j", name: "גֵ'יי", sound: "כמו ג'", example: "Juice", exampleHe: "מיץ" },
  { letter: "K k", name: "קֵיי", sound: "כמו ק'", example: "Key", exampleHe: "מפתח" },
  { letter: "L l", name: "אֶל", sound: "כמו ל'", example: "Love", exampleHe: "אהבה" },
  { letter: "M m", name: "אֶם", sound: "כמו מ'", example: "Mother", exampleHe: "אמא" },
  { letter: "N n", name: "אֶן", sound: "כמו נ'", example: "Name", exampleHe: "שם" },
  { letter: "O o", name: "אוֹ", sound: "כמו אוֹ", example: "Orange", exampleHe: "תפוז" },
  { letter: "P p", name: "פִּי", sound: "כמו פּ' דגושה", example: "Pen", exampleHe: "עט" },
  { letter: "Q q", name: "קְיוּ", sound: "כמו קְו (תמיד עם u)", example: "Question", exampleHe: "שאלה" },
  { letter: "R r", name: "אַר", sound: "ר' אנגלית (הלשון לא נוגעת)", example: "Red", exampleHe: "אדום" },
  { letter: "S s", name: "אֶס", sound: "כמו ס'", example: "Sun", exampleHe: "שמש" },
  { letter: "T t", name: "טִי", sound: "כמו ט'", example: "Table", exampleHe: "שולחן" },
  { letter: "U u", name: "יוּ", sound: "כמו אַ' או יוּ", example: "Umbrella", exampleHe: "מטרייה" },
  { letter: "V v", name: "וִי", sound: "כמו ב' רפה (V)", example: "Very", exampleHe: "מאוד" },
  { letter: "W w", name: "דַאבֶּל-יוּ", sound: "כמו ו' (שפתיים עגולות)", example: "Water", exampleHe: "מים" },
  { letter: "X x", name: "אֶקְס", sound: "כמו קְס", example: "Box", exampleHe: "קופסה" },
  { letter: "Y y", name: "ווַיי", sound: "כמו י'", example: "Yes", exampleHe: "כן" },
  { letter: "Z z", name: "זִי", sound: "כמו ז'", example: "Zoo", exampleHe: "גן חיות" }
];

/* ===== שאלות דקדוק לחידון ===== */
/* q = השאלה, choices = אפשרויות, correct = אינדקס התשובה הנכונה, explain = הסבר קצר */
const GRAMMAR_QUESTIONS = [
  {
    q: "השלימו: I ___ a student.",
    choices: ["am", "is", "are", "be"],
    correct: 0,
    explain: "עם I תמיד משתמשים ב-am: I am a student = אני תלמיד."
  },
  {
    q: "השלימו: She ___ happy.",
    choices: ["am", "is", "are", "do"],
    correct: 1,
    explain: "עם he/she/it משתמשים ב-is: She is happy = היא שמחה."
  },
  {
    q: "השלימו: They ___ from Israel.",
    choices: ["is", "am", "are", "does"],
    correct: 2,
    explain: "עם we/you/they משתמשים ב-are: They are from Israel = הם מישראל."
  },
  {
    q: "איזה משפט נכון בהווה פשוט (Present Simple)?",
    choices: ["He play football.", "He plays football.", "He playing football.", "He is play football."],
    correct: 1,
    explain: "בהווה פשוט, עם he/she/it מוסיפים s לפועל: He plays."
  },
  {
    q: "השלימו שלילה בהווה פשוט: I ___ like coffee.",
    choices: ["doesn't", "don't", "am not", "no"],
    correct: 1,
    explain: "שלילה עם I/you/we/they היא don't: I don't like coffee = אני לא אוהב קפה."
  },
  {
    q: "השלימו שלילה: She ___ eat meat.",
    choices: ["don't", "doesn't", "isn't", "not"],
    correct: 1,
    explain: "שלילה עם he/she/it היא doesn't (והפועל נשאר בלי s): She doesn't eat meat."
  },
  {
    q: "איך שואלים נכון בהווה פשוט?",
    choices: ["You like pizza?", "Do you like pizza?", "Does you like pizza?", "Are you like pizza?"],
    correct: 1,
    explain: "שאלה בהווה פשוט מתחילה ב-Do (או Does עבור he/she/it): Do you like pizza?"
  },
  {
    q: "השלימו שאלה: ___ he work here?",
    choices: ["Do", "Is", "Does", "Are"],
    correct: 2,
    explain: "עם he/she/it שואלים עם Does: Does he work here? = האם הוא עובד כאן?"
  },
  {
    q: "איזה משפט הוא בהווה ממושך (Present Progressive)?",
    choices: ["I eat now.", "I am eating now.", "I eats now.", "I do eating now."],
    correct: 1,
    explain: "הווה ממושך = am/is/are + פועל עם ing: I am eating = אני אוכל (ממש עכשיו)."
  },
  {
    q: "השלימו: Look! It ___ raining.",
    choices: ["is", "are", "am", "does"],
    correct: 0,
    explain: "עם it משתמשים ב-is: It is raining = יורד גשם (עכשיו)."
  },
  {
    q: "השלימו: We ___ learning English.",
    choices: ["is", "am", "are", "do"],
    correct: 2,
    explain: "עם we משתמשים ב-are: We are learning English = אנחנו לומדים אנגלית."
  },
  {
    q: "מתי משתמשים בהווה פשוט (Present Simple)?",
    choices: ["לפעולה שקורית ממש עכשיו", "להרגלים ודברים שקורים באופן קבוע", "לפעולה שקרתה אתמול", "לתוכניות לעתיד בלבד"],
    correct: 1,
    explain: "הווה פשוט מתאר הרגלים ועובדות: I drink coffee every day = אני שותה קפה כל יום."
  },
  {
    q: "מתי משתמשים בהווה ממושך (Present Progressive)?",
    choices: ["לפעולה שקורית ממש עכשיו", "להרגלים קבועים", "לעובדות כלליות", "לפעולה שהסתיימה"],
    correct: 0,
    explain: "הווה ממושך מתאר פעולה שקורית עכשיו: I am drinking coffee now = אני שותה קפה עכשיו."
  },
  {
    q: "השלימו: ___ apple (תפוח אחד)",
    choices: ["a", "an", "the", "two"],
    correct: 1,
    explain: "לפני מילה שמתחילה בצליל של אות ניקוד (a,e,i,o,u) אומרים an: an apple."
  },
  {
    q: "השלימו: ___ book (ספר אחד, לא מסוים)",
    choices: ["an", "a", "the", "is"],
    correct: 1,
    explain: "לפני מילה שמתחילה בעיצור אומרים a: a book = ספר (כלשהו)."
  },
  {
    q: "מה הצורה בעבר (Past Simple) של הפועל walk?",
    choices: ["walking", "walks", "walked", "walk"],
    correct: 2,
    explain: "פועל רגיל בעבר מקבל ed בסוף: walk → walked."
  },
  {
    q: "מה הצורה בעבר של הפועל go? (יוצא דופן)",
    choices: ["goed", "went", "gone", "going"],
    correct: 1,
    explain: "go הוא פועל יוצא דופן: go → went. I went home = הלכתי הביתה."
  },
  {
    q: "השלימו שלילה בעבר: I ___ see the movie.",
    choices: ["don't", "doesn't", "didn't", "am not"],
    correct: 2,
    explain: "שלילה בעבר פשוט: didn't + פועל בסיסי. I didn't see = לא ראיתי."
  },
  {
    q: "השלימו משפט עתיד: Tomorrow I ___ visit my family.",
    choices: ["will", "am", "do", "did"],
    correct: 0,
    explain: "עתיד עם will: I will visit = אני אבקר. מחר = tomorrow."
  },
  {
    q: "השלימו: There ___ a book on the table.",
    choices: ["are", "is", "am", "have"],
    correct: 1,
    explain: "There is ליחיד: There is a book = יש ספר. There are לרבים."
  },
  {
    q: "השלימו: There ___ two chairs in the room.",
    choices: ["is", "are", "am", "be"],
    correct: 1,
    explain: "There are לרבים: There are two chairs = יש שני כיסאות."
  },
  {
    q: "מה הריבוי של child (ילד)?",
    choices: ["childs", "childes", "children", "child"],
    correct: 2,
    explain: "child הוא יוצא דופן: child → children (ילדים)."
  },
  {
    q: "השלימו: The keys are ___ the bag.",
    choices: ["on", "in", "at", "to"],
    correct: 1,
    explain: "in = בתוך: The keys are in the bag = המפתחות בתוך התיק."
  },
  {
    q: "השלימו: The book is ___ the table.",
    choices: ["in", "at", "on", "from"],
    correct: 2,
    explain: "on = על: The book is on the table = הספר על השולחן."
  },
  {
    q: "איזה משפט נכון?",
    choices: ["She are my sister.", "She is my sister.", "She am my sister.", "She be my sister."],
    correct: 1,
    explain: "she + is: She is my sister = היא אחותי."
  },
  {
    q: "השלימו: He ___ TV every evening. (הרגל קבוע)",
    choices: ["watch", "watches", "is watching", "watching"],
    correct: 1,
    explain: "הרגל קבוע = הווה פשוט, ועם he מוסיפים es: He watches TV every evening."
  },
  {
    q: "השלימו: Be quiet! The baby ___ now.",
    choices: ["sleeps", "sleep", "is sleeping", "slept"],
    correct: 2,
    explain: "now = עכשיו → הווה ממושך: The baby is sleeping = התינוק ישן (כרגע)."
  },
  {
    q: "מה פירוש המשפט: I am going to buy a car?",
    choices: ["קניתי מכונית", "אני מתכוון לקנות מכונית", "אני קונה מכונית עכשיו", "אני לא קונה מכונית"],
    correct: 1,
    explain: "going to + פועל = תוכנית לעתיד: אני עומד/מתכוון לקנות מכונית."
  },
  {
    q: "השלימו: ___ your name? (מה שמך?)",
    choices: ["What is", "Who is", "Where is", "How is"],
    correct: 0,
    explain: "What is your name? = מה שמך? What = מה."
  },
  {
    q: "השלימו: ___ do you live? (איפה אתה גר?)",
    choices: ["What", "When", "Where", "Who"],
    correct: 2,
    explain: "Where = איפה: Where do you live? = איפה אתה גר?"
  }
];

/* ===== משפטים לתרגול כרטיסיות (בנוסף לאוצר המילים) ===== */
const FLASHCARD_DECKS = {
  basic: { title: "מילים בסיסיות", categories: ["greetings", "questions", "pronouns"] },
  daily: { title: "חיי היומיום", categories: ["food", "house", "time", "places"] },
  people: { title: "אנשים וגוף", categories: ["family", "body", "clothes"] },
  actions: { title: "פעלים ותארים", categories: ["verbs", "adjectives"] },
  all: { title: "הכול מעורבב", categories: Object.keys(VOCAB) }
};
