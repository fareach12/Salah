import { appSettings } from './store.js';
import { $ } from './dom.js';
let KS;
export const tabEls = () => KS || (KS = [...document.querySelectorAll('main>[data-tab]')]);
const TB = [
  ['left', 'haray', 'متبقي'],
  ['Home', 'Guriga', 'الرئيسية'],
  ['Calendar', 'Kalandarka', 'التقويم'],
  ['Next prayer', 'Salaadda xigta', 'الصلاة القادمة'],
  ['Current prayer · Iqama at', 'Salaadda hadda · Iqaamadu', 'الصلاة الحالية · الإقامة'],
  ['Today', 'Maanta', 'اليوم'],
  ['Tomorrow', 'Berri', 'غدًا'],
  ['today', 'maanta', 'اليوم'],
  ['tomorrow', 'berri', 'غدًا'],
  ['Fajr', 'Subax', 'الفجر'],
  ['Sunrise', 'Qorrax-soo-bax', 'الشروق'],
  ['Dhuhr', 'Duhur', 'الظهر'],
  ['Jumu’ah', 'Jimce', 'الجمعة'],
  ['Tools', 'Qalab', 'أدوات'],
  ['Reminders', 'Xusuusin', 'تذكيرات'],
  ['Age calculator', 'Xisaabiyaha da’da', 'حاسبة العمر'],
  ['Asr', 'Casar', 'العصر'],
  ['Maghrib', 'Maqrib', 'المغرب'],
  ['Isha', 'Cishe', 'العشاء'],
  [' · now (late)', ' · hadda (daahay)', ' · الآن (متأخر)'],
  [' · now', ' · hadda', ' · الآن'],
  [' AM', ' AM', ' ص'],
  [' PM', ' PM', ' م'],
  ['Voluntary prayers', 'Salaadaha Sunnada', 'صلوات النوافل'],
  ['Duha', 'Duxo', 'الضحى'],
  ['Salatul Layl', 'Salaadda Habeenka', 'قيام الليل'],
  ['Islamic midnight', 'Badhtamaha habeenka', 'منتصف الليل'],
  ['Fasting', 'Soonka', 'الصيام'],
  ['Suhoor ends (Fajr)', 'Suxuurka wuu dhamaadaa (Subax)', 'نهاية السحور (الفجر)'],
  ['Iftar (Maghrib)', 'Iftaarka (Maqrib)', 'الإفطار (المغرب)'],
  ['Suhoor ends in ', 'Suxuurku wuu dhamaanayaa: ', 'ينتهي السحور بعد '],
  ['Iftar in ', 'Iftaarka: ', 'الإفطار بعد '],
  ['Next Suhoor ends ', 'Suxuurka xiga wuu dhamaanayaa ', 'ينتهي السحور القادم '],
  ['Ramadan fast', 'Soonka Ramadaanka', 'صيام رمضان'],
  [
    'No fasting today (Eid days)',
    'Maanta ma soomi karto (maalmaha Ciidda)',
    'لا صيام اليوم (أيام العيد)',
  ],
  ['Monday sunnah', 'Isniinta sunno', 'سنة الاثنين'],
  ['Thursday sunnah', 'Khamiista sunno', 'سنة الخميس'],
  ['White days begin', 'Maalmaha Cadcad way bilaabmayaan', 'تبدأ الأيام البيض'],
  ['White day', 'Maalin Cad', 'يوم أبيض'],
  ['no special fast day', 'maalin soon gaar ah ma aha', 'لا صيام مخصوص'],
  ['Ashura', 'Caashuuraa', 'عاشوراء'],
  ['Islamic events', 'Munaasabadaha Islaamka', 'المناسبات الإسلامية'],
  ['Ramadan begins', 'Ramadaanku wuu bilaabmayaa', 'بداية رمضان'],
  ['Islamic New Year', 'Sannad cusub oo Islaami ah', 'رأس السنة الهجرية'],
  ['Day of Ashura', 'Maalinta Caashuuraa', 'يوم عاشوراء'],
  ['Eid al-Fitr', 'Ciidul Fitr', 'عيد الفطر'],
  ['Day of Arafah', 'Maalinta Carafo', 'يوم عرفة'],
  ['Eid al-Adha', 'Ciidul Adxaa', 'عيد الأضحى'],
  ['Day ', 'Maalin ', 'اليوم '],
  ['Qibla', 'Qiblada', 'القبلة'],
  [' from north', ' waqooyiga ka eeg', ' من الشمال'],
  ['Enable compass', 'Hawlgali kombaska', 'تفعيل البوصلة'],
  [
    'Turn until the Kaaba icon points straight up.',
    'Wareeji ilaa astaanta Kacbada ay toos kor u fiirto.',
    'أدر الهاتف حتى تشير أيقونة الكعبة إلى الأعلى.',
  ],
  [
    'Showing the direction from north. Enable the compass to point your phone.',
    'Waxaa la muujinayaa jihada waqooyiga laga eego. Hawlgali kombaska.',
    'يتم عرض الاتجاه من الشمال. فعّل البوصلة.',
  ],
  ['Hijri calendar', 'Kalandarka Hijriga', 'التقويم الهجري'],
  ['Monthly timetable', 'Jadwalka bishii', 'جدول الشهر'],
  ['Print', 'Daabac', 'طباعة'],
  [' min vs today', ' daq. vs maanta', ' د مقارنة باليوم'],
  ['Settings', 'Dejinta', 'الإعدادات'],
  ['Language', 'Luqadda', 'اللغة'],
  ['Theme', 'Muuqaalka', 'المظهر'],
  ['Auto', 'Toos', 'تلقائي'],
  ['Use my location', 'Isticmaal goobtayda', 'استخدم موقعي'],
  ['My location', 'Goobtayda', 'موقعي'],
  ['Locating…', 'Waa la helayaa…', 'جارٍ تحديد الموقع…'],
  ['Location permission was denied.', 'Oggolaanshaha goobta waa la diiday.', 'تم رفض إذن الموقع.'],
  ['Could not get your location.', 'Goobtaada lama helin.', 'تعذر تحديد موقعك.'],
  ['Hijri date adjustment', 'Hagaajinta taariikhda Hijriga', 'ضبط التاريخ الهجري'],
  ['−1 day', '−1 maalin', '−1 يوم'],
  ['+1 day', '+1 maalin', '+1 يوم'],
  ['None', 'Midna', 'بدون'],
  ['Light', 'Iftiin', 'فاتح'],
  ['Dark', 'Mugdi', 'داكن'],
  ['City (type to search)', 'Magaalada (qor si aad u raadiso)', 'المدينة (اكتب للبحث)'],
  ['Advanced: coordinates', 'Dheeraad: isku-duwayaasha goobta', 'متقدم: الإحداثيات'],
  ['Latitude', 'Lool', 'خط العرض'],
  ['Longitude', 'Dhig', 'خط الطول'],
  ['Calculation method', 'Habka xisaabinta', 'طريقة الحساب'],
  ['Standard', 'Caadi', 'الجمهور'],
  ['Hanafi', 'Xanafi', 'الحنفي'],
  ['Clock', 'Saacadda', 'الساعة'],
  ['12-hour', '12 saac', '12 ساعة'],
  ['24-hour', '24 saac', '24 ساعة'],
  [
    'Fine-tune minutes (to match your local mosque)',
    'Hagaajin daqiiqado (si ay ula jaan qaado masjidkaaga)',
    'ضبط الدقائق (لمطابقة مسجدك المحلي)',
  ],
  [
    'Iqama: minutes after adhan (0 = hide)',
    'Iqaamada: daqiiqooyin ka dib Aadaanka (0 = qari)',
    'الإقامة: دقائق بعد الأذان (0 = إخفاء)',
  ],
  ['Iqama ', 'Iqaamo ', 'الإقامة '],
  ['Muslim World League', 'Rabitaanka Muslimiinta Adduunka', 'رابطة العالم الإسلامي'],
  ['Umm al-Qura (Makkah)', 'Umm al-Qura (Makka)', 'أم القرى (مكة)'],
  ['ISNA (North America)', 'ISNA (Waqooyiga Ameerika)', 'ISNA (أمريكا الشمالية)'],
  ['Karachi', 'Karaachi', 'كراتشي'],
  ['Muharram', 'Muxarram', 'محرم'],
  ['Safar', 'Safar', 'صفر'],
  ['Rabiʻ II', 'Rabiicul Aakhir', 'ربيع الآخر'],
  ['Rabiʻ I', 'Rabiicul Awal', 'ربيع الأول'],
  ['Jumada II', 'Jumaadal Aakhirah', 'جمادى الآخرة'],
  ['Jumada I', 'Jumaadal Awal', 'جمادى الأولى'],
  ['Rajab', 'Rajab', 'رجب'],
  ['Shaʻban', 'Shacbaan', 'شعبان'],
  ['Ramadan', 'Ramadaan', 'رمضان'],
  ['Shawwal', 'Shawaal', 'شوال'],
  ['Dhu al-Qiʻdah', 'Dhul Qacdo', 'ذو القعدة'],
  ['Dhu al-Hijjah', 'Dhul Xijjo', 'ذو الحجة'],
  ['AH', 'AH', 'هـ'],
  [
    'Plays the adhan at prayer time while the app is open or was used recently. With the app fully closed you need the native app.',
    'Aadaanku wuu shidmayaa wakhtiga salaadda marka app-ku furan yahay ama dhawaan la isticmaalay. Marka app-ku si buuxda u xiran yahay waxaad u baahan tahay app-ka asalka ah.',
    'يُشغَّل الأذان عند وقت الصلاة أثناء فتح التطبيق أو استخدامه مؤخرًا. مع إغلاق التطبيق تمامًا تحتاج إلى التطبيق الأصلي.',
  ],
  ['Play at prayer time', 'Shid wakhtiga salaadda', 'شغّل عند وقت الصلاة'],
  ['Choose adhan sound', 'Dooro codka Aadaanka', 'اختر صوت الأذان'],
  ['Use default sound', 'Isticmaal codka caadiga ah', 'استخدم الصوت الافتراضي'],
  ['Custom sound: ', 'Cod gaar ah: ', 'صوت مخصص: '],
  ['Playing…', 'Waa la shidayaa…', 'جارٍ التشغيل…'],
  [
    'No adhan sound yet. Tap “Choose adhan sound”.',
    'Weli codka Aadaanka ma jiro. Taabo “Dooro codka Aadaanka”.',
    'لا يوجد صوت للأذان بعد. اضغط «اختر صوت الأذان».',
  ],
  [
    'Sound blocked by the browser. Tap Test once to allow it.',
    'Browser-ku wuu xanibay codka. Taabo Tijaabi hal mar si aad u oggolaato.',
    'منع المتصفح الصوت. اضغط «تجربة» مرة واحدة للسماح.',
  ],
  ['That is not an audio file.', 'Kani ma aha fayl cod.', 'هذا ليس ملفًا صوتيًا.'],
  [
    'Could not save the sound on this device.',
    'Codka laguma kaydin karin qalabkan.',
    'تعذر حفظ الصوت على هذا الجهاز.',
  ],
  ['Time for ', 'Waa wakhtiga ', 'حان وقت '],
  ['New version available', 'Nooc cusub ayaa diyaar ah', 'يتوفر إصدار جديد'],
  ['Tap to refresh', 'Taabo si aad u cusboonaysiiso', 'اضغط للتحديث'],
  ['Tap to stop', 'Taabo si aad u joojiso', 'اضغط للإيقاف'],
  ['Tap to play', 'Taabo si aad u shido', 'اضغط للتشغيل'],
  ['Ayahs read today', 'Aayadaha la akhriyay maanta', 'الآيات المقروءة اليوم'],
  [
    'Today counts toward your streak.',
    'Maanta waxay ku jirtaa joogtadaada.',
    'اليوم يُحتسب ضمن تتابعك.',
  ],
  ['day streak', 'maalmood oo joogto ah', 'تتابع الأيام'],
  ['last 7 days', '7 maalmood ee ugu dambeeyay', 'آخر 7 أيام'],
  ['this month', 'bishan', 'هذا الشهر'],
  ['Quran completed', 'Qur’aanka la dhammeeyay', 'نسبة ختم القرآن'],
  [
    'Set your starting point in Progress.',
    'Dooro meesha aad ka bilaabayso gudaha Horumar.',
    'حدّد نقطة البداية في «التقدم».',
  ],
  ['Continue from', 'Ka sii wad', 'تابع من'],
  ['Log reading', 'Diiwaangeli akhriska', 'سجّل القراءة'],
  [
    'Plan complete. Alhamdulillah.',
    'Qorshihii waa dhammaaday. Alxamdulillaah.',
    'اكتملت الخطة. الحمد لله.',
  ],
  [
    'Khatma complete. Alhamdulillah.',
    'Khatmadii waa dhammaatay. Alxamdulillaah.',
    'تم الختم. الحمد لله.',
  ],
  [
    'Revising (not counted in completion)',
    'Dib u eegis (looma tiriyo dhammaystirka)',
    'مراجعة (لا تُحتسب في الختم)',
  ],
  ['Note (optional)', 'Qoraal (ikhtiyaari)', 'ملاحظة (اختياري)'],
  ['For example: after Fajr', 'Tusaale: ka dib Subax', 'مثال: بعد الفجر'],
  ['Enter the end ayah.', 'Geli aayadda dhammaadka.', 'أدخل آية النهاية.'],
  ['Enter a whole ayah number.', 'Geli lambar aayad oo dhan.', 'أدخل رقم آية صحيحًا.'],
  [
    'The end must come after the start.',
    'Dhammaadku waa inuu ka dambeeyaa bilowga.',
    'يجب أن تأتي النهاية بعد البداية.',
  ],
  ['Recent entries', 'Qoraalladii ugu dambeeyay', 'آخر الإدخالات'],
  [
    'Nothing logged yet. Pick where you stopped and add your end ayah.',
    'Wax lama diiwaangelin weli. Dooro meesha aad joojisay oo ku dar aayadda dhammaadka.',
    'لم يُسجَّل شيء بعد. اختر أين توقفت وأضف آية النهاية.',
  ],
  ['Memorizing · ', 'Xifdi · ', 'حفظ · '],
  ['Revising · ', 'Dib u eegis · ', 'مراجعة · '],
  [
    'Nothing logged on this day.',
    'Maalintan wax lama diiwaangelin.',
    'لا يوجد تسجيل في هذا اليوم.',
  ],
  ['Log reading for this day', 'Diiwaangeli akhriska maalintan', 'سجّل القراءة لهذا اليوم'],
  ['Starting point', 'Meesha laga bilaabay', 'نقطة البداية'],
  [
    'Already read part of the Quran before using this app? Set where you reached. Everything before it counts as done.',
    'Ma akhriday qayb ka mid ah Qur’aanka ka hor app-kan? Dooro meesha aad gaartay. Wax kasta oo ka horreeya waa la tirinayaa inay dhammaadeen.',
    'هل قرأت جزءًا من القرآن قبل استخدام التطبيق؟ حدّد أين وصلت، وكل ما قبله يُحسب مكتملًا.',
  ],
  ['Save starting point', 'Kaydi meesha laga bilaabay', 'احفظ نقطة البداية'],
  ['Finish plan', 'Qorshaha dhammaystirka', 'خطة الختم'],
  [
    'Choose how many days you want to take to finish the Quran. Use 30 for Ramadan.',
    'Dooro inta maalmood ee aad rabto inaad ku dhammaystirto Qur’aanka. Isticmaal 30 Ramadaanka.',
    'اختر عدد الأيام التي تريدها لختم القرآن. استخدم 30 لرمضان.',
  ],
  ['Days to finish', 'Maalmaha dhammaystirka', 'أيام الختم'],
  ['Start plan today', 'Bilow qorshaha maanta', 'ابدأ الخطة اليوم'],
  ['Restart plan today', 'Dib u bilow qorshaha maanta', 'أعد بدء الخطة اليوم'],
  ['Remove plan', 'Ka saar qorshaha', 'إزالة الخطة'],
  ['Juz progress', 'Horumarka Juz-ka', 'تقدّم الأجزاء'],
  ['Juz and hizb', 'Juz iyo Xisbi', 'الأجزاء والأحزاب'],
  ['Page (of 604)', 'Bog (ka mid ah 604)', 'الصفحة (من 604)'],
  ['Streak and entries', 'Joogtada iyo qoraallada', 'التتابع والإدخالات'],
  [
    'Daily minimum (ayahs) to keep the streak',
    'Ugu yaraan maalinle (aayadood) si joogtada loo ilaaliyo',
    'الحد الأدنى اليومي (آيات) للحفاظ على التتابع',
  ],
  [
    'Grace day (one missed day per week is forgiven)',
    'Maalin cafis ah (hal maalin oo la seegay usbuucii waa la cafiyaa)',
    'يوم سماح (يُغفر يوم واحد فائت كل أسبوع)',
  ],
  [
    'Days you can add or delete entries',
    'Maalmaha aad ku dari kartid ama tirtiri kartid qoraallada',
    'الأيام التي يمكنك فيها إضافة الإدخالات أو حذفها',
  ],
  [
    'Use Tools, then Reminders, to set a reading reminder, for example 10 minutes after Fajr with the label Read Quran.',
    'Isticmaal Qalab, kadibna Xusuusin, si aad u dejiso xusuusin akhris, tusaale 10 daqiiqo ka dib Subax oo calaamadda ah Akhri Qur’aanka.',
    'استخدم «أدوات» ثم «تذكيرات» لضبط تذكير بالقراءة، مثلًا بعد الفجر بـ 10 دقائق بعنوان «اقرأ القرآن».',
  ],
  ['Backup', 'Kayd dheeraad', 'نسخة احتياطية'],
  [
    'Quran data is saved only on this phone. Copy it somewhere safe, and paste it back to restore.',
    'Xogta Qur’aanka waxaa lagu kaydiyaa taleefankan oo keliya. Koobiyee meel ammaan ah, oo ku dhegso si aad u soo celiso.',
    'تُحفظ بيانات القرآن على هذا الهاتف فقط. انسخها إلى مكان آمن، والصقها هنا للاستعادة.',
  ],
  ['Copy backup', 'Koobiyee kaydka', 'انسخ النسخة الاحتياطية'],
  ['Restore from text', 'Ka soo celi qoraalka', 'استعادة من النص'],
  ['Copied', 'Waa la koobiyeeyay', 'تم النسخ'],
  [
    'That text is not a valid backup.',
    'Qoraalkaasi ma aha kayd sax ah.',
    'هذا النص ليس نسخة احتياطية صالحة.',
  ],
];
TB.push(
  ['Until next prayer', 'Ilaa salaadda xigta', 'حتى الصلاة القادمة'],
  ['Upcoming prayer', 'Salaadda soo socota', 'الصلاة التالية'],
  ['Widgets', 'Widget-yada', 'الودجات'],
  [
    'Tap a widget to show it on the Home page. Widgets on the phone’s home screen need the native app.',
    'Taabo widget si aad ugu muujiso bogga Guriga. Widget-yada shaashadda guriga ee taleefanka waxay u baahan yihiin app-ka asalka ah.',
    'اضغط على ودجة لعرضها في الصفحة الرئيسية. الودجات على الشاشة الرئيسية للهاتف تتطلب التطبيق الأصلي.',
  ],
);
// Arabic nouns change with the number: 1, 2, 3-10, 11-99, and round hundreds.
// Forms: [one, two, 3-10, 11-99, other]
const AD = ['يوم واحد', 'يومان', 'أيام', 'يومًا', 'يوم'],
  ADG = ['يوم واحد', 'يومين', 'أيام', 'يومًا', 'يوم'], // after "بعد"
  AY = ['سنة واحدة', 'سنتان', 'سنوات', 'سنة', 'سنة'],
  AMO = ['شهر واحد', 'شهران', 'أشهر', 'شهرًا', 'شهر'],
  AMI = ['دقيقة واحدة', 'دقيقتين', 'دقائق', 'دقيقة', 'دقيقة'],
  AA = ['آية واحدة', 'آيتين', 'آيات', 'آية', 'آية'];
