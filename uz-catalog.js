/* ============================================================
   uz-catalog.js — O'zbekiston Yuridik Xizmatlar Katalogi
   ============================================================ */

// ─── DATA ───────────────────────────────────────────────────

const UZ_SECTIONS = [
  {
    id: '01',
    title: "Fuqarolik ishlari",
    icon: "fas fa-balance-scale",
    color: "#4a90d9",
    normativ: "Advokatura to'g'risidagi Qonun; Fuqarolik kodeksi (I va II qism); Fuqarolik protsessual kodeksi.",
    qamrov: "Shaxsiy va mulkiy huquqlar, majburiyatlar, zarar, bitimlar, iste'molchi va boshqa fuqarolik-huquqiy nizolar.",
    services: [
      { title: "Qarz undirish", desc: "Qarz shartnomasi, расписка, xizmat yoki tovar yetkazib berish hujjatlari asosida asosiy qarz, foiz, penya va jarimani undirish bo'yicha da'vo tayyorlash va sudda yuritish." },
      { title: "Moddiy va ma'naviy zarar undirish", desc: "Yo'l-transport hodisasi, baxtsiz hodisa, noqonuniy harakat yoki shartnoma buzilishi natijasida yetkazilgan zararni hisoblash, isbotlash va undirish." },
      { title: "Bitimni haqiqiy emas deb topish", desc: "Oldi-sotdi, hadya, qarz, ijara, kafillik va boshqa bitimlar bo'yicha haqiqiylik, aldanish, soxtalik, vakolatsizlik yoki qonunga zidlik asoslarini tekshirish va da'vo qo'zg'atish." },
      { title: "Majburiyatni bajarishni talab qilish", desc: "Shartnoma bo'yicha tovar topshirish, ishni yakunlash, xizmat ko'rsatish, mulkni qaytarish yoki boshqa majburiyatni natura shaklida bajarishni talab qilish." },
      { title: "Sha'n, qadr-qimmat va ishchanlik obro'sini himoya qilish", desc: "Haqorat, tuhmat yoki noto'g'ri ma'lumotlar tarqatilgan holatlarda rad etish, uzr va kompensatsiya talab qilish." },
      { title: "Sug'urta nizolari", desc: "Sug'urta to'lovini rad etish, to'lovni kamaytirish yoki kechiktirish holatlarida sug'urta kompaniyasi bilan nizoni yuritish." },
      { title: "Iste'molchilar huquqlarini himoya qilish", desc: "Sifatsiz tovar, nuqsonli xizmat, qaytarish, almashtirish, kompensatsiya va jarima masalalari bo'yicha iste'molchi nomidan harakat qilish." },
      { title: "Muomala layoqati va yuridik faktlar", desc: "Shaxsni muomalaga layoqatsiz yoki layoqati cheklangan deb topish, bedarak yo'qolgan yoki vafot etgan deb e'lon qilish kabi ishlarda hujjatlar tayyorlash." },
      { title: "Vasiylik va homiylikka oid masalalar", desc: "Vasiy/homiy tayinlash, vasiylik organlari bilan ishlash va tegishli sud yoki idora jarayonlarida vakillik qilish." },
      { title: "Ijro va post-sud bosqichi", desc: "Ijro varaqasi olish, MIB bilan ishlash, ijroni kechiktirish, bo'lib-bo'lib undirish yoki ijro harakatlari ustidan shikoyat qilish." },
      { title: "Apellyatsiya, kassatsiya va nazorat", desc: "Birinchi instansiya sudining hal qiluv qarori yoki ajrimidan yuqori instansiyalarga shikoyat va protestga munosabat tayyorlash." },
      { title: "Sudgacha talabnoma va kelishuv", desc: "Sudga chiqishdan oldin talabnoma, muzokara, mediativ kelishuv va to'lov jadvali orqali nizoni yumshoq hal qilish strategiyasini ishlab chiqish." }
    ]
  },
  {
    id: '02',
    title: "Jinoyat ishlari",
    icon: "fas fa-gavel",
    color: "#e74c3c",
    normativ: "Advokatura to'g'risidagi Qonun; Jinoyat kodeksi; Jinoyat-protsessual kodeksi.",
    qamrov: "Gumon qilinuvchi, ayblanuvchi, sudlanuvchi yoki jabrlanuvchi manfaatlarini tergov va sudda himoya qilish.",
    services: [
      { title: "Gumon qilinuvchi va ayblanuvchini himoya qilish", desc: "Ushlab turilgan paytdan boshlab huquqlarni tushuntirish, himoya pozitsiyasini ishlab chiqish va barcha protsessual harakatlarda ishtirok etish." },
      { title: "Qamoq va ehtiyot chorasi bo'yicha himoya", desc: "Qamoqqa olish, uy qamog'i, garov yoki boshqa ehtiyot chorasini qo'llash, o'zgartirish yoki bekor qilish masalalarida himoya olib borish." },
      { title: "So'roq va tergov harakatlarida ishtirok", desc: "So'roq, yuzlashtirish, ko'rsatmalarni tekshirish, tintuv, olib qo'yish, ekspertiza tayinlash kabi harakatlarda himoya qilish." },
      { title: "Dalillarni baholash va maqbullik masalalari", desc: "Qonun buzib olingan dalillarni rad etish, protsessual xatolarni aniqlash va himoya uchun foydali dalillarni to'plash." },
      { title: "Jabrlanuvchi vakili sifatida qatnashish", desc: "Ariza tayyorlash, fuqaroviy da'vo kiritish, zarar hisob-kitobini taqdim etish va aybdordan undirish choralarini ko'rish." },
      { title: "Iqtisodiy va mansabdorlik jinoyatlari", desc: "Firibgarlik, talon-toroj, mansab vakolatini suiiste'mol qilish, hujjatlarni qalbakilashtirish va o'xshash tarkiblarda himoya yoki vakillik." },
      { title: "Voyaga yetmaganlar ishlari", desc: "Voyaga yetmagan shaxslar ishtirokidagi tergov va sud harakatlarida qonuniy kafolatlar ta'minlanishini nazorat qilish." },
      { title: "YTH va xavfsizlikka qarshi jinoyatlar", desc: "Transport, xavfsizlik texnikasi, ehtiyotsizlik bilan zarar yetkazish yoki o'limga sabab bo'lish ishlari bo'yicha himoya." },
      { title: "Mol-mulkka qo'yilgan xatlov va arest masalalari", desc: "Arestni bekor qilish, mol-mulkni qaytarish, daliliy ashyo maqomini qayta ko'rish bo'yicha iltimosnoma va shikoyatlar tayyorlash." },
      { title: "Sudda himoya nutqi va protsessual hujjatlar", desc: "Ayblovga munosabat, iltimosnomalar, e'tirozlar, yakuniy nutq va boshqa protsessual hujjatlarni tayyorlash." },
      { title: "Hukm ustidan shikoyat", desc: "Apellyatsiya, kassatsiya yoki taftish tartibida hukm va ajrimlarni qayta ko'rish bo'yicha hujjatlarni tayyorlash." },
      { title: "Jazo ijrosi bosqichi", desc: "Jazoni yengillashtirish, muddatidan ilgari ozod qilish, jazo turini almashtirish yoki ijro bilan bog'liq masalalarda huquqiy yordam ko'rsatish." }
    ]
  },
  {
    id: '03',
    title: "Iqtisodiy va biznes nizolari",
    icon: "fas fa-briefcase",
    color: "#27ae60",
    normativ: "Iqtisodiy protsessual kodeks; Fuqarolik kodeksi; To'lovga qobiliyatsizlik to'g'risidagi Qonun va biznes faoliyatini tartibga soluvchi boshqa hujjatlar.",
    qamrov: "Tadbirkorlar va yuridik shaxslar o'rtasidagi shartnomaviy, korporativ, investitsion va boshqa iqtisodiy nizolar.",
    services: [
      { title: "Yetkazib berish, pudrat va xizmat shartnomalari nizolari", desc: "Shartnoma bajarilmagan, kechiktirilgan yoki sifatsiz bajarilgan holatlarda da'vo tayyorlash va iqtisodiy sudda vakillik." },
      { title: "Debitorlik qarzdorligini undirish", desc: "Korxona foydasiga qarzdorlik, foiz, penya va jarimalarni hisoblash, talabnoma yuborish hamda sud orqali undirish." },
      { title: "Neustoyka va zararlarni undirish", desc: "Shartnomada nazarda tutilgan jarima sanksiyalari, real zarar va boy berilgan foyda bo'yicha talablarni asoslash." },
      { title: "Shartnomani o'zgartirish yoki bekor qilish", desc: "Vaziyat o'zgargani, qarama-qarshi tomonning buzilishi yoki force majeure sabab shartnomani bekor qilish yoki qayta ko'rish." },
      { title: "Korporativ nizo elementlari", desc: "Ishtirokchilar qarorlari, yig'ilish bayonnomalari, ulushni sotish, boshqaruv organlari qarorlari va vakolatlar bo'yicha nizolarni yuritish." },
      { title: "Davlat ro'yxatidan o'tkazish va ruxsatnomalar bilan bog'liq nizolar", desc: "Korxonani ro'yxatga olishdan bosh tortish, litsenziya/ruxsatnoma bo'yicha qarorlarni iqtisodiy yoki ma'muriy tartibda ko'rib chiqish." },
      { title: "Hakamlik va arbitraj bilan bog'liq masalalar", desc: "Hakamlik sudining hal qiluv qarorini bekor qilish yoki ijro varaqasi olish, shuningdek arbitraj bandlarini tahlil qilish." },
      { title: "Investitsion va qo'shma loyiha nizolari", desc: "Mahalliy va xorijiy investorlar o'rtasidagi kelishuvlar, ulushli ishtirok, mablag' kiritish va chiqish shartlari bo'yicha himoya." },
      { title: "Bank hisobvaraqlari va xo'jalik faoliyatiga to'siq bo'layotgan choralar", desc: "Hisobni bloklash, operatsiyalarni to'xtatish yoki mulkni cheklash bilan bog'liq iqtisodiy oqibatlarni bartaraf etish." },
      { title: "To'lovga qobiliyatsizlik ishlari", desc: "Qarzdor yoki kreditor nomidan kuzatuv, sanatsiya, tashqi boshqaruv, tugatish yoki qarzni restrukturizatsiya qilish jarayonlarida ishtirok etish." },
      { title: "Chet davlat sud va arbitraj qarorlarini tan olish", desc: "Xorijiy qarorlarni O'zbekistonda tan olish va ijroga qaratish bo'yicha ariza hamda dalillarni tayyorlash." },
      { title: "Sudgacha biznes muzokaralari", desc: "Talabnoma, kelishuv, to'lov grafigi, xavfni qayta taqsimlash va mediatsiya orqali nizoni sudgacha tugatish." }
    ]
  },
  {
    id: '04',
    title: "Oila huquqi",
    icon: "fas fa-heart",
    color: "#e91e8c",
    normativ: "Oila kodeksi; Fuqarolik protsessual kodeksi; Vasiylik va homiylik to'g'risidagi hujjatlar.",
    qamrov: "Nikoh, ajrim, bolalar, aliment, er-xotin mulki va oilaviy huquqiy munosabatlar.",
    services: [
      { title: "Nikohdan ajratish", desc: "Sud yoki FHDYO tartibida nikohni bekor qilish shartlarini aniqlash, da'vo tayyorlash va jarayonni yuritish." },
      { title: "Nikohni haqiqiy emas deb topish", desc: "Soxta nikoh, majburlash, qonunga zid holatlar yoki layoqat masalalari mavjud bo'lsa nikoh haqiqiy emasligini so'rash." },
      { title: "Aliment undirish", desc: "Voyaga yetmagan farzand, mehnatga layoqatsiz oila a'zosi yoki boshqa qonuniy asoslar bo'yicha aliment tayinlash va undirish." },
      { title: "Aliment miqdorini o'zgartirish yoki qarzdorlikni undirish", desc: "Daromad o'zgarganida alimentni ko'paytirish/kamaytirish, qarzdorlik va penya masalasini ko'tarish." },
      { title: "Er-xotinning umumiy mol-mulkini bo'lish", desc: "Nikoh davrida orttirilgan mulk, qarz va investitsiyalarni tahlil qilib, ulushlarni sudda belgilatish." },
      { title: "Nikoh shartnomasi", desc: "Nikohdan oldin yoki nikoh davrida tuziladigan mulkiy rejim, alohida mulk va javobgarlik qoidalarini ishlab chiqish." },
      { title: "Bolaning yashash joyi va tarbiyasi", desc: "Farzand qaysi ota-ona bilan yashashi, ikkinchi tomon bilan uchrashuv tartibi va tarbiyaga oid kelishuvlarni rasmiylashtirish." },
      { title: "Otalikni belgilash yoki rad etish", desc: "DNA ekspertizasi, tug'ilganlik yozuvlari va boshqa dalillar asosida otalik masalasini hal qilish." },
      { title: "Ota-onalik huquqidan mahrum qilish yoki cheklash", desc: "Bola manfaatiga zid xatti-harakatlar mavjud bo'lsa tegishli da'vo va dalillarni tayyorlash." },
      { title: "Farzandlikka olish, vasiylik va homiylik", desc: "Farzandlikka olish tartibi, hujjatlar, organlar bilan muvofiqlashtirish va sud bosqichini yuritish." },
      { title: "Xorijiy elementli oilaviy nizolar", desc: "Chet elda tuzilgan nikoh, chet eldagi ajrim hujjatlari yoki chet el fuqarosi ishtirokidagi oilaviy ishlar bo'yicha yo'l-yo'riq berish." },
      { title: "Oilaviy kelishuvlar va sudgacha muzokara", desc: "Ajrim, aliment, farzand bilan muloqot va mulk bo'yicha tinch bitimlar tayyorlash." }
    ]
  },
  {
    id: '05',
    title: "Mehnat nizolari",
    icon: "fas fa-hard-hat",
    color: "#f39c12",
    normativ: "Mehnat kodeksi (30.04.2023 dan kuchga kirgan yangi tahrir); Fuqarolik protsessual kodeksi.",
    qamrov: "Xodim va ish beruvchi o'rtasidagi individual va jamoaviy mehnat nizolari.",
    services: [
      { title: "Noqonuniy ishdan bo'shatishga qarshi himoya", desc: "Bo'shatish asoslarini tekshirish, buyruqni bekor qildirish va xodimni ishga tiklash bo'yicha talab qo'yish." },
      { title: "Ishga tiklash va majburiy progul uchun haq undirish", desc: "Ishga tiklangan xodim foydasiga o'rtacha ish haqi, kompensatsiya va boshqa to'lovlarni undirish." },
      { title: "Ish haqi, ustama va kompensatsiyalar", desc: "To'lanmagan ish haqi, bonus, ta'til puli, safar xarajatlari yoki ortiqcha ishlaganlik uchun to'lovlarni talab qilish." },
      { title: "Mehnat shartnomasini tuzish, o'zgartirish va bekor qilish", desc: "Shartnoma bandlarini ishlab chiqish, sinov muddati, masofaviy ish, o'tkazish va bekor qilishning qonuniyligini baholash." },
      { title: "Intizomiy jazo ustidan shikoyat", desc: "Hayfsan, jarima, lavozim pasaytirilishi yoki boshqa ichki choralar bo'yicha e'tiroz bildirish." },
      { title: "Mehnatni muhofaza qilish va ishlab chiqarishdagi baxtsiz hodisa", desc: "Baxtsiz hodisa hujjatlari, tekshiruv, aybdorlik va zararni qoplash masalalarini yuritish." },
      { title: "Moddiy javobgarlik nizolari", desc: "Xodim yoki ish beruvchiga yetkazilgan zarar yuzasidan javobgarlik, ushlab qolish va undirish masalalarini hal qilish." },
      { title: "Kamsitish va teng munosabat masalalari", desc: "Ishga qabul qilish, lavozim, haq to'lash yoki bo'shatishda diskriminatsiya alomatlari mavjud bo'lsa himoya strategiyasini tuzish." },
      { title: "Jamoaviy mehnat nizolari", desc: "Kasaba uyushmasi, jamoa shartnomasi, ish tashlashga olib boruvchi nizolar va kelishuv mexanizmlarida huquqiy hamrohlik." },
      { title: "Mehnat nizolari komissiyasi va sud", desc: "Nizoni qayerda ko'rish kerakligini aniqlash, komissiya yoki sudga murojaat hujjatlarini tayyorlash." },
      { title: "Ish beruvchi uchun HR-huquqiy audit", desc: "Ichki mehnat tartibi, buyruqlar, lavozim yo'riqnomalari va mehnat hujjatlarini qonunchilikka moslashtirish." },
      { title: "Xodimlar bilan kelishuv va mediatsiya", desc: "Nizoni sudgacha hal qilish, chiqish paketlari, kelishuv bitimlari va maxfiylik bandlarini ishlab chiqish." }
    ]
  },
  {
    id: '06',
    title: "Mulk va ko'chmas mulk",
    icon: "fas fa-building",
    color: "#1abc9c",
    normativ: "Fuqarolik kodeksi; Uy-joy kodeksi; yer va kadastrga oid qonunchilik; Fuqarolik protsessual kodeksi.",
    qamrov: "Uy-joy, yer uchastkasi, bino-inshoot, ulush, ijara, kadastr va boshqa ashyoviy huquqlar bilan bog'liq masalalar.",
    services: [
      { title: "Mulk huquqini tan olish", desc: "Uy, kvartira, yer, bino yoki boshqa mol-mulkka egalik huquqini sud orqali tan oldirish." },
      { title: "Ko'chmas mulk bitimlari", desc: "Oldi-sotdi, hadya, ayirboshlash, ijara, ipoteka, ulushli qurilish va boshqa bitimlarni tekshirish hamda tuzish." },
      { title: "Kadastr va davlat ro'yxatidan o'tkazish", desc: "Kadastr hujjatlari, davlat ro'yxati, reyestrdagi xatolarni tuzatish yoki rad etishni bartaraf etish." },
      { title: "Yerga oid nizolar", desc: "Yer uchastkasi chegarasi, foydalanish huquqi, servitut, olib qo'yish yoki ajratish masalalari bo'yicha vakillik." },
      { title: "Ulushli mulk va umumiy mulk nizolari", desc: "Bir nechta mulkdorlar o'rtasida foydalanish tartibi, ulushni ajratish va kompensatsiya masalalarini hal qilish." },
      { title: "Uy-joydan foydalanish va ko'chirish ishlari", desc: "Ro'yxatdan chiqarish, uy-joydan ko'chirish, foydalanish tartibini belgilash yoki ijarachilar bilan nizolarni yuritish." },
      { title: "O'zboshimchalik bilan qurilgan imoratlar", desc: "Qurilmani qonuniylashtirish, buzdirish yoki mulkni saqlab qolish masalalarida huquqiy pozitsiya ishlab chiqish." },
      { title: "Qurilish va developer nizolari", desc: "Qurilish pudrati, ulush kiritish, kechikkan topshirish, nuqsonli qurilish va qabul qilish hujjatlari bo'yicha nizo." },
      { title: "Ipoteka va garovga qo'yilgan mulk", desc: "Garov predmetiga undirish qaratilishi, sotuv, qayta moliyalashtirish yoki qarzdor himoyasi bo'yicha ish yuritish." },
      { title: "Davlat ehtiyojlari uchun olib qo'yish va kompensatsiya", desc: "Ekspropriatsiya, buzish, ko'chirish va kompensatsiya miqdorini bahslashish." },
      { title: "Ko'p kvartirali uylar va umumiy mulk", desc: "Umumiy joylar, boshqaruv organlari, xizmat haqlari va mulkdorlar qarorlari bilan bog'liq nizolar." },
      { title: "Ko'chmas mulk bo'yicha huquqiy audit", desc: "Sotib olishdan oldin obyekt tarixi, cheklovlar, taqiqlar va risklarni tekshirish." }
    ]
  },
  {
    id: '07',
    title: "Soliq va korporativ masalalar",
    icon: "fas fa-chart-pie",
    color: "#9b59b6",
    normativ: "Soliq kodeksi; MChJ to'g'risidagi Qonun; Aksiyadorlik jamiyatlari to'g'risidagi Qonun; Fuqarolik kodeksi va tegishli idoraviy hujjatlar.",
    qamrov: "Kompaniyani tuzish, boshqarish, qayta tashkil etish, soliq majburiyatlari va korporativ boshqaruvga oid ishlar.",
    services: [
      { title: "Kompaniyani tashkil etish", desc: "MChJ, AJ va boshqa yuridik shaxslarni ro'yxatdan o'tkazish, ustav va ta'sis hujjatlarini tayyorlash." },
      { title: "Ustav, korporativ hujjatlar va ichki boshqaruv", desc: "Ishtirokchilar yig'ilishi, direktor vakolati, kuzatuv kengashi, bayonnoma va ichki reglamentlarni ishlab chiqish." },
      { title: "Ulush va aksiyalar bilan bog'liq masalalar", desc: "Ulushni sotish, o'tkazish, meros qilib o'tishi, imtiyozli sotib olish huquqi va aksiyadorlar huquqlarini himoya qilish." },
      { title: "Qayta tashkil etish va tugatish", desc: "Qo'shib yuborish, qo'shib olish, bo'lish, ajratib chiqarish, ixtiyoriy tugatish yoki faoliyatni to'xtatish jarayonlari." },
      { title: "Korporativ nizo", desc: "Yig'ilish qarorlarini haqiqiy emas deb topish, direktor harakatlari ustidan shikoyat, minoritar ishtirokchilar huquqlarini himoya qilish." },
      { title: "Soliq tekshiruvlarida hamrohlik", desc: "Tekshiruvga tayyorgarlik, hujjatlarni taqdim etish, dalolatnomaga e'tiroz va qo'shimcha tushuntirishlar berish." },
      { title: "Soliq qarori va jarimalar ustidan shikoyat", desc: "Qo'shimcha hisob-kitob, jarima, penya va bloklash choralarini ma'muriy yoki sud tartibida bekor qildirish." },
      { title: "Soliq risklarini baholash", desc: "Shartnomalar, hisob-kitoblar, QQS, foyda solig'i, agentlik to'lovlari va boshqa operatsiyalar bo'yicha risk xulosasi berish." },
      { title: "Litsenziya va ruxsatnomalar bilan bog'liq korporativ masalalar", desc: "Faoliyat turi uchun zarur ruxsatnomalarni olish, uzaytirish, to'xtatish yoki bekor qilish bilan bog'liq huquqiy ishlar." },
      { title: "M&A va due diligence", desc: "Kompaniya yoki aktiv sotib olishdan oldin korporativ, shartnomaviy, soliq va sud risklarini tekshirish." },
      { title: "Benefisiar va vakolat masalalari", desc: "Vakolatnoma, imzo huquqi, manfaatlar to'qnashuvi va mas'uliyatni taqsimlash bo'yicha hujjatlarni tartibga solish." },
      { title: "Korporativ va soliq komplayensi", desc: "Hujjat aylanishi, qaror qabul qilish tartibi va hisobot intizomini qonunchilikka moslashtirish." }
    ]
  },
  {
    id: '08',
    title: "Ma'muriy ishlar",
    icon: "fas fa-landmark",
    color: "#607d8b",
    normativ: "Ma'muriy sud ishlarini yuritish to'g'risidagi kodeks; Ma'muriy javobgarlik to'g'risidagi kodeks; sohaga oid maxsus qonunchilik.",
    qamrov: "Davlat organlari, mansabdor shaxslar va ma'muriy organlar qarorlari, harakatlari (harakatsizligi) hamda ma'muriy javobgarlik ishlari.",
    services: [
      { title: "Davlat organi qarori ustidan shikoyat", desc: "Hokimlik, kadastr, soliq, bojxona, adliya, litsenziya beruvchi organ va boshqa idoralar qarorlarini ma'muriy sudda bahslashish." },
      { title: "Harakat yoki harakatsizlikni noqonuniy deb topish", desc: "Arizani ko'rib chiqmaslik, javob bermaslik, xizmat ko'rsatishni cho'zish yoki vakolatdan chetga chiqish holatlariga e'tiroz bildirish." },
      { title: "Ro'yxatga olish va ruxsat berishni rad etish", desc: "Biznes, mulk, FHDYO, notarial, migratsiya yoki boshqa davlat xizmatlaridagi rad etishlarni qayta ko'rish." },
      { title: "Litsenziya va ruxsatnomalar", desc: "Faoliyat uchun litsenziyani to'xtatish, bekor qilish yoki bermaslik haqidagi qarorlar ustidan shikoyat qilish." },
      { title: "Ma'muriy jarima va sanksiyalar", desc: "Jarima, faoliyatni cheklash, olib qo'yish, vaqtincha to'xtatish yoki boshqa sanksiyalarni bekor qildirishga urinish." },
      { title: "Yo'l harakati va boshqa ma'muriy huquqbuzarlik ishlari", desc: "Yo'l harakati, savdo, ekologiya, sanitariya, migratsiya va boshqa sohalardagi bayonnoma hamda qarorlar bo'yicha himoya." },
      { title: "Kadastr, qurilish va buzish qarorlari", desc: "Buzdirish, noqonuniy qurilish, kadastr yozuvlari va yer ajratish bo'yicha ma'muriy qarorlarni bahslashish." },
      { title: "Davlat xaridi va nazorat organlari bilan bog'liq nizolar", desc: "Tekshiruv natijalari, ko'rsatmalar, cheklovlar va nazorat choralari yuzasidan huquqiy himoya." },
      { title: "Davlat xizmatlari bo'yicha majburiy harakatni talab qilish", desc: "Organ zimmasidagi ro'yxatdan o'tkazish, ma'lumotnoma berish yoki hujjatni rasmiylashtirish majburiyatini bajarishni so'rash." },
      { title: "Ma'muriy sudda vakillik", desc: "Da'vo, e'tiroz, iltimosnoma, dalil va sud majlislaridagi ishtirokni to'liq yuritish." },
      { title: "Apellyatsiya va kassatsiya", desc: "Ma'muriy sud qarorlaridan yuqori instansiyalarga shikoyat kiritish va ijro masalasini yuritish." },
      { title: "Sudgacha shikoyat va idoraviy tartib", desc: "Ayrim toifalarda avval yuqori organ yoki mansabdor shaxsga shikoyat kiritish talab etilsa, shu tartibni to'g'ri amalga oshirish." }
    ]
  },
  {
    id: '09',
    title: "Meros ishlari",
    icon: "fas fa-scroll",
    color: "#c9a84c",
    normativ: "Fuqarolik kodeksi (meros bo'limi); notariat va FPKga oid hujjatlar.",
    qamrov: "Vasiyatnoma, meros tarkibi, merosxo'rlar ulushi, notarial rad etish va merosni qabul qilish bilan bog'liq masalalar.",
    services: [
      { title: "Merosni qabul qilish va rasmiylashtirish", desc: "Notarius huzurida meros ishini ochish, zarur hujjatlarni yig'ish va huquqni rasmiylashtirish." },
      { title: "Merosga kirish muddatini tiklash", desc: "Muddat o'tkazib yuborilgan bo'lsa, uzrli sabablarni asoslab sud orqali muddatni tiklash." },
      { title: "Meros mulkini aniqlash", desc: "Qaysi aktivlar meros tarkibiga kirishini, ularning huquqiy holatini va qiymatini aniqlash." },
      { title: "Merosxo'rlar ulushini belgilash", desc: "Qonun bo'yicha va vasiyatnoma bo'yicha merosxo'rlar ulushlarini hisoblash hamda taqsimlash." },
      { title: "Vasiyatnomani tekshirish va bahslashish", desc: "Vasiyatnoma haqiqiyligi, majburiy ulush, qobiliyat va ta'sir ostida tuzilganlik masalalarini ko'tarish." },
      { title: "Majburiy ulushni himoya qilish", desc: "Voyaga yetmagan, mehnatga layoqatsiz yoki boshqa himoya qilinadigan merosxo'rlar huquqlarini ta'minlash." },
      { title: "Faktik qabul qilingan merosni tan oldirish", desc: "Shaxs amalda meros mol-mulkidan foydalangan, xarajat qilgan yoki saqlagan bo'lsa, shu faktni sud orqali tasdiqlash." },
      { title: "Notarius rad etishini bahslashish", desc: "Notarial harakatni amalga oshirishni rad etganlik ustidan shikoyat qilish va zarur hujjatlarni qayta ko'rib chiqish." },
      { title: "Meros bilan bog'liq qarz va majburiyatlar", desc: "Marhumning qarzlari, kreditlari, soliq majburiyatlari va merosxo'r javobgarligi doirasini aniqlash." },
      { title: "Meros tarkibidagi ko'chmas mulk va ulushlar", desc: "Uy, yer, ulush, MChJdagi ishtirok va aksiyalarni meros qilib o'tkazish bilan bog'liq huquqiy ishlar." },
      { title: "Chet el elementi mavjud meros", desc: "Chet elda joylashgan aktivlar yoki chet ellik merosxo'rlar ishtirokida hujjatlarni moslashtirish va tasdiqlash bo'yicha yo'l-yo'riq." },
      { title: "Meros bo'yicha sud vakilligi", desc: "Merosga oid da'vo arizalari, dalillar, apellyatsiya va ijro jarayonida to'liq vakillik." }
    ]
  },
  {
    id: '10',
    title: "Shartnomalar va yuridik xizmatlar",
    icon: "fas fa-handshake",
    color: "#00bcd4",
    normativ: "Fuqarolik kodeksi (majburiyatlar va shartnomalar); xo'jalik amaliyoti; Advokatura to'g'risidagi Qonun.",
    qamrov: "Shartnoma tuzish, ekspertiza, muzokara, komplayens va kundalik yuridik hamrohlik.",
    services: [
      { title: "Shartnoma loyihasini tuzish", desc: "Oldi-sotdi, yetkazib berish, pudrat, ijara, xizmat, qarz, kafillik, agentlik, NDA va boshqa shartnomalarni noldan yozish." },
      { title: "Amaldagi shartnomani huquqiy ekspertiza qilish", desc: "Tavakkalchilik, noaniq bandlar, jarima mexanizmi, bir tomonlama bekor qilish shartlari va javobgarlikni tekshirish." },
      { title: "Ikki tilda yoki xalqaro elementli shartnomalar", desc: "O'zbek, rus va ingliz tillaridagi loyihalarni mazmuniy moslashtirish, ustuvor matn va yurisdiksiya bandlarini ishlab chiqish." },
      { title: "Muzokara va kelishuv strategiyasi", desc: "Kontragent bilan narx, muddat, sifat, qabul qilish va to'lov mexanizmi bo'yicha huquqiy pozitsiyani tayyorlash." },
      { title: "Talabnoma va pretenziya ishlari", desc: "Shartnoma buzilganida sudgacha talabnoma, ogohlantirish, penya hisob-kitobi va yarashuv variantlarini tayyorlash." },
      { title: "Shartnomani o'zgartirish va bekor qilish", desc: "Qo'shimcha kelishuv, uzaytirish, novatsiya, qarzni boshqa shaxsga o'tkazish yoki bekor qilish bo'yicha hujjatlar tayyorlash." },
      { title: "Ta'minot instrumentlari", desc: "Garov, ipoteka, kafillik, zakalat, depozit, penalty va boshqa himoya mexanizmlarini huquqiy jihatdan to'g'ri joylashtirish." },
      { title: "Huquqiy xulosa va memorandum", desc: "Muayyan loyiha, tranzaksiya yoki nizo bo'yicha yozma legal opinion, risk memo yoki pozitsiya xatini tayyorlash." },
      { title: "Ichki siyosat va reglamentlar", desc: "Kompaniya uchun maxfiylik, hujjat aylanishi, kontragent tekshiruvi, vakolat va tasdiqlash tartiblarini ishlab chiqish." },
      { title: "Abonent yuridik xizmati", desc: "Biznesga doimiy maslahatchi sifatida kundalik savollar, shartnomalar va talabnomalarni operativ yuritish." },
      { title: "Due diligence va huquqiy audit", desc: "Tranzaksiyadan oldin hujjatlarni, sudlar, qarzdorlik, IP, soliq va korporativ risklarni tekshirish." },
      { title: "Sud uchun hujjatlar paketi", desc: "Da'vo, e'tiroz, iltimosnoma, tushuntirish va dalillarni shartnoma munosabatlaridan kelib chiqib tayyorlash." }
    ]
  },
  {
    id: '11',
    title: "Bank va qarzdorlik masalalari",
    icon: "fas fa-university",
    color: "#3f51b5",
    normativ: "Banklar va bank faoliyati to'g'risidagi Qonun; Fuqarolik kodeksi (qarz, kredit, bank hisobi, omonat, garov); To'lovga qobiliyatsizlik to'g'risidagi Qonun.",
    qamrov: "Kredit, qarz, bank xizmati, garov, restrukturizatsiya, undiruv va to'lovga qobiliyatsizlik bilan bog'liq ishlar.",
    services: [
      { title: "Kredit va qarz shartnomalari bo'yicha nizolar", desc: "Foiz stavkasi, muddat, ta'minot, muddatidan oldin undiruv va shartnoma bandlarini tahlil qilish." },
      { title: "Qarz undirish", desc: "Jismoniy va yuridik shaxslardan qarzdorlikni sudgacha va sud tartibida undirish strategiyasini ishlab chiqish." },
      { title: "Qarz restrukturizatsiyasi", desc: "To'lov jadvali, kechiktirish, foizlarni qayta hisoblash, kelishuv bitimi yoki qayta moliyalashtirish bo'yicha muzokara olib borish." },
      { title: "Kafillik va solidar javobgarlik", desc: "Kafilning javobgarligi, regress talabi va kredit bo'yicha bir nechta javobgar shaxslar o'rtasidagi hisob-kitoblarni hal qilish." },
      { title: "Garov va ipoteka predmetiga undiruv", desc: "Garovga qo'yilgan mol-mulkni sotish, undiruvga qarshi himoya yoki undiruvni qonuniy tartibda amalga oshirish." },
      { title: "Bank hisobvarag'i va operatsiyalar", desc: "Hisobni bloklash, to'lovni asossiz rad etish, akseptsiz yechib olish yoki xizmat ko'rsatish sifatiga oid nizolarni yuritish." },
      { title: "Bank omonati va pul mablag'lari", desc: "Omonatni qaytarish, foizlarni to'lash yoki bank xizmatlari bo'yicha shartnomaviy buzilishlarni bahslashish." },
      { title: "Mikroqarz va iste'mol krediti bo'yicha himoya", desc: "Jismoniy shaxslar uchun kredit yukini kamaytirish, noqonuniy jarima va ortiqcha foizlarni e'tiroz qilish." },
      { title: "MIB va undiruv jarayoni", desc: "Ijro hujjatlari, mol-mulkka taqiq, hisobdan undiruv va ijro harakatlari ustidan shikoyatlarni yuritish." },
      { title: "To'lovga qobiliyatsizlik va bankrotlik komponenti", desc: "Kreditor yoki qarzdor nomidan to'lovga qobiliyatsizlik ishini boshlash, talablarni reyestrga kiritish va tartib-taomillarda qatnashish." },
      { title: "Qarzni tasdiqlovchi hujjatlarni tayyorlash", desc: "Расписка, qarz shartnomasi, to'lov jadvali, kelishuv, garov hujjatlari va tasdiqlovchi aktlarni to'g'ri rasmiylashtirish." },
      { title: "Sud va muzokara kombinatsiyasi", desc: "Qarzni tezroq qaytarish uchun bir vaqtning o'zida talabnoma, muzokara va sud choralarini uyg'unlashtirish." }
    ]
  },
  {
    id: '12',
    title: "Intellektual mulk",
    icon: "fas fa-lightbulb",
    color: "#8bc34a",
    normativ: "Mualliflik huquqi va turdosh huquqlar to'g'risidagi Qonun; Tovar belgilari, xizmat ko'rsatish belgilari va kelib chiqqan joy nomlari to'g'risidagi Qonun; Ixtirolar, foydali modellar va sanoat namunalari to'g'risidagi Qonun.",
    qamrov: "Brend, mualliflik, patent, dasturiy ta'minot, know-how va tijorat sirlarini himoya qilish.",
    services: [
      { title: "Tovar belgisini ro'yxatdan o'tkazish", desc: "Belgi tanlash, o'xshashliklarni tekshirish, ariza tayyorlash va ekspertiza savollariga javob berish." },
      { title: "Belgi bo'yicha e'tiroz va bekor qilish", desc: "Oldingi huquq egasi sifatida e'tiroz bildirish yoki asossiz ro'yxatdan o'tkazilgan belgini bekor qildirish." },
      { title: "Mualliflik huquqini himoya qilish", desc: "Matn, dizayn, foto, video, musiqa, dasturiy ta'minot va boshqa asarlardan noqonuniy foydalanishni to'xtatish." },
      { title: "Patent va sanoat namunalari", desc: "Ixtiro, foydali model yoki sanoat namunasi bo'yicha huquqiy muhofaza olish va huquq doirasini aniqlash." },
      { title: "Litsenziya va franchayzing shartnomalari", desc: "IP obyektidan foydalanish huquqini berish, royalti, hudud, muddat va nazorat bandlarini ishlab chiqish." },
      { title: "Huquq buzilishiga qarshi da'vo", desc: "Kontrafakt mahsulot, plagiat, noqonuniy nusxa ko'chirish yoki brendga o'xshash belgidan foydalanishga qarshi choralar ko'rish." },
      { title: "Domen nomi va onlayn brend himoyasi", desc: "Domenni noqonuniy egallab olish, kiber-squatting yoki internet reklamasida brenddan noqonuniy foydalanishga e'tiroz bildirish." },
      { title: "Dasturiy ta'minot va IT huquqlari", desc: "Kodga bo'lgan huquq, buyurtma asosida yaratilgan mahsulot, xodim yaratgan IP va litsenziyalash masalalarini tartibga solish." },
      { title: "Tijorat siri va know-how", desc: "Maxfiylik rejimi, NDA, no-reuse bandlari va sir oshkor etilganda da'vo strategiyasini ishlab chiqish." },
      { title: "IP aktivlarini o'tkazish", desc: "Mualliflik yoki sanoat mulki huquqlarini sotish, o'tkazish, meros qoldirish yoki kompaniyaga kiritish bo'yicha hujjatlar tayyorlash." },
      { title: "Bojxona va kontrafaktga qarshi choralar", desc: "Kontrafakt mahsulotlar importi yoki savdosini to'xtatish uchun dalillar va murojaatlarni tayyorlash." },
      { title: "Sud va ekspertiza", desc: "Intellektual mulkka oid nizolarda ekspertiza tayinlash, dalillarni mustahkamlash va sudda huquq egasi manfaatlarini himoya qilish." }
    ]
  }
];

