// בולים מהזמן: שפות. עברית היא שפת המקור; כאן התרגום לאנגלית.
// השפה נשמרת במכשיר (localStorage "lang"). בלי בחירה: לפי שפת המכשיר.
(function () {
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var LANG = saved === "he" || saved === "en" ? saved : /^he|^iw/i.test(navigator.language || "") ? "he" : "en";

  var EN = {
    // ----- מסכים וכפתורים
    "בולים מהזמן": "Stamps in Time",
    "מכונת הזמן של החיים שלך": "The time machine of your life",
    "כניסה": "Enter",
    "גלובוס": "Globe",
    "מפה": "Map",
    "מסע בזמן": "Time journey",
    "הזיכרון הראשון שלך": "Your first memory",
    "צלם או העלה תמונה או סרטון. הם יודפסו כבול וינחתו על כדור הארץ בדיוק איפה שצולמו.":
      "Take or upload a photo or video. It becomes a stamp and lands on Earth exactly where it was taken.",
    "צלם עכשיו": "Take a photo",
    "העלה מהגלריה": "Upload from gallery",
    "עצור את המסע": "Stop the journey",
    "הזז את המפה עד שהסיכה בדיוק במקום": "Move the map until the pin is exactly in place",
    "ביטול": "Cancel",
    "כאן בדיוק": "Right here",
    "העולם": "World",
    "האלבום": "Album",
    "סיפור החיים שלי": "My life story",
    "במפה": "On the map",
    "הבול": "The stamp",
    "עריכה": "Edit",
    "שמירה": "Save",
    "מחיקה": "Delete",
    "תמונה": "Photo",
    "רילס": "Reel",
    "הקש על הבול כדי להפוך אותו": "Tap the stamp to flip it",
    "הקדשה": "Message",
    "שמור בול": "Save stamp",
    "עריכת זיכרון": "Edit memory",
    "הקדשה על גב הבול": "Message on the back",
    "שם המקום": "Place name",
    "תאריך ושעה": "Date and time",
    "מיקום מדויק": "Exact location",
    "שנה מיקום": "Change location",
    "חותמת דואר על הבול": "Postmark on the stamp",
    "מחפש מיקום…": "Finding location…",
    "10 שנ׳": "10 sec",
    "15 שנ׳": "15 sec",
    "20 שנ׳": "20 sec",
    "מצלמים, וה-GPS המדויק נשמר ברגע הצילום": "Shoot, and the exact GPS is saved the moment you take it",
    "סרטון קצר של 10, 15 או 20 שניות, עם GPS": "A short 10, 15 or 20 second video, with GPS",
    "מהגלריה": "From gallery",
    "תמונות ורילסים, המיקום והתאריך נקראים מהקובץ": "Photos and reels. Location and date are read from the file",
    "באייפון: כשבוחרים תמונות, לחץ למעלה על \"אפשרויות\" והפעל \"מיקום\", אחרת התמונה נשלחת בלי המיקום.":
      "On iPhone: when picking photos, tap \"Options\" at the top and turn on \"Location\", otherwise the photo arrives without it.",
    "כל כדור הארץ": "Whole Earth",
    "סגור ציר זמן": "Close timeline",
    "זיכרון חדש": "New memory",
    "אלבום": "Album",
    "סגור": "Close",
    "זיכרון": "Memory",
    "גב הבול": "Back of the stamp",
    "שמור וסגור": "Save and close",
    "דרישת שלום מ…": "Greetings from…",
    "מצלמה": "Camera",
    "צלם": "Shoot",
    "החלף מצלמה": "Switch camera",

    // ----- גיבוי
    "גיבוי הזיכרונות": "Back up your memories",
    "הזיכרונות שמורים רק במכשיר הזה.": "Your memories are stored only on this device.",
    "שמור גיבוי": "Save backup",
    "שחזר מגיבוי": "Restore from backup",
    "גיבוי אחרון: ": "Last backup: ",
    "עוד לא נשמר גיבוי": "No backup saved yet",
    "הזיכרונות שמורים רק בטלפון הזה. מחיקת האפליקציה מוחקת אותם, לכן כדאי לשמור גיבוי":
      "Your memories are stored only on this phone. Uninstalling the app deletes them, so save a backup",
    "הדפדפן התחייב לא למחוק אותם": "The browser has promised not to delete them",
    "כדי שלא יימחקו: הוסף את האפליקציה למסך הבית ושמור גיבוי מדי פעם":
      "To keep them safe: add the app to your home screen and save a backup now and then",
    "הדפדפן עלול למחוק אותם כשחסר מקום, לכן כדאי לשמור גיבוי":
      "The browser may delete them when space runs low, so save a backup",
    "אין עדיין זיכרונות לגבות": "No memories to back up yet",
    "מכין גיבוי…": "Preparing backup…",
    "לא הצלחתי ליצור גיבוי": "Couldn't create the backup",
    "משחזר…": "Restoring…",
    "שוחזרו ": "Restored ",
    " זיכרונות": " memories",
    " כבר היו כאן": " were already here",
    "כל הזיכרונות שבגיבוי כבר נמצאים כאן": "All memories in this backup are already here",
    "אין מספיק מקום במכשיר לשחזור": "Not enough space on the device to restore",
    "הקובץ הזה לא נראה כמו גיבוי של בולים מהזמן": "This file doesn't look like a Stamps in Time backup",
    "שמירת ": "Save ",

    // ----- גיבוי שבועי אוטומטי
    "גיבוי שבועי אוטומטי": "Automatic weekly backup",
    "פעיל": "On",
    "כבוי": "Off",
    "פעם בשבוע נשמר עותק של כל הזיכרונות בתיקייה שתבחר בטלפון. התיקייה נשארת גם אם האפליקציה נמחקת.":
      "Once a week a copy of all your memories is saved to a folder you choose on your phone. The folder stays even if the app is deleted.",
    "בחר תיקייה": "Choose folder",
    "שנה תיקייה": "Change folder",
    "גבה עכשיו": "Back up now",
    "כבה גיבוי אוטומטי": "Turn off automatic backup",
    "פעם בשבוע האפליקציה תשמור עותק של כל הזיכרונות בתיקייה שתבחר בטלפון, ותשאיר רק את 4 העותקים האחרונים. כך הזיכרונות לא יאבדו גם אם האפליקציה תימחק.":
      "Once a week the app will save a copy of all your memories to a folder you choose on your phone, keeping only the 4 latest copies. That way your memories aren't lost even if the app is deleted.",
    "צור תיקייה חדשה, למשל": "Create a new folder, for example",
    "בתוך Documents": "inside Documents",
    "שימוש בתיקייה הזו": "Use this folder",
    "ואשר": "and confirm",
    "לא עכשיו": "Not now",
    "עותק שבועי נשמר בתיקייה ": "A weekly copy is saved in the folder ",
    "שומר גיבוי בתיקייה…": "Saving backup to the folder…",
    "הגיבוי נשמר בתיקייה ": "Backup saved in the folder ",
    "הגיבוי השבועי נשמר בתיקייה ": "Weekly backup saved in the folder ",
    "אין יותר גישה לתיקיית הגיבוי. בחר אותה שוב": "The app lost access to the backup folder. Choose it again",
    "אין מספיק מקום בטלפון לגיבוי": "Not enough space on the phone for the backup",
    "לא הצלחתי לשמור את הגיבוי בתיקייה": "Couldn't save the backup to the folder",
    "הגיבוי השבועי פעיל. התיקייה: ": "Weekly backup is on. Folder: ",
    "לא הצלחתי לקבל גישה לתיקייה": "Couldn't get access to the folder",
    "התיקייה: ": "Folder: ",
    "גיבוי שבועי אחרון: ": "Last weekly backup: ",
    "נשמרים 4 העותקים האחרונים.": "The 4 latest copies are kept.",
    "לכבות את הגיבוי השבועי? הגיבויים שכבר נשמרו נשארים בתיקייה.":
      "Turn off the weekly backup? Backups already saved stay in the folder.",

    // ----- מיקום מהגלריה
    "התמונות הגיעו בלי מיקום": "The photos arrived without a location",
    "באייפון הגלריה מסירה את המיקום מהתמונות, אלא אם מבקשים אחרת. כדי שהבולים ינחתו לבד במקום הנכון:":
      "On iPhone the gallery removes the location from photos unless you ask otherwise. To let the stamps land in the right place by themselves:",
    "לחץ על": "Tap",
    "בחר שוב עם מיקום": "Pick again with location",
    "למעלה במסך הבחירה, לחץ על": "At the top of the picker, tap",
    "אפשרויות": "Options",
    "הפעל את": "Turn on",
    "מיקום": "Location",
    ", ואז בחר את התמונות": ", then pick the photos",
    "אסמן בעצמי על המפה": "I'll place them on the map",
    "ייתכן שהמצלמה לא שמרה מיקום בתמונות, או שהגלריה הסירה אותו. אפשר לסמן אותן על המפה, ובפעם הבאה כדאי לצלם ישר מהאפליקציה.":
      "The camera may not have saved a location, or the gallery removed it. You can place them on the map, and next time shoot straight from the app.",
    "הזז את המפה למקום שבו צולם": "Move the map to where it was taken",
    "נסמן אותם אחד אחד": "We'll place them one by one",

    // ----- הודעות
    "דואר הזיכרונות": "Memory Post",
    "דואר הזיכרונות · MEMORY POST": "MEMORY POST",
    "דרישת שלום מ": "Greetings from ",
    "המקום הזה": "this place",
    "בול": "Stamp",
    " זיכרונות · ": " memories · ",
    " ארץ": " country",
    " ארצות": " countries",
    " · מאז ": " · since ",
    "עוד אין זיכרונות": "No memories yet",
    "בלי מיקום": "No location",
    "<span class=\"tag\">דוגמה</span>": "<span class=\"tag\">Sample</span>",
    "לזיכרון הזה אין מיקום. הזז את המפה עד שהסיכה בדיוק במקום שבו צולם":
      "This memory has no location. Move the map until the pin is exactly where it was taken",
    "אין GPS": "No GPS",
    "מיקום ±": "Location ±",
    " מ׳": " m",
    "אין גישה למיקום": "No access to location",
    "אין מיקום": "No location",
    "הזיכרון לא נשמר: אין מספיק מקום במכשיר": "The memory wasn't saved: not enough space on the device",
    "הזיכרון לא נשמר במכשיר": "The memory wasn't saved on the device",
    "בטוח?": "Sure?",
    "הזיכרון נמחק": "Memory deleted",
    "המיקום נשמר: ": "Location saved: ",
    "מדפיס ": "Printing ",
    " בולים…": " stamps…",
    "מדפיס את הבול…": "Printing the stamp…",
    "לא הצלחתי לפתוח את ": "Couldn't open ",
    "לזיכרון הזה אין מיקום. סמן אותו על המפה": "This memory has no location. Place it on the map",
    " זיכרונות בלי מיקום. נסמן אותם אחד אחד": " memories without a location. We'll place them one by one",
    " בולים חדשים": " new stamps",
    "בול חדש נחת": "A new stamp has landed",
    "אין גישה למצלמה מכאן. פותח את המצלמה של הטלפון": "No camera access here. Opening the phone camera",
    "נשמר. לא היה GPS, סמן את המקום על המפה": "Saved. There was no GPS, place it on the map",
    "נשמר: ": "Saved: ",
    "הקלטת וידאו לא נתמכת כאן": "Video recording isn't supported here",
    "נשמר": "Saved",
    "השמירה בוטלה": "Saving cancelled",
    "לא הצלחתי לשמור כאן": "Couldn't save here",

    // ----- זיכרונות לדוגמה
    "הקולוסיאום, רומא": "The Colosseum, Rome",
    "איטליה": "Italy",
    "דרישת שלום מרומא! השקיעה על הקולוסיאום הייתה בדיוק כמו בסרטים":
      "Greetings from Rome! The sunset over the Colosseum was just like in the movies",
    "האוצר, פטרה": "The Treasury, Petra",
    "ירדן": "Jordan",
    "העיר הוורודה. הלכנו בסיק שעה, ואז זה נפתח מולנו":
      "The rose city. We walked through the Siq for an hour, and then it opened up in front of us",

    // ----- הגדרות
    "הגדרות": "Settings",
    "שפה": "Language",
    "מפת לוויין חדה": "Sharp satellite map",
    "לא חובה": "Optional",
    "בלי מפתח: לוויין Sentinel-2 מרחוק, ומפת רחובות חדה מקרוב. עם מפתח חינמי של ArcGIS: תמונות לוויין חדות עד רמת הבית.":
      "Without a key: Sentinel-2 satellite from afar and a sharp street map up close. With a free ArcGIS key: satellite photos sharp down to house level.",
    "מפתח ArcGIS": "ArcGIS key",
    "שמור מפתח": "Save key",
    "הסר מפתח": "Remove key",
    "איך מקבלים מפתח חינמי": "How to get a free key",
    "המפתח נשמר רק במכשיר הזה.": "The key is stored only on this device.",
    ". המפתח נשמר רק במכשיר הזה.": ". The key is stored only on this device.",
    "בודק את המפתח…": "Checking the key…",
    "המפתח עובד. טוען את המפה…": "The key works. Loading the map…",
    "המפתח לא עובד. בדוק שהעתקת אותו במלואו ושיש לו הרשאת Static basemap tiles":
      "The key doesn't work. Check that you copied all of it and that it has the Static basemap tiles privilege",
    "תמונות לוויין חדות פעילות": "Sharp satellite photos are on",

    // ----- קרדיטים
    "תמונות לוויין: Sentinel-2 cloudless 2016 מאת EOX IT Services GmbH (s2maps.eu), מכיל נתוני Copernicus Sentinel 2016 ו-2017 בעיבוד, ברישיון CC BY 4.0. מפת רחובות: OpenFreeMap, © OpenMapTiles, נתונים מ-OpenStreetMap. גבהים: Mapzen / AWS Terrain Tiles. תמונות כדור הארץ המובנות: Solar System Scope (CC BY 4.0). שמות מקומות: Natural Earth. תמונות לדוגמה: Chait Goli ו-Abdullah Ghatasheh ב-Pexels.":
      "Satellite imagery: Sentinel-2 cloudless 2016 by EOX IT Services GmbH (s2maps.eu), contains modified Copernicus Sentinel data 2016 & 2017, CC BY 4.0. Street map: OpenFreeMap, © OpenMapTiles, data from OpenStreetMap. Elevation: Mapzen / AWS Terrain Tiles. Built-in Earth imagery: Solar System Scope (CC BY 4.0). Place names: Natural Earth. Sample photos: Chait Goli and Abdullah Ghatasheh on Pexels.",
  };

  function TR(s) {
    if (LANG !== "en" || typeof s !== "string") return s;
    var v = EN[s];
    return v === undefined ? s : v;
  }

  // תרגום טקסט קבוע ב-HTML
  var HEB = /[֐-׿]/;
  function trText(node) {
    var raw = node.nodeValue;
    if (!raw || !HEB.test(raw)) return;
    var key = raw.replace(/\s+/g, " ").trim();
    var v = EN[key];
    if (v === undefined) return;
    var lead = raw.match(/^\s*/)[0], tail = raw.match(/\s*$/)[0];
    node.nodeValue = lead + v + tail;
  }
  function trTree(root) {
    if (LANG !== "en") return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) trText(n);
    var els = root.querySelectorAll ? root.querySelectorAll("[placeholder],[aria-label],[title],[alt]") : [];
    for (var i = 0; i < els.length; i++)
      ["placeholder", "aria-label", "title", "alt"].forEach(function (a) {
        var v = els[i].getAttribute(a);
        if (v && HEB.test(v) && EN[v.trim()] !== undefined) els[i].setAttribute(a, EN[v.trim()]);
      });
  }

  function setLang(l) {
    try { localStorage.setItem("lang", l); } catch (e) {}
    location.reload();
  }

  document.documentElement.lang = LANG === "en" ? "en" : "he";
  document.documentElement.dir = LANG === "en" ? "ltr" : "rtl";
  if (LANG === "en") document.title = EN["בולים מהזמן"];

  window.LANG = LANG;
  window.TR = TR;
  window.LOCALE = LANG === "en" ? "en-GB" : "he-IL";
  var HE = {};
  for (var k in EN) HE[EN[k]] = k;
  // טקסט מוכר (כמו הזיכרונות לדוגמה) בשפה הנוכחית, לא משנה באיזו שפה נשמר
  function local(s) {
    if (typeof s !== "string") return s;
    var he = HE[s] || s;
    return TR(he);
  }

  window.I18N = { trTree: trTree, setLang: setLang, local: local, EN: EN };
})();