function arCount(n, f) {
  const v = +n,
    r = v % 100;
  if (v === 1) return f[0];
  if (v === 2) return f[1];
  return n + ' ' + (r >= 3 && r <= 10 ? f[2] : r >= 11 ? f[3] : f[4]);
}
const RX = [
  [/in (\d+) days/g, '$1 maalmood gudahood', (m, n) => 'بعد ' + arCount(n, ADG)],
  [/in 1 day\b/g, 'in 1 day', 'بعد يوم واحد'],
  [/· in (\d+) min/g, '· $1 daq gudahood', (m, n) => '· بعد ' + arCount(n, AMI)],
  [
    /Plan: finish by (.+?)\. (\d+) ayahs left and (\d+) days? to go, so about (\d+) ayahs a day \(around ([\d.]+) pages?\)\./g,
    'Qorshe: dhamee ka hor $1. Waxaa harsan $2 aayadood iyo $3 maalmood, sidaa darteed ku dhawaad $4 aayadood maalintii (ku dhawaad $5 bog).',
    (m, end, left, days, per, pages) =>
      `الخطة: الإنهاء بحلول ${end}. الآيات المتبقية: ${left} · الأيام المتبقية: ${days} · المعدل اليومي: نحو ${arCount(per, AA)} (الصفحات: نحو ${pages}).`,
  ],
  [/About ([\d.]+) pages?\. /g, 'Ku dhawaad $1 bog. ', 'الصفحات: نحو $1. '],
  [
    /Read at least (\d+) to keep your streak\./g,
    'Akhri ugu yaraan $1 si aad u ilaaliso joogtadaada.',
    (m, n) => `اقرأ ${arCount(n, AA)} على الأقل للحفاظ على تتابعك.`,
  ],
  [
    /(\d+) of 6236 ayahs done · (\d+) left\. Revising and re-reading are not counted here\./g,
    '$1 ka mid ah 6236 aayadood ayaa dhammaaday · $2 ayaa harsan. Dib u eegista iyo dib u akhrisku halkan looma tiriyo.',
    'المنجز: $1 من 6236 آية · المتبقي: $2. المراجعة وإعادة القراءة لا تُحتسب هنا.',
  ],
  [/(\d+) ayahs left/g, '$1 aayadood ayaa harsan', 'الآيات المتبقية: $1'],
  [
    /Page (\d+) of 604 · Juz (\d+) · Hizb (\d+)/g,
    'Bog $1 ka mid ah 604 · Juz $2 · Xisbi $3',
    'الصفحة $1 من 604 · الجزء $2 · الحزب $3',
  ],
  [
    /(\d+) ayahs · Page ([\d–]+) of 604 · about ([\d.]+) pages? · Juz ([\d–]+) · Hizb ([\d–]+)/g,
    '$1 aayadood · Bog $2 ka mid ah 604 · ku dhawaad $3 bog · Juz $4 · Xisbi $5',
    'الآيات: $1 · الصفحة $2 من 604 · الصفحات: نحو $3 · الجزء $4 · الحزب $5',
  ],
  [
    /(.+) has only (\d+) ayahs\./g,
    '$1 waxay leedahay $2 aayadood oo keliya.',
    'عدد آيات سورة $1: $2 فقط.',
  ],
  [
    /(.+) has (\d+) ayahs\. Enter a number from 1 to (\d+)\./g,
    '$1 waxay leedahay $2 aayadood. Geli lambar ka bilaabata 1 ilaa $3.',
    'عدد آيات سورة $1: $2. أدخل رقمًا من 1 إلى $3.',
  ],
  [
    /(\d+) days read · (\d+) ayahs\. Small number = Hijri day\. Darker boxes mean more ayahs\. Tap a day for details\./g,
    '$1 maalmood la akhriyay · $2 aayadood. Lambarka yar = maalinta Hijriga. Sanduuqyada madow waxay muujinayaan aayado badan. Taabo maalin si aad u aragto faahfaahin.',
    'أيام القراءة: $1 · الآيات: $2. الرقم الصغير = اليوم الهجري. كلما غمق المربع زادت الآيات. اضغط على يوم لعرض التفاصيل.',
  ],
  [
    /(\d+) ayahs · (\d+) pages? touched/g,
    '$1 aayadood · $2 bog la taabtay',
    'الآيات: $1 · الصفحات: $2',
  ],
  [
    /Best streak: (\d+) days · Current: (\d+)/g,
    'Joogtada ugu fiican: $1 maalmood · Hadda: $2',
    'أفضل تتابع (بالأيام): $1 · الحالي: $2',
  ],
  [
    /Where each part starts\. Your next ayah is in juz (\d+)\. Pages follow the 604-page Madinah mushaf\./g,
    'Halka qayb kasta ka bilaabanto. Aayaddaada xigta waxay ku jirtaa juz $1. Boggagu waxay raacaan mushafka Madiina ee 604 bog.',
    'أين يبدأ كل جزء. آيتك التالية في الجزء $1. الصفحات وفق مصحف المدينة (604 صفحات).',
  ],
  [
    /Saved\. Juz ([\d, ]+) complete\./g,
    'Waa la kaydiyay. Juz $1 waa dhammaaday.',
    'تم الحفظ. اكتمل الجزء $1.',
  ],
  [/([\d.,]+) Gregorian/g, '$&', '$1 ميلادي'],
  [/([\d.,]+) Hijri/g, '$&', '$1 هجري'],
  [/(\d+)y (\d+)m (\d+)d/g, '$&', '$1 س $2 ش $3 ي'],
  [/Hijri (?=\d)/g, '$&', 'هجري: '],
  [/^(\d+)h (\d+)m$/g, '$&', '$1 س $2 د'],
  [/^(\d+)m$/g, '$&', '$1 د'],
  [/Written at /g, 'La qoray ', 'كُتب في '],
  [/Now: up to /g, 'Hadda: ilaa ', 'الآن: حتى '],
];
const XX = {
  so: {
    Su: 'Axd',
    Mo: 'Isn',
    Tu: 'Tal',
    We: 'Arb',
    Th: 'Kha',
    Fr: 'Jim',
    Sa: 'Sab',
    Date: 'Taariikh',
    Quran: 'Qur’aanka',
    Log: 'Diiwaangeli',
    Progress: 'Horumar',
    More: 'Wax kale',
    Day: 'Maalin',
    Start: 'Bilow',
    End: 'Dhamaad',
    Type: 'Nooca',
    Reading: 'Akhris',
    Memorizing: 'Xifdi',
    Ayah: 'Aayad',
    Save: 'Kaydi',
    Clear: 'Nadiifi',
    Delete: 'Tirtir',
    On: 'Shid',
    Off: 'Demi',
    Juz: 'Juz',
    Hizb: 'Xisbi',
    Starts: 'Waxay bilaabataa',
    Adhan: 'Aadaan',
    Sound: 'Cod',
    Test: 'Tijaabi',
    Stop: 'Jooji',
    'Saved.': 'Waa la kaydiyay.',
    'Restored.': 'Waa la soo celiyay.',
  },
  ar: {
    Su: 'ح',
    Mo: 'ن',
    Tu: 'ث',
    We: 'ر',
    Th: 'خ',
    Fr: 'ج',
    Sa: 'س',
    Date: 'التاريخ',
    Quran: 'القرآن',
    Log: 'تسجيل',
    Progress: 'التقدم',
    More: 'المزيد',
    Day: 'اليوم',
    Start: 'البداية',
    End: 'النهاية',
    Type: 'النوع',
    Reading: 'قراءة',
    Memorizing: 'حفظ',
    Ayah: 'آية',
    Save: 'حفظ',
    Clear: 'مسح',
    Delete: 'حذف',
    On: 'تشغيل',
    Off: 'إيقاف',
    Juz: 'الجزء',
    Hizb: 'الحزب',
    Starts: 'البداية',
    Adhan: 'الأذان',
    Sound: 'الصوت',
    Test: 'تجربة',
    Stop: 'إيقاف',
    'Saved.': 'تم الحفظ.',
    'Restored.': 'تمت الاستعادة.',
  },
};