const UZ_SOURCES = [
  { label: "Advokatura to'g'risida", url: "https://lex.uz/uz/docs/-54503" },
  { label: "Fuqarolik protsessual kodeksi", url: "https://lex.uz/docs/-3517337" },
  { label: "Iqtisodiy protsessual kodeksi", url: "https://lex.uz/docs/-3523891" },
  { label: "Jinoyat-protsessual kodeksi", url: "https://lex.uz/docs/-111460" },
  { label: "Ma'muriy sud kodeksi", url: "https://lex.uz/docs/-3527353" },
  { label: "Fuqarolik kodeksi (I qism)", url: "https://lex.uz/docs/-111189" },
  { label: "Fuqarolik kodeksi (II qism)", url: "https://lex.uz/docs/-180552" },
  { label: "Oila kodeksi", url: "https://lex.uz/docs/-104720" },
  { label: "Mehnat kodeksi", url: "https://lex.uz/docs/-6257288" },
  { label: "Soliq kodeksi", url: "https://lex.uz/docs/-4674902" },
  { label: "MChJ to'g'risida", url: "https://lex.uz/docs/-22525" },
  { label: "Aksiyadorlik jamiyatlari", url: "https://lex.uz/docs/-2382409" },
  { label: "Banklar va bank faoliyati", url: "https://lex.uz/docs/-4581969" },
  { label: "To'lovga qobiliyatsizlik", url: "https://lex.uz/docs/-5957612" },
  { label: "Mualliflik huquqi", url: "https://lex.uz/docs/-1022944" },
  { label: "Tovar belgilari to'g'risida", url: "https://lex.uz/docs/-24925" },
  { label: "Ixtirolar to'g'risida", url: "https://lex.uz/uz/docs/-75913" },
  { label: "Oliy sud Plenumi — Intellektual mulk", url: "https://lex.uz/ru/docs/-6522606" }
];

