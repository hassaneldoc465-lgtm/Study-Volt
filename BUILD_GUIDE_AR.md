# بناء ملف APK أصلي لتطبيق Study Volt V2 (بتنبيه خلفية حقيقي)

المشروع ده مجهّز بـ **Capacitor + LocalNotifications (`AlarmManager`)** بحيث يبني **تطبيق أندرويد أصلي** يجدول منبّه حقيقي على النظام عند بدء التايمر (`allowWhileIdle: true`)، يعني **هينبّهك حتى لو قفلت الشاشة أو التطبيق اتقفل من الرام**.

---

## الطريقة 1 (الأسهل — بدون Android Studio أو أي برامج على جهازك): GitHub Actions
1. اعمل حساب مجاني على **GitHub** (لو مش عندك) واعمل Repository جديد (مثلاً `study-volt-apk`).
2. فك ضغط **`study_volt_android_capacitor.zip`** وارفع **كل الملفات** (ومعاها فولدر **`.github`** المخفي ومجلد **`www`**) للـ Repository.
3. ادخل تبويب **Actions** في الـ Repository ← هتلاقي Workflow اسمه **`Build Study Volt APK`** شغّال أوتوماتيك (لو مش شغال دوس **Run workflow**).
4. بعد دقيقتين تقريباً هتظهر علامة صح خضراء ← ادخل عليها وانزل تحت عند **Artifacts** ← اضغط **`StudyVolt-APK`** وهينزّلك ملف **`app-debug.apk`** جاهز!
5. انقله على موبايلك وثبّته، ووافق على صلاحية **الإشعارات** عند أول فتح.

---

## الطريقة 2 (على الكمبيوتر لو عندك Node.js و Android Studio)
افتح Terminal جوه الفولدر وشغّل:
```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```
وبعد ما يفتح Android Studio:
**Build ← Build Bundle(s) / APK(s) ← Build APK(s)**

---

## ملاحظة لتحديث التطبيق مستقبلاً
لو عدّلت `index.html` أو الصور، استبدل الملفات جوه فولدر **`www/`** بس، وبعدين اعمل Push على GitHub (أو `npx cap sync android`) وهيطلعلك APK محدّث فوراً.