[
  ["Add reminder", "Ku dar xusuusin", "أضف تذكيرًا"],
  ["No reminders yet", "Weli xusuusin ma jirto", "لا توجد تذكيرات بعد"],
  ["Enable notifications", "Hawlgali ogeysiisyada", "تفعيل الإشعارات"],
  ["Notifications on ✓", "Ogeysiisyadu way shidan yihiin ✓", "الإشعارات مفعّلة ✓"],
  ["Notifications not supported", "Ogeysiisyada lama taageero", "الإشعارات غير مدعومة"],
  ["Minutes · before or after · prayer", "Daqiiqo · ka hor ama ka dib · salaad", "الدقائق · قبل أو بعد · الصلاة"],
  ["before", "ka hor", "قبل"],
  ["after", "ka dib", "بعد"],
  ["Label (e.g. Read Quran)", "Magac (tus. Akhri Qur’aan)", "العنوان (مثل: اقرأ القرآن)"],
  ["Alerts show while the app is open or was used recently. Alerts with the app fully closed need the native app.", "Digniintu waxay muuqataa marka app-ku furan yahay ama dhawaan la isticmaalay. Marka uu xiran yahay waxaad u baahan tahay app-ka asalka ah.", "تظهر التنبيهات أثناء فتح التطبيق أو استخدامه مؤخرًا. مع إغلاقه تمامًا تحتاج إلى التطبيق الأصلي."],
  ["I know the birth date in:", "Taariikhda dhalashada waxaan ku aqaan:", "أعرف تاريخ الميلاد بالتقويم:"],
  ["Gregorian", "Miilaadi", "ميلادي"],
  ["Hijri", "Hijri", "هجري"],
  ["Age on (Gregorian date, default today)", "Da’da taariikhda (Miilaadi, caadi ahaan maanta)", "العمر في تاريخ (ميلادي، الافتراضي اليوم)"],
  ["Save this person (their age updates by itself every day)", "Kaydi qofkan (da’diisu maalin walba way cusboonaataa)", "احفظ هذا الشخص (يتحدّث عمره يوميًا)"],
  ["Name (e.g. Me, Amina)", "Magac (tus. Aniga, Aamina)", "الاسم (مثل: أنا، أمينة)"],
  ["Saved people", "Dadka la kaydiyay", "الأشخاص المحفوظون"],
  ["Nobody saved yet. Fill in a birth date above, add a name and tap Save.", "Weli cidna lama kaydin. Geli taariikh dhalasho iyo magac, kadibna taabo Kaydi.", "لم يُحفظ أحد بعد. أدخل تاريخ الميلاد والاسم ثم اضغط حفظ."],
  ["Month", "Bil", "الشهر"],
  ["Year", "Sannad", "السنة"],
  ["Year (AH)", "Sannad (Hijri)", "السنة (هـ)"],
  ["Pick the day, month and year to see the age.", "Dooro maalinta, bisha iyo sannadka.", "اختر اليوم والشهر والسنة لعرض العمر."],
  ["That Hijri date does not exist (check the day, month and year).", "Taariikhdaas Hijriga ah ma jirto.", "هذا التاريخ الهجري غير موجود."],
  ["That date does not exist (check the day, month and year).", "Taariikhdaas ma jirto.", "هذا التاريخ غير موجود."],
  ["The birth date is after the “age on” date.", "Dhalashadu way ka dambaysaa taariikhda la doortay.", "تاريخ الميلاد بعد التاريخ المحدد."],
  ["Pick a valid birth date first.", "Marka hore dooro taariikh sax ah.", "اختر تاريخ ميلاد صحيحًا أولًا."],
  ["You can save up to 30 people. Delete one first.", "Ilaa 30 qof ayaad kaydin kartaa. Mid tirtir.", "يمكنك حفظ 30 شخصًا كحد أقصى. احذف واحدًا أولًا."],
  ["Born", "Dhashay", "وُلد"],
  ["Age (Gregorian)", "Da’da (Miilaadi)", "العمر (ميلادي)"],
  ["Age (Hijri)", "Da’da (Hijri)", "العمر (هجري)"],
  ["In years", "Sannado ahaan", "بالسنوات"],
  ["In months", "Bilo ahaan", "بالأشهر"],
  ["In weeks", "Toddobaadyo ahaan", "بالأسابيع"],
  ["In days", "Maalmo ahaan", "بالأيام"],
  ["In hours", "Saacado ahaan", "بالساعات"],
  ["Next birthday", "Dhalashada xigta", "عيد الميلاد القادم"],
  ["Not born yet", "Weli ma dhalan", "لم يولد بعد"],
  ["Invalid date", "Taariikh khaldan", "تاريخ غير صالح"],
  ["January", "Janaayo", "يناير"],
  ["February", "Febraayo", "فبراير"],
  ["March", "Maarso", "مارس"],
  ["April", "Abriil", "أبريل"],
  ["May", "Maajo", "مايو"],
  ["June", "Juun", "يونيو"],
  ["July", "Luulyo", "يوليو"],
  ["August", "Agoosto", "أغسطس"],
  ["September", "Sebtembar", "سبتمبر"],
  ["October", "Oktoobar", "أكتوبر"],
  ["November", "Nofembar", "نوفمبر"],
  ["December", "Desembar", "ديسمبر"],
  ["Sand", "Ciid", "رملي"],
  ["Midnight", "Saqda dhexe", "منتصف الليل"],
  ["Amethyst", "Guduud-buluug", "أرجواني"],
  ["Espresso", "Bunni", "بني"],
  ["Black (OLED)", "Madow (OLED)", "أسود (OLED)"],
  ["Egyptian General Authority", "Hay’adda Guud ee Masar", "الهيئة المصرية العامة"],
  ["Welcome", "Soo dhawoow", "مرحبًا"],
  ["Full backup", "Kayd buuxa", "نسخة احتياطية كاملة"],
  ["Settings, reminders, saved people and Quran log. A custom adhan sound is not included.", "Dejinta, xusuusinta, dadka iyo diiwaanka Qur’aanka. Codka gaarka ah kuma jiro.", "الإعدادات والتذكيرات والأشخاص وسجل القرآن. لا يشمل صوت الأذان المخصص."],
  ["Show backup", "Tus kaydka", "عرض النسخة"],
  ["Download", "Soo deji", "تنزيل"],
  ["Open backup file", "Fur faylka kaydka", "فتح ملف النسخة"],
  ["Restore", "Soo celi", "استعادة"],
].forEach(([en, so, ar]) => {
  XX.so[en] = so;
  XX.ar[en] = ar;
});
RX.push(
  [/(\d+) min before /g, '$1 daq ka hor ', (m, n) => 'قبل ' + arCount(n, AMI) + ' من '],
  [/(\d+) min after /g, '$1 daq ka dib ', (m, n) => 'بعد ' + arCount(n, AMI) + ' من '],
  [/^At /g, 'Waqtiga ', 'عند '],
  [/(\d+) years, (\d+) months, (\d+) days/g, '$1 sano, $2 bilood, $3 maalmood', (m, y, mo, d) => `${arCount(y, AY)}، ${arCount(mo, AMO)}، ${arCount(d, AD)}`],
  [/^Born /g, 'Dhashay ', 'وُلد '],
  [/(\d+) days \(Gregorian\)/g, '$1 maalmood (Miilaadi)', (m, n) => arCount(n, AD) + ' (ميلادي)'],
  [/(\d+) days \(Hijri\)/g, '$1 maalmood (Hijri)', (m, n) => arCount(n, AD) + ' (هجري)'],
  [/Birthday today!/g, 'Maanta waa dhalashadiisa!', 'عيد ميلاده اليوم!'],
  [/^Saved (.+)\.$/g, 'Waa la kaydiyay: $1.', 'تم الحفظ: $1.'],
  [/^Updated (.+)\.$/g, 'Waa la cusboonaysiiyay: $1.', 'تم الحفظ: $1.'],
);
const LI = { so: 1, ar: 2 },
  LCs = { en: undefined, so: 'so', ar: 'ar-u-nu-latn' },
  SRT = {},
  CC = {};