// ─── UTILS ──────────────────────────────────────────────────

function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

function escHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function highlight(text, query) {
  if (!query) return escHtml(text);
  const safe = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return escHtml(text).replace(
    new RegExp(`(${safe})`, 'gi'),
    '<mark class="uzcat__hl">$1</mark>'
  );
}

// ─── CLASS ──────────────────────────────────────────────────

class UzCatalog {
  constructor() {
    this._isOpen = false;
    this._currentSection = 'overview';
    this._host = document.getElementById('uzCatalogModal');
    if (!this._host) return;
    this._buildDOM();
    this._bindEvents();
  }

  // ── Build full modal DOM ──
  _buildDOM() {
    this._host.innerHTML = `
      <div class="uzcat" id="uzCat" role="dialog" aria-modal="true" aria-label="O'zbekiston yuridik xizmatlari katalogi">

        <!-- HEADER -->
        <div class="uzcat__header">
          <div class="uzcat__header-left">
            <button class="uzcat__back" id="uzCatBack">
              <i class="fas fa-arrow-left"></i>
              <span>Orqaga</span>
            </button>
            <div class="uzcat__header-flag">
              <svg viewBox="0 0 90 60" xmlns="http://www.w3.org/2000/svg">
                <rect width="90" height="20" fill="#1EB2FE"/>
                <rect y="20" width="90" height="20" fill="#FFFFFF"/>
                <rect y="40" width="90" height="20" fill="#23B14D"/>
                <rect y="18.5" width="90" height="3" fill="#E8172B"/>
                <rect y="38.5" width="90" height="3" fill="#E8172B"/>
                <circle cx="17" cy="10" r="5.5" fill="white"/>
                <circle cx="19.5" cy="10" r="5.5" fill="#1EB2FE"/>
                <text x="25" y="13.5" font-size="4" fill="white" font-family="Arial">✦ ✦ ✦</text>
              </svg>
            </div>
            <span class="uzcat__header-label">O'zbekiston — Yuridik Xizmatlar Katalogi</span>
          </div>
          <div class="uzcat__header-right">
            <div class="uzcat__search-wrap">
              <i class="fas fa-search uzcat__search-icon"></i>
              <input class="uzcat__search" id="uzCatSearch" type="text" placeholder="Xizmatlarni qidiring...">
            </div>
            <button class="uzcat__close" id="uzCatClose" aria-label="Yopish" title="Yopish">&times;</button>
          </div>
        </div>

        <!-- BODY -->
        <div class="uzcat__body">

          <!-- SIDEBAR -->
          <aside class="uzcat__sidebar">
            <div class="uzcat__sidebar-inner" id="uzCatNav">
              <!-- Overview -->
              <button class="uzcat__nav-item uzcat--active" data-section="overview" style="--sec-color:#c9a84c">
                <span class="uzcat__nav-num">00</span>
                <span class="uzcat__nav-icon"><i class="fas fa-th-list"></i></span>
                <span class="uzcat__nav-label">Umumiy ko'rinish</span>
              </button>
              <div class="uzcat__nav-divider"></div>
              <div class="uzcat__nav-group-label">Yo'nalishlar</div>
              ${UZ_SECTIONS.map(s => `
              <button class="uzcat__nav-item" data-section="${s.id}" style="--sec-color:${s.color}">
                <span class="uzcat__nav-num">${s.id}</span>
                <span class="uzcat__nav-icon"><i class="${s.icon}"></i></span>
                <span class="uzcat__nav-label">${escHtml(s.title)}</span>
                <span class="uzcat__nav-count">12</span>
              </button>`).join('')}
            </div>
          </aside>

          <!-- CONTENT -->
          <main class="uzcat__content" id="uzCatContent">

            <!-- OVERVIEW PANEL -->
            <div class="uzcat__panel uzcat--active" data-panel="overview">
              <div class="uzcat__overview">

                <div class="uzcat__ov-hero">
                  <div class="uzcat__ov-flag-wrap">
                    <svg class="uzcat__ov-flag" viewBox="0 0 90 60" xmlns="http://www.w3.org/2000/svg">
                      <rect width="90" height="20" fill="#1EB2FE"/>
                      <rect y="20" width="90" height="20" fill="#FFFFFF"/>
                      <rect y="40" width="90" height="20" fill="#23B14D"/>
                      <rect y="18.5" width="90" height="3" fill="#E8172B"/>
                      <rect y="38.5" width="90" height="3" fill="#E8172B"/>
                      <circle cx="17" cy="10" r="5.5" fill="white"/>
                      <circle cx="19.5" cy="10" r="5.5" fill="#1EB2FE"/>
                      <text x="25" y="13.5" font-size="4" fill="white" font-family="Arial">✦ ✦ ✦</text>
                    </svg>
                  </div>
                  <div class="uzcat__ov-badge"><i class="fas fa-balance-scale"></i> Advokatlik xizmatlari katalogi</div>
                  <h1 class="uzcat__ov-title">O'zbekistonda advokatlik xizmatlari katalogi</h1>
                  <p class="uzcat__ov-sub">Fuqarolar va biznes uchun amaliy yo'nalishlar, ish turlari va advokat bajaradigan vazifalar<br><small>Holat: 2026-yil aprel holatiga ko'ra amaldagi ochiq rasmiy manbalar asosida tayyorlandi</small></p>
                  <div class="uzcat__ov-line"></div>
                </div>

                <div class="uzcat__ov-gives">
                  <div class="uzcat__ov-give">
                    <div class="uzcat__ov-give-icon"><i class="fas fa-list-ul"></i></div>
                    <div class="uzcat__ov-give-text">Sayt menyusi, xizmatlar sahifasi yoki tijoriy taklif uchun tayyor, amaliy xizmatlar ro'yxati.</div>
                  </div>
                  <div class="uzcat__ov-give">
                    <div class="uzcat__ov-give-icon"><i class="fas fa-tasks"></i></div>
                    <div class="uzcat__ov-give-text">Har bir yo'nalish bo'yicha advokat amalda bajaradigan ishlar qisqa va aniq bayon qilingan.</div>
                  </div>
                  <div class="uzcat__ov-give">
                    <div class="uzcat__ov-give-icon"><i class="fas fa-book"></i></div>
                    <div class="uzcat__ov-give-text">Ro'yxat normativ tayanchga tayanadi, biroq har bir konkret ishda sudlovga taalluqlilik va dalillar alohida baholanadi.</div>
                  </div>
                </div>

                <div class="uzcat__ov-sections-label">12 ta yo'nalish</div>
                <div class="uzcat__ov-grid" id="uzCatOvGrid"></div>

                <div class="uzcat__ov-note">
                  <strong>Eslatma:</strong> Ayrim masalalar bir vaqtning o'zida bir nechta yo'nalishga kirishi mumkin. Masalan, ko'chmas mulk nizosi fuqarolik, iqtisodiy yoki ma'muriy sudlov elementlarini birlashtirishi ehtimol.
                </div>

                <div class="uzcat__sources-label">Foydalanilgan rasmiy manbalar</div>
                <div class="uzcat__sources-grid">
                  ${UZ_SOURCES.map(s => `
                  <a class="uzcat__source-link" href="${s.url}" target="_blank" rel="noopener noreferrer">
                    <i class="fas fa-external-link-alt"></i>
                    <span>${escHtml(s.label)}</span>
                  </a>`).join('')}
                </div>

              </div>
            </div>

            <!-- SECTION PANELS (injected below) -->
            <div id="uzCatSections"></div>

          </main>
        </div>
      </div>`;

    this._el = document.getElementById('uzCat');
    this._renderOverviewCards();
    this._renderSectionPanels();
  }

