// מתאים את פרויקט האנדרואיד שנוצר על ידי Capacitor: הרשאות, אייקונים, ושמירה רק במכשיר.
// רץ אחרי `npx cap add android` ו-`npx cap sync android`.
import fs from "node:fs";
import path from "node:path";

const app = "android/app/src/main";
const manifestPath = path.join(app, "AndroidManifest.xml");
let m = fs.readFileSync(manifestPath, "utf8");

// הרשאות: מצלמה ומיקרופון לצילום ורילס, מיקום ל-GPS, מיקום מתוך תמונות בגלריה, רטט
const perms = [
  "android.permission.CAMERA",
  "android.permission.RECORD_AUDIO",
  "android.permission.MODIFY_AUDIO_SETTINGS",
  "android.permission.ACCESS_FINE_LOCATION",
  "android.permission.ACCESS_COARSE_LOCATION",
  "android.permission.ACCESS_MEDIA_LOCATION",
  "android.permission.READ_MEDIA_IMAGES",
  "android.permission.READ_MEDIA_VIDEO",
  "android.permission.VIBRATE",
];
const legacy = '<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />';
let add = perms
  .filter((p) => !m.includes(`"${p}"`))
  .map((p) => `    <uses-permission android:name="${p}" />`)
  .join("\n");
if (!m.includes("READ_EXTERNAL_STORAGE")) add += "\n    " + legacy;
add += '\n    <uses-feature android:name="android.hardware.camera" android:required="false" />';
add += '\n    <uses-feature android:name="android.hardware.location.gps" android:required="false" />';
m = m.replace("</manifest>", add + "\n</manifest>");

// הכול נשאר רק בטלפון: בלי גיבוי אוטומטי לענן של גוגל ובלי העברה אוטומטית למכשיר אחר
m = m.replace(/android:allowBackup="[^"]*"/, 'android:allowBackup="false"');
if (!m.includes("android:allowBackup")) m = m.replace("<application", '<application\n        android:allowBackup="false"');
if (!m.includes("android:dataExtractionRules"))
  m = m.replace("<application", '<application\n        android:dataExtractionRules="@xml/data_extraction_rules"\n        android:fullBackupContent="false"');
fs.writeFileSync(manifestPath, m);

const xmlDir = path.join(app, "res/xml");
fs.mkdirSync(xmlDir, { recursive: true });
fs.writeFileSync(
  path.join(xmlDir, "data_extraction_rules.xml"),
  `<?xml version="1.0" encoding="utf-8"?>
<data-extraction-rules>
    <cloud-backup>
        <exclude domain="root" />
        <exclude domain="file" />
        <exclude domain="database" />
        <exclude domain="sharedpref" />
        <exclude domain="external" />
    </cloud-backup>
    <device-transfer>
        <exclude domain="root" />
        <exclude domain="file" />
        <exclude domain="database" />
        <exclude domain="sharedpref" />
        <exclude domain="external" />
    </device-transfer>
</data-extraction-rules>
`,
);

// אייקונים
const resSrc = "android-res";
for (const d of fs.readdirSync(resSrc)) {
  const to = path.join(app, "res", d);
  fs.mkdirSync(to, { recursive: true });
  for (const f of fs.readdirSync(path.join(resSrc, d))) fs.copyFileSync(path.join(resSrc, d, f), path.join(to, f));
}
const bg = path.join(app, "res/values/ic_launcher_background.xml");
fs.writeFileSync(
  bg,
  `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#070B16</color>
</resources>
`,
);

// קוד אנדרואיד שלנו: גיבוי לתיקייה שהמשתמש בוחר (BackupFolderPlugin) ורישום שלו ב-MainActivity
const javaDir = path.join(app, "java/com/innomaster/stamps");
fs.mkdirSync(javaDir, { recursive: true });
for (const f of fs.readdirSync("native").filter((f) => f.endsWith(".java")))
  fs.copyFileSync(path.join("native", f), path.join(javaDir, f));

// גרסה לפי מספר הבנייה, כדי שכל APK חדש יתעדכן מעל הקודם בלי למחוק נתונים
const gradlePath = "android/app/build.gradle";
let g = fs.readFileSync(gradlePath, "utf8");
const build = parseInt(process.env.BUILD_NUMBER || "1", 10);
g = g.replace(/versionCode\s+\d+/, `versionCode ${build}`);
g = g.replace(/versionName\s+"[^"]*"/, `versionName "1.0.${build}"`);
fs.writeFileSync(gradlePath, g);

console.log("android patched: permissions, no cloud backup, icons, version", build);