// Many phones have no Somali date names and fall back to English, so Somali dates are built here.
const SOD = ['Axad', 'Isniin', 'Talaado', 'Arbaco', 'Khamiis', 'Jimco', 'Sabti'],
  SOM = ['Janaayo', 'Febraayo', 'Maarso', 'Abriil', 'Maajo', 'Juun', 'Luulyo', 'Agoosto', 'Sebtembar', 'Oktoobar', 'Nofembar', 'Desembar'],
  SODS = ['Axd', 'Isn', 'Tal', 'Arb', 'Kha', 'Jim', 'Sab'],
  SOMS = ['Jan', 'Feb', 'Mar', 'Abr', 'Maj', 'Jun', 'Lul', 'Ago', 'Seb', 'Okt', 'Nof', 'Des'];
function somaliDate(d, o) {
  const out = [];
  if (o.day) out.push(d.getDate());
  if (o.month) out.push((o.month === 'short' ? SOMS : SOM)[d.getMonth()]);
  if (o.year) out.push(d.getFullYear());
  const date = out.join(' '),
    wd = o.weekday ? (o.weekday === 'short' ? SODS : SOD)[d.getDay()] : '';
  return wd && date ? wd + ', ' + date : wd || date;
}
const formatDate = (d, o) =>
  appSettings.lg === 'so' ? somaliDate(d, o) : d.toLocaleDateString(LCs[appSettings.lg || 'en'], o); // date in the app language