  // ── Render overview grid ──
  _renderOverviewCards() {
    const grid = document.getElementById('uzCatOvGrid');
    if (!grid) return;
    grid.innerHTML = UZ_SECTIONS.map(s => `
      <button class="uzcat__ov-card" data-goto="${s.id}" style="--sec-color:${s.color}">
        <span class="uzcat__ovc-icon"><i class="${s.icon}"></i></span>
        <span class="uzcat__ovc-num">${s.id} / 12</span>
        <span class="uzcat__ovc-title">${escHtml(s.title)}</span>
        <span class="uzcat__ovc-count"><i class="fas fa-check-circle"></i> 12 xizmat <i class="fas fa-arrow-right uzcat__ovc-arrow"></i></span>
      </button>`).join('');
  }

  // ── Render all section panels ──
  _renderSectionPanels() {
    const container = document.getElementById('uzCatSections');
    if (!container) return;
    container.innerHTML = UZ_SECTIONS.map((s, idx) => {
      const prev = UZ_SECTIONS[idx - 1];
      const next = UZ_SECTIONS[idx + 1];
      return `
        <div class="uzcat__panel" data-panel="${s.id}">
          <div class="uzcat__section" style="--sec-color:${s.color}">

            <div class="uzcat__sec-hd">
              <div class="uzcat__sec-hd-icon"><i class="${s.icon}"></i></div>
              <div class="uzcat__sec-hd-body">
                <div class="uzcat__sec-hd-num">Yo'nalish ${s.id} / 12</div>
                <h2 class="uzcat__sec-hd-title">${escHtml(s.title)}</h2>
                <div class="uzcat__sec-hd-tags">
                  <span class="uzcat__sec-tag">12 xizmat</span>
                  <span class="uzcat__sec-tag">O'zbekiston, 2026</span>
                </div>
              </div>
            </div>

            <div class="uzcat__meta-row">
              <div class="uzcat__meta-box">
                <div class="uzcat__meta-box-lbl"><i class="fas fa-book-open"></i> Normativ tayanch</div>
                <div class="uzcat__meta-box-val">${escHtml(s.normativ)}</div>
              </div>
              <div class="uzcat__meta-box">
                <div class="uzcat__meta-box-lbl"><i class="fas fa-expand-arrows-alt"></i> Qamrov</div>
                <div class="uzcat__meta-box-val">${escHtml(s.qamrov)}</div>
              </div>
            </div>

            <div class="uzcat__svc-label">Xizmatlar katalogi</div>
            <div class="uzcat__svc-grid">
              ${s.services.map((svc, i) => `
              <div class="uzcat__svc-card" style="--sec-color:${s.color}">
                <div class="uzcat__svc-n">${String(i + 1).padStart(2, '0')}</div>
                <h3 class="uzcat__svc-title">${escHtml(svc.title)}</h3>
                <p class="uzcat__svc-desc">${escHtml(svc.desc)}</p>
                <div class="uzcat__svc-bar"></div>
              </div>`).join('')}
            </div>

            <div class="uzcat__sec-nav">
              <button class="uzcat__sec-nav-btn" data-goto="${prev ? prev.id : ''}" ${!prev ? 'disabled' : ''}>
                <i class="fas fa-arrow-left"></i> ${prev ? escHtml(prev.title) : 'Avvalgi yo\'q'}
              </button>
              <span class="uzcat__sec-nav-pos">${s.id} / 12</span>
              <button class="uzcat__sec-nav-btn" data-goto="${next ? next.id : ''}" ${!next ? 'disabled' : ''}>
                ${next ? escHtml(next.title) : 'Keyingisi yo\'q'} <i class="fas fa-arrow-right"></i>
              </button>
            </div>

          </div>
        </div>`;
    }).join('');
  }

  // ── Open / Close ──
  open() {
    this._isOpen = true;
    this._el.classList.add('uzcat--open');
    document.body.style.overflow = 'hidden';
    // Reset to overview
    this._navigateTo('overview');
    // Clear search
    const inp = document.getElementById('uzCatSearch');
    if (inp) inp.value = '';
    this._clearSearch();
  }

  close() {
    this._isOpen = false;
    this._el.classList.remove('uzcat--open');
    document.body.style.overflow = '';
  }

  // ── Navigate between sections ──
  _navigateTo(id) {
    this._currentSection = id;

    // Update nav active state
    this._el.querySelectorAll('.uzcat__nav-item').forEach(btn => {
      btn.classList.toggle('uzcat--active', btn.dataset.section === id);
    });

    // Show/hide panels
    this._el.querySelectorAll('.uzcat__panel').forEach(panel => {
      panel.classList.toggle('uzcat--active', panel.dataset.panel === id);
    });

    // Scroll content to top
    const content = document.getElementById('uzCatContent');
    if (content) content.scrollTop = 0;
  }

  // ── Search ──
  _clearSearch() {
    this._el.querySelectorAll('.uzcat__svc-card').forEach(card => {
      card.classList.remove('uzcat__svc-card--hidden');
      // Restore original text (re-render titles/descs without highlights)
      const titleEl = card.querySelector('.uzcat__svc-title');
      const descEl  = card.querySelector('.uzcat__svc-desc');
      if (titleEl) titleEl.innerHTML = escHtml(titleEl.textContent);
      if (descEl)  descEl.innerHTML  = escHtml(descEl.textContent);
    });
    // Remove any no-results message
    this._el.querySelectorAll('.uzcat__no-results').forEach(el => el.remove());
  }