function conv(s, lg) {
  const ck = lg + '|' + s;
  return ck in CC ? CC[ck] : (CC[ck] = conv0(s, lg));
}
function conv0(s, lg) {
  const t = s.trim(),
    x = XX[lg][t];
  if (x) return s.replace(t, x);
  const i = LI[lg];
  const tb =
    SRT[lg] || (SRT[lg] = TB.map((r) => [r[0], r[i]]).sort((a, b) => b[0].length - a[0].length));
  RX.forEach((r) => {
    s = s.replace(r[0], r[i]);
  });
  tb.forEach((r) => {
    if (s.indexOf(r[0]) >= 0) s = s.split(r[0]).join(r[1]);
  });
  return s;
}
let trans = false; // stays false for English users who never switched language: then tx() costs nothing
function translate(root) {
  const lg = appSettings.lg || 'en';
  if (lg !== 'en') trans = true;
  if (!trans) return;
  for (const r of root
    ? [root]
    : [...tabEls().filter((k) => k.style.display !== 'none'), $('nav')]) {
    const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      const s = n.nodeValue;
      if (!s.trim() || (n.parentElement && n.parentElement.closest('[translate="no"]'))) continue;
      const src = n._t !== undefined && s === n._t ? n._o : s,
        out = lg === 'en' ? src : conv(src, lg);
      if (out !== s) n.nodeValue = out;
      n._o = src;
      n._t = out;
    }
    if (r.querySelectorAll)
      r.querySelectorAll('[placeholder]').forEach((e) => {
        const o = e._pt !== undefined && e.placeholder === e._pt ? e._po : e.placeholder,
          out = lg === 'en' ? o : conv(o, lg);
        if (out !== e.placeholder) e.placeholder = out;
        e._po = o;
        e._pt = out;
      });
  }
}
function applyLanguage() {
  const lg = appSettings.lg || 'en';
  document.documentElement.lang = lg;
  document.documentElement.dir = lg === 'ar' ? 'rtl' : 'ltr';
}
export { formatDate, translate, applyLanguage };