  _handleSearch(raw) {
    const q = raw.trim().toLowerCase();
    if (!q) {
      this._clearSearch();
      return;
    }

    let firstMatch = null;

    this._el.querySelectorAll('.uzcat__svc-card').forEach(card => {
      const titleEl = card.querySelector('.uzcat__svc-title');
      const descEl  = card.querySelector('.uzcat__svc-desc');
      const titleTxt = titleEl ? titleEl.textContent : '';
      const descTxt  = descEl  ? descEl.textContent  : '';
      const matches = titleTxt.toLowerCase().includes(q) || descTxt.toLowerCase().includes(q);

      card.classList.toggle('uzcat__svc-card--hidden', !matches);

      if (matches) {
        if (titleEl) titleEl.innerHTML = highlight(titleTxt, q);
        if (descEl)  descEl.innerHTML  = highlight(descTxt,  q);
        if (!firstMatch) {
          const panel = card.closest('.uzcat__panel');
          if (panel) firstMatch = panel.dataset.panel;
        }
      } else {
        if (titleEl) titleEl.innerHTML = escHtml(titleTxt);
        if (descEl)  descEl.innerHTML  = escHtml(descTxt);
      }
    });

    if (firstMatch) {
      this._navigateTo(firstMatch);
    } else {
      this._navigateTo('overview');
    }
  }

  // ── Event wiring ──
  _bindEvents() {
    // Close button
    document.getElementById('uzCatClose')?.addEventListener('click', () => this.close());
    document.getElementById('uzCatBack')?.addEventListener('click',  () => this.close());

    // Escape key
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && this._isOpen) this.close();
    });

    // Sidebar nav
    document.getElementById('uzCatNav')?.addEventListener('click', e => {
      const btn = e.target.closest('.uzcat__nav-item');
      if (btn?.dataset.section) this._navigateTo(btn.dataset.section);
    });

    // Overview cards
    document.getElementById('uzCatOvGrid')?.addEventListener('click', e => {
      const card = e.target.closest('.uzcat__ov-card');
      if (card?.dataset.goto) this._navigateTo(card.dataset.goto);
    });

    // Prev/next nav inside sections
    document.getElementById('uzCatSections')?.addEventListener('click', e => {
      const btn = e.target.closest('.uzcat__sec-nav-btn');
      if (btn && !btn.disabled && btn.dataset.goto) this._navigateTo(btn.dataset.goto);
    });

    // Search
    const searchInput = document.getElementById('uzCatSearch');
    if (searchInput) {
      const debouncedSearch = debounce(v => this._handleSearch(v), 260);
      searchInput.addEventListener('input', e => debouncedSearch(e.target.value));
    }
  }
}

// ─── INIT ────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  window.uzCatalog = new UzCatalog();

  // Attach click to Uzbekistan flag
  const uzFlag = document.querySelector('.flag-item--uz');
  if (uzFlag) {
    uzFlag.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      window.uzCatalog.open();
    });
    // Add cursor pointer hint
    uzFlag.style.cursor = 'pointer';
  }
});
