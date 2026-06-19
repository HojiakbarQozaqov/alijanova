/* =====================================================================
   Daria Alijonova — 3 tilli (UZ / RU / EN) tarjima dvigateli
   Matnlar o'zbekcha manba matni bo'yicha lug'atdan almashtiriladi.
   HTML tuzilishi o'zgarmaydi — faqat matn tugunlari yangilanadi.
   ===================================================================== */
(function () {
  "use strict";

  // Lug'at: o'zbekcha (manba) -> { ru, en }
  var T = {
    /* ---- Preloader / Quick guide ---- */
    "Huquqshunoslik bo'yicha advakat": { ru: "Адвокат по юридическим вопросам", en: "Attorney at Law" },
    "Huquqshunoslik bo'yicha advokat": { ru: "Адвокат по юридическим вопросам", en: "Attorney at Law" },
    "Tezkor Qo'llanma": { ru: "Быстрый гид", en: "Quick Guide" },
    "Tezkor qo'llanma": { ru: "Быстрый гид", en: "Quick Guide" },
    "Daria Alijonova O'zbekistondagi eng yaxshi advokatlar qatoriga kiradi. Bizning nomimizning o'zi sug'urta kompaniyalarini qo'rqitadi. Biz qonunni yaxshi ko'ramiz, qonunni o'rgatamiz!": { ru: "Дария Алиджонова входит в число лучших адвокатов Узбекистана. Само наше имя пугает страховые компании. Мы любим закон и обучаем закону!", en: "Daria Alijonova is among the best attorneys in Uzbekistan. Our very name strikes fear into insurance companies. We love the law, and we teach the law!" },
    "Muhim Faktlar - Shaxsiy Jarohatlar Bo'yicha Advokat": { ru: "Важные факты — адвокат по личным травмам", en: "Key Facts — Personal Injury Attorney" },
    "Shimoliy Alabama avtohalokatlari bo'yicha mutaxassislar": { ru: "Специалисты по ДТП в Северной Алабаме", en: "Specialists in North Alabama auto accidents" },
    "Biz mijozlarimiz uchun yuzlab millionlarni qaytarib oldik": { ru: "Мы вернули нашим клиентам сотни миллионов", en: "We have recovered hundreds of millions for our clients" },
    "O'rtacha hisobda biz boshqa advokatlarga qaraganda 6-7 baravar ko'proq undiramiz": { ru: "В среднем мы взыскиваем в 6–7 раз больше, чем другие адвокаты", en: "On average we recover 6–7 times more than other attorneys" },
    "Siz bevosita hamkor advokat bilan ishlaysiz": { ru: "Вы работаете напрямую с адвокатом-партнёром", en: "You work directly with a partner attorney" },
    "Bepul maslahatlar": { ru: "Бесплатные консультации", en: "Free consultations" },
    "Cho'ntakdan to'lov yo'q": { ru: "Никаких выплат из своего кармана", en: "No out-of-pocket costs" },
    "Faqat yutsangiz to'lang": { ru: "Платите только если выиграете", en: "Pay only if you win" },
    "Mijoz har doim advokatdan ko'proq narsani oladi": { ru: "Клиент всегда получает больше адвоката", en: "The client always receives more than the attorney" },
    "Biz Bilan Bog'lanish": { ru: "Свяжитесь с нами", en: "Contact Us" },
    "To'liq Ism": { ru: "Полное имя", en: "Full Name" },
    "Telefon": { ru: "Телефон", en: "Phone" },
    "Elektron Pochta": { ru: "Электронная почта", en: "Email" },
    "Yuborish →": { ru: "Отправить →", en: "Send →" },

    /* ---- Util bar ---- */
    "Chat": { ru: "Чат", en: "Chat" },
    "Qidiruv": { ru: "Поиск", en: "Search" },
    "Admin": { ru: "Админ", en: "Admin" },
    "Admin panel": { ru: "Админ-панель", en: "Admin panel" },

    /* ---- Nav ---- */
    "Shaxsiy ishlar": { ru: "Личные травмы", en: "Personal Injury" },
    "O'zbekiston": { ru: "Узбекистан", en: "Uzbekistan" },
    "Turkiya": { ru: "Турция", en: "Turkey" },
    "Ozarbayjon": { ru: "Азербайджан", en: "Azerbaijan" },
    "Firma": { ru: "Фирма", en: "The Firm" },
    "Ma'lumotlar": { ru: "Информация", en: "Resources" },
    "Yangiliklar": { ru: "Новости", en: "News" },
    "Haqida": { ru: "О нас", en: "About" },
    "Huquq amaliyoti": { ru: "Практика", en: "Practice Areas" },
    "Ko'p so'raladigan savollar": { ru: "Часто задаваемые вопросы", en: "Frequently Asked Questions" },
    "Huquqiy manbalar": { ru: "Правовые ресурсы", en: "Legal Resources" },
    "Ofislar": { ru: "Офисы", en: "Offices" },
    "Barcha ofislar": { ru: "Все офисы", en: "All Offices" },
    "Bog'lanish": { ru: "Контакты", en: "Contact" },
    "Guvohliklar": { ru: "Отзывы", en: "Testimonials" },
    "Tarmoqlar": { ru: "Индустрии", en: "Industries" },
    "Afzalliklar": { ru: "Преимущества", en: "Advantages" },

    /* ---- Industries / Tarmoqlar ---- */
    "Sohaviy ekspertiza": { ru: "Отраслевая экспертиза", en: "Industry Expertise" },
    "Iqtisodiyotning turli tarmoqlaridagi biznes-jarayonlarni chuqur tushunishni namoyish etadigan sohaviy ekspertiza.": { ru: "Отраслевая экспертиза, демонстрирующая глубокое понимание бизнес-процессов в различных секторах экономики.", en: "Industry expertise demonstrating a deep understanding of business processes across various sectors of the economy." },
    "Energetika va Tabiiy resurslar": { ru: "Энергетика и Природные ресурсы", en: "Energy & Natural Resources" },
    "Neft, gaz, kon-qazib olish sanoati va qayta tiklanadigan energiya manbalari.": { ru: "Нефть, газ, горнодобывающая промышленность и возобновляемые источники энергии.", en: "Oil, gas, mining and renewable energy sources." },
    "Qurilish va Ko'chmas mulk": { ru: "Строительство и Недвижимость", en: "Construction & Real Estate" },
    "Arxitektura, development va tijorat ko'chmas mulkini boshqarish.": { ru: "Архитектура, девелопмент и управление коммерческой недвижимостью.", en: "Architecture, development and commercial real estate management." },
    "Texnologiyalar, Media va Telekom (TMT)": { ru: "Технологии, Медиа и Телеком (TMT)", en: "Technology, Media & Telecom (TMT)" },
    "IT-industriya, sun'iy intellekt, ijtimoiy media va kibersport.": { ru: "ИТ-индустрия, искусственный интеллект, социальные медиа и киберспорт.", en: "IT industry, artificial intelligence, social media and esports." },
    "Farmatsevtika va Sog'liqni saqlash (Life Sciences)": { ru: "Фармацевтика и Здравоохранение (Life Sciences)", en: "Pharmaceuticals & Healthcare (Life Sciences)" },
    "Dori vositalari, tibbiy buyumlar va biotexnologiyalar bozorini huquqiy tartibga solish.": { ru: "Правовое регулирование рынков лекарств, медицинских изделий и биотехнологий.", en: "Legal regulation of markets for medicines, medical devices and biotechnology." },
    "Bank sektori va Investitsiyalar": { ru: "Банковский сектор и Инвестиции", en: "Banking & Investments" },
    "Raqamli moliya, Private Equity va venchur kapitali.": { ru: "Цифровые финансы, Private Equity и венчурный капитал.", en: "Digital finance, Private Equity and venture capital." },
    "Transport, Logistika va Kosmos": { ru: "Транспорт, Логистика и Космос", en: "Transport, Logistics & Space" },
    "Aviatsiya, dengiz huquqi va kosmik dasturlar.": { ru: "Авиация, морское право и космические программы.", en: "Aviation, maritime law and space programs." },
    "Iste'mol tovarlari va Riteyl": { ru: "Потребительские товары и Ритейл", en: "Consumer Goods & Retail" },
    "Chakana savdo, moda (Fashion) va lyuks brendlar.": { ru: "Розничная торговля, мода (Fashion) и люксовые бренды.", en: "Retail, fashion and luxury brands." },
    "San'at va Madaniyat": { ru: "Искусство и Культура", en: "Art & Culture" },
    "San'at asarlari bilan bog'liq bitimlarni yuridik qo'llab-quvvatlash va madaniy institutsiyalar manfaatlarini ifodalash.": { ru: "Юридическое сопровождение сделок с предметами искусства и представление интересов культурных институций.", en: "Legal support for art transactions and representation of cultural institutions' interests." },
    "Agrobiznes va Oziq-ovqat sanoati": { ru: "Агробизнес и Пищевая промышленность", en: "Agribusiness & Food Industry" },
    "Oziq-ovqat xavfsizligi, qishloq xo'jaligi mahsulotlari eksporti va agrotexnologiyalar.": { ru: "Продовольственная безопасность, экспорт сельхозпродукции и агротехнологии.", en: "Food security, agricultural export and agritech." },

    /* ---- Advantages / Afzalliklar ---- */
    "Nega aynan bizni tanlashadi": { ru: "Почему выбирают нас", en: "Why Choose Us" },
    "Bizning afzalliklarimiz": { ru: "Наши преимущества", en: "Our Advantages" },
    "Mijozning barcha ehtiyojlarini qoplaydigan to'rtta noyob ustunlik.": { ru: "Четыре уникальных преимущества, закрывающих все потребности клиента.", en: "Four unique advantages that cover every client need." },
    "Sud vertikali": { ru: "Судебная вертикаль", en: "Judicial Vertical" },
    "Adolat tizimining ishini \"ichkaridan\" tushunish.": { ru: "Понимание работы правосудия «изнутри».", en: "Understanding how the justice system works from the inside." },
    "Turkiy ko'prik": { ru: "Тюркский мост", en: "Turkic Bridge" },
    "O'zbekiston, Turkiya va Ozarbayjon yurisdiksiyalarining noyob integratsiyasi.": { ru: "Уникальная интеграция юрисдикций Узбекистана, Турции и Азербайджана.", en: "A unique integration of the jurisdictions of Uzbekistan, Turkey and Azerbaijan." },
    "Ko'p tillilik tamoyili": { ru: "Принцип многоязычности", en: "Multilingual Principle" },
    "O'zbek, rus, ingliz va turk tillarida konsultatsiyalar.": { ru: "Консультации на узбекском, русском, английском и турецком языках.", en: "Consultations in Uzbek, Russian, English and Turkish." },
    "Maxfiylik": { ru: "Конфиденциальность", en: "Confidentiality" },
    "Yopiq hamjamiyat formati ma'lumotlar xavfsizligini elita Shveytsariya bankchiligi darajasida kafolatlaydi.": { ru: "Закрытый формат сообщества гарантирует безопасность информации на уровне элитного швейцарского банкинга.", en: "The closed community format guarantees information security at the level of elite Swiss banking." },
    "Bepul konsultatsiya | G'alaba qozongunimizcha hech qanday to'lov yo'q": { ru: "Бесплатная консультация | Никакой оплаты, пока мы не выиграем", en: "Free consultation | No fee until we win" },

    /* ---- Mega menu content is maintained directly in index.html from the Uzbek DOCX source files. ---- */

    /* ---- Mobile menu ---- */
    "Shaxsiy jarohat": { ru: "Личные травмы", en: "Personal Injury" },
    "Mijozlar fikri": { ru: "Отзывы клиентов", en: "Client Reviews" },
    "Bepul konsultatsiya | G'alaba qozonguncha to'lov yo'q": { ru: "Бесплатная консультация | Оплата только после победы", en: "Free consultation | No fee until we win" },

    /* ---- Hero ---- */
    "Shaxsiy jarohatlar bo'yicha advokat": { ru: "Адвокат по личным травмам", en: "Personal Injury Attorney" },
    "O'zbekiston Respublikasi": { ru: "Республика Узбекистан", en: "Republic of Uzbekistan" },
    "Daria Alijonova O'zbekistondagi ko'zga ko'ringan hamda tinimsiz kurashadigan tajribali sud advokati.": { ru: "Дария Алиджонова — известный и неустанно борющийся опытный судебный адвокат Узбекистана.", en: "Daria Alijonova is a prominent and relentless trial attorney in Uzbekistan." },
    "Batafsil": { ru: "Подробнее", en: "Learn More" },

    /* ---- Stat strip (split by <br>) ---- */
    "Yillik umumiy": { ru: "Общий", en: "Total" },
    "tajriba": { ru: "стаж", en: "experience" },
    "Mijozlar uchun": { ru: "Клиентам", en: "Recovered for" },
    "qaytarib olingan": { ru: "возвращено", en: "clients" },
    "Ko'rib chiqilgan": { ru: "Рассмотренных", en: "Cases" },
    "ishlar": { ru: "дел", en: "handled" },
    "G'alaba qozonmasak —": { ru: "Не выиграем —", en: "No win —" },
    "to'lov yo'q": { ru: "оплаты нет", en: "no fee" },

    /* ---- Practice areas ---- */
    "Biz nima bilan shug'ullanamiz": { ru: "Чем мы занимаемся", en: "What We Do" },
    "Shaxsiy jarohatlar bo'yicha amaliyot sohalari": { ru: "Области практики по личным травмам", en: "Personal Injury Practice Areas" },
    "Daria Alijonova O'zbekiston bo'ylab jabrlangan jabrlanuvchilarni himoya qiladi.": { ru: "Дария Алиджонова защищает пострадавших по всему Узбекистану.", en: "Daria Alijonova defends injured victims across Uzbekistan." },
    "Nohaq o'lim": { ru: "Противоправное причинение смерти", en: "Wrongful Death" },
    "Boshqaning beparvoligi tufayli yaqinni yo'qotish vayron qiluvchi. Biz motam bosgan oilalar uchun adolat va maksimal tovon talabida kurashemiz.": { ru: "Потеря близкого из-за чужой халатности разрушительна. Мы боремся за справедливость и максимальную компенсацию для скорбящих семей.", en: "Losing a loved one to another's negligence is devastating. We fight for justice and maximum compensation for grieving families." },
    "Ish joyida jarohat olgan bo'lsangiz, faqat ishchi kompensatsiyasidan ko'ra ko'proq narsaga haqingiz bo'lishi mumkin. Sog'ayish uchun barcha yo'llarni ko'rib chiqamiz.": { ru: "Если вы получили травму на работе, вы можете иметь право на большее, чем просто компенсация работнику. Мы рассмотрим все пути возмещения.", en: "If you were injured at work, you may be entitled to more than just workers' compensation. We explore every avenue of recovery." },

    /* ---- The firm ---- */
    "O'zbekiston Respublikasi huquqshunoslik bo'yicha advakat": { ru: "Адвокат по юридическим вопросам в Республике Узбекистан", en: "Attorney at Law in the Republic of Uzbekistan" },
    "Biz o'nlab yillik sud tajribasini mijozga birinchi o'rinda turadigan yondashuv bilan birlashtiramiz. Sug'urta kompaniyalari bizning obro'imizni bilishadi va ular biz g'alaba qozonish uchun ishlarni sudga berishga tayyor ekanligimizni bilishadi.": { ru: "Мы сочетаем десятилетия судебного опыта с подходом, ставящим клиента на первое место. Страховые компании знают нашу репутацию и знают, что мы готовы довести дело до суда ради победы.", en: "We combine decades of trial experience with a client-first approach. Insurance companies know our reputation and know we are ready to take cases to court to win." },
    "Agressiv sud advokatlari": { ru: "Напористые судебные адвокаты", en: "Aggressive Trial Attorneys" },
    "Biz har bir ishni sudga boradigandek tayyorlaymiz — chunki aynan shu tayyorgarlik natijaga olib keladi, xoh sud zalida, xoh tashqarisida.": { ru: "Мы готовим каждое дело так, будто оно дойдёт до суда — потому что именно такая подготовка приносит результат, в зале суда или вне его.", en: "We prepare every case as if it will go to trial — because that preparation is what delivers results, whether in the courtroom or out of it." },
    "Agar biz yutmasak, to'lovlar yo'q": { ru: "Если мы не выиграем — вы не платите", en: "If We Don't Win, You Don't Pay" },
    "Agar biz siz uchun kompensatsiya undirmasak, siz hech narsa to'lamaysiz. Sizga loyiq yordamni olishda hech qanday moliyaviy xavf yo'q.": { ru: "Если мы не взыщем для вас компенсацию, вы не платите ничего. Никакого финансового риска в получении заслуженной помощи.", en: "If we don't recover compensation for you, you pay nothing. There is no financial risk in getting the help you deserve." },
    "Mahalliy bilimlar": { ru: "Знание местных условий", en: "Local Knowledge" },
    "O'zbekiston Respublikasida mahalliy sudlar, sudyalar va sug'urta bo'yicha mutaxassislarni tushunishimizni anglatadi - bu sizga haqiqiy ustunlik beradi.": { ru: "Это означает, что мы понимаем местные суды, судей и страховых специалистов в Республике Узбекистан — и это даёт вам реальное преимущество.", en: "It means we understand the local courts, judges and insurance specialists in the Republic of Uzbekistan — giving you a real advantage." },
    "To'g'ridan-to'g'ri advokatga kirish": { ru: "Прямой доступ к адвокату", en: "Direct Access to Your Attorney" },
    "Siz to'g'ridan-to'g'ri Joel va Tom bilan ishlaysiz — ishni yuridik yordamchilarga topshirib qo'ymaysiz. Sizning ishingiz munosib shaxsiy e'tiborga sazovor bo'ladi.": { ru: "Вы работаете напрямую с Жоэлем и Томом — дело не передаётся помощникам юриста. Ваше дело получает заслуженное личное внимание.", en: "You work directly with Joel and Tom — your case is not handed off to paralegals. Your case receives the personal attention it deserves." },
    "Bepul konsultatsiya": { ru: "Бесплатная консультация", en: "Free Consultation" },
    "Ishingiz haqida aytib bering": { ru: "Расскажите о вашем деле", en: "Tell Us About Your Case" },
    "Bugun bepul va majburiyatsiz ish baholashga murojaat qiling. Hech qanday xavf yo'q, va siz katta tovonga haqli bo'lishingiz mumkin.": { ru: "Обратитесь сегодня за бесплатной и ни к чему не обязывающей оценкой дела. Никакого риска, и вы можете иметь право на крупную компенсацию.", en: "Request a free, no-obligation case evaluation today. There is no risk, and you may be entitled to significant compensation." },
    "Ismi": { ru: "Имя", en: "First Name" },
    "Ism...": { ru: "Имя...", en: "First name..." },
    "Familyasi": { ru: "Фамилия", en: "Last Name" },
    "Familya...": { ru: "Фамилия...", en: "Last name..." },
    "Telefon raqami": { ru: "Номер телефона", en: "Phone Number" },
    "Yo'nalish turlarini tanlang...": { ru: "Выберите вид дела...", en: "Select case type..." },
    "Yo'nalish turi": { ru: "Вид дела", en: "Case type" },
    "Boshqa": { ru: "Другое", en: "Other" },
    "Bepul konsultatsiyamni oling": { ru: "Получить бесплатную консультацию", en: "Get My Free Consultation" },

    /* ---- Team ---- */
    "Bizning jamoa": { ru: "Наша команда", en: "Our Team" },
    "Bizning xodimlar": { ru: "Наши сотрудники", en: "Our Staff" },
    "Tajribali va malakali mutaxassislarimiz sizga eng yaxshi xizmat ko'rsatishga tayyor": { ru: "Наши опытные и квалифицированные специалисты готовы оказать вам лучший сервис", en: "Our experienced and qualified specialists are ready to give you the best service" },
    "Bizning Jamoamiz": { ru: "Наша команда", en: "Our Team" },
    "Ikki kuchning": { ru: "Синергия двух", en: "A synergy of two" },
    "sinergiyasi": { ru: "сил", en: "forces" },
    "Bizning Jamoamiz — ikkita kuchli funksiyaning sinergiyasidir.": { ru: "Наша команда — это синергия двух мощных функций:", en: "Our Team is the synergy of two powerful functions:" },
    "Milliy Elita": { ru: "Национальная элита", en: "National Elite" },
    "O'zbekistonning benuqson obro'ga ega va mahalliy xususiyatlarni chuqur biladigan eng yaxshi advokatlari.": { ru: "Лучшие адвокаты Узбекистана с безупречной репутацией и глубоким знанием локальной специфики.", en: "The best attorneys of Uzbekistan with an impeccable reputation and deep knowledge of local specifics." },
    "Xalqaro Ekspertlar Kengashi": { ru: "Международный совет экспертов", en: "International Council of Experts" },
    "Mijozlarimiz manfaatlarini global himoya qilishni ta'minlash uchun portfellari bizning platformamizga integratsiyalashgan Turkiya va Ozarbayjonning yetakchi yuridik kompaniyalari.": { ru: "Ведущие юридические компании из Турции и Азербайджана, чьи портфолио интегрированы в нашу платформу для обеспечения глобальной защиты интересов наших клиентов.", en: "Leading legal companies from Turkey and Azerbaijan whose portfolios are integrated into our platform to ensure global protection of our clients' interests." },
    "Biz har bir top advokat o'z portfelini sifat belgisi va oliy yuridik ligaga mansublik ramzi sifatida joylashtirishga intiladigan muhit yaratamiz.": { ru: "Мы создаем среду, где каждый топовый адвокат будет стремиться разместить свое портфолио, как знак качества и принадлежности к высшей юридической лиге.", en: "We create an environment where every top attorney will strive to place their portfolio as a mark of quality and belonging to the highest legal league." },
    "Profilni ko'rish": { ru: "Смотреть профиль", en: "View profile" },

    /* ---- Jamoa a'zosi profili: Nurana Magomedova ---- */
    "Jamoa a'zosi": { ru: "Член команды", en: "Team Member" },
    "Xalqaro yurist": { ru: "Международный юрист", en: "International Lawyer" },
    "Xalqaro yurist | Korporativ huquq, migratsiya huquqi, tijorat huquqi va mehnat huquqi sohalari bo'yicha ekspert": { ru: "Международный юрист | Эксперт в области корпоративного права, миграционного права, коммерческого права и трудового права", en: "International Lawyer | Expert in Corporate Law, Migration Law, Commercial Law, and Labour Law" },
    "Korporativ huquq": { ru: "Корпоративное право", en: "Corporate Law" },
    "Migratsiya huquqi": { ru: "Миграционное право", en: "Migration Law" },
    "Tijorat huquqi": { ru: "Коммерческое право", en: "Commercial Law" },
    "Shartnomaviy huquq": { ru: "Договорное право", en: "Contract Law" },
    "6+ yil tajriba": { ru: "6+ лет опыта", en: "6+ years experience" },
    "Xalqaro amaliyot": { ru: "Международная практика", en: "International Practice" },
    "Ozarbayjon · O'zbekiston": { ru: "Азербайджан · Узбекистан", en: "Azerbaijan · Uzbekistan" },
    "Nurana Magomedova - yuqori malakali advokat va xalqaro yurist bo'lib, huquqshunoslik sohasida 6 yildan ortiq tajribaga ega. Uning professional faoliyati fuqarolik va migratsiya huquqi sohalarini qamrab oladi, bu yo'nalishlarda u qonunchilikni chuqur bilishi, tahliliy yondashuvi hamda mijozlarni huquqiy jihatdan professional tarzda qo'llab-quvvatlashdagi amaliy tajribasi bilan muvaffaqiyatli faoliyat yuritadi. U asosan MDH davlatlari, Yevropa va BAA (Birlashgan Arab Amirliklari)dan bo'lgan yirik xorijiy kompaniyalarga huquqiy xizmat ko'rsatgan bo'lib, ularning turli faoliyat yo'nalishlari bo'yicha professional huquqiy qo'llab-quvvatlashni ta'minlab kelgan.": { ru: "Нурана Магомедова - высококвалифицированный адвокат и международный юрист, обладающий более чем 6-летним опытом в сфере юриспруденции. Профессиональная деятельность охватывает гражданское и миграционное право, где успешно применяются глубокие знания законодательства, аналитический подход и практический опыт сопровождения клиентов. Оказывала юридическое сопровождение преимущественно крупным иностранным компаниям из стран СНГ, Европы и ОАЭ, обеспечивая профессиональную правовую поддержку по различным направлениям деятельности.", en: "Nurana Magomedova is a highly qualified attorney and international lawyer with more than 6 years of experience in the legal field. Her professional practice covers civil and migration law, where she successfully applies in-depth knowledge of legislation, an analytical approach, and practical experience in client representation and legal support. She has provided legal services primarily to large foreign companies from the CIS countries, Europe, and the UAE, ensuring comprehensive legal support across various areas of their business activities." },
    "Nurana professional faoliyati Ozarbayjondagi yetakchi konsalting kompaniyalaridan birida boshlangan. U yerda u fuqarolik va migratsiya huquqi sohasida muhim tajriba orttirgan. Dinamik huquqiy muhitda ishlash unga amaliy yondashuvni, chuqur huquqiy bilim va yuqori darajadagi kasbiy mas'uliyatni shakllantirish imkonini bergan.": { ru: "Профессиональная деятельность Нураны началась в одной из ведущих консалтинговых компаний Азербайджана, где она приобрела значительный опыт в сфере гражданского и миграционного права. Работа в динамичной юридической среде позволила ей выработать практический подход, глубокую правовую экспертизу и высокий уровень профессиональной ответственности.", en: "Nurana's professional career began at one of the leading consulting firms in Azerbaijan, where she gained significant experience in civil and migration law. Working in a dynamic legal environment enabled her to develop a practical approach, strong legal expertise, and a high level of professional responsibility." },
    "Nurana - xalqaro yurist bo'lib, fuqarolik huquqi, biznesni ro'yxatdan o'tkazish hamda vaqtinchalik yashash ruxsatnomasini (RVP) olish jarayonlarini huquqiy jihatdan qo'llab-quvvatlash bo'yicha ixtisoslashgan. U o'z professional faoliyatida xorijiy mijozlar va Ozarbayjon yurisdiksiyasi o'rtasida samarali huquqiy mexanizmlarni shakllantirib, barcha bosqichlarda kompleks yuridik xizmat ko'rsatishni ta'minlaydi.": { ru: "Нурана - международный юрист, специализирующийся в области гражданского права, регистрации бизнеса и сопровождения процедур получения РВП. В своей профессиональной деятельности она успешно выстраивает эффективные правовые механизмы взаимодействия между иностранными клиентами и азербайджанской юрисдикцией, обеспечивая комплексную юридическую поддержку на всех этапах сопровождения.", en: "Nurana is an international lawyer specializing in civil law, business registration, and support in obtaining temporary residence permits (TRP). In her professional practice, she successfully builds effective legal frameworks for interaction between foreign clients and the Azerbaijani jurisdiction, providing comprehensive legal support at all stages of legal assistance." },
    "Uning amaliyotining katta qismi shartnomaviy huquq, Ozarbayjon Respublikasi hududida biznesni ro'yxatdan o'tkazish hamda MDH davlatlari, Yevropa va BAA (Birlashgan Arab Amirliklari)dan bo'lgan yirik xorijiy kompaniyalar uchun RVP olish bo'yicha yuridik xizmatlar ko'rsatishga to'g'ri keladi. Huquqiy va biznes jarayonlarini chuqur tushunishi, shuningdek korporativ xizmat ko'rsatish va migratsiya huquqi sohasidagi amaliy tajribasi unga ham biznes, ham xususiy mijozlar uchun turli murakkablikdagi vazifalarni samarali hal etish imkonini beradi.": { ru: "Значительная часть её практики связана с оказанием юридических услуг в сфере договорного права, регистрации бизнеса на территории Азербайджанской Республики, получения РВП крупным иностранным компаниям из стран СНГ, Европы и ОАЭ. Глубокое понимание правовых и бизнес-процессов, а также практический опыт в сфере корпоративного сопровождения и миграционного права позволяют ей эффективно решать задачи различной сложности как для бизнеса, так и для частных клиентов.", en: "A significant part of her practice is focused on providing legal services in the field of contract law, business registration in the Republic of Azerbaijan, and obtaining TRPs for large foreign companies from CIS countries, Europe, and the UAE. Her deep understanding of legal and business processes, as well as practical experience in corporate support and migration law, enables her to effectively resolve a wide range of complex matters for both corporate and private clients." },
    "Korporativ huquq (biznesni ro'yxatdan o'tkazish)": { ru: "Корпоративное право (регистрация бизнеса)", en: "Corporate Law (Business Registration)" },
    "Korporativ huquq (biznesni ro'yxatdan o'tkazish) sohasida mutaxassis sifatida Nurana Ozarbayjon Respublikasi hududida faoliyat yuritmoqchi bo'lgan xorijiy investorlar, tadbirkorlar va xalqaro kompaniyalarga huquqiy maslahatlar beradi. Uning amaliyoti MChJ (mas'uliyati cheklangan jamiyat) va AJ (aksiyadorlik jamiyati)ni ro'yxatdan o'tkazish jarayonlarini huquqiy jihatdan qo'llab-quvvatlash, korporativ hujjatlarni tayyorlash, shartnomaviy huquqiy xizmat ko'rsatish hamda biznes faoliyatining barcha bosqichlarida kompleks yuridik yordamni o'z ichiga oladi.": { ru: "Как специалист в области корпоративного права (регистрации бизнеса), Нурана консультирует иностранных инвесторов, предпринимателей и международные компании по вопросам ведения деятельности на территории Азербайджанской Республики. Её практика охватывает сопровождение регистрации ООО и АО, подготовку корпоративной документации, договорное сопровождение и правовую поддержку бизнеса на всех этапах его функционирования.", en: "As a specialist in corporate law (business registration), Nurana advises foreign investors, entrepreneurs, and international companies on conducting business activities within the Republic of Azerbaijan. Her practice includes the incorporation of LLCs and JSCs, preparation of corporate documentation, contractual support, and legal assistance throughout all stages of business operations." },
    "Korporativ qonunchilikni chuqur bilishi va davlat organlari bilan ishlash bo'yicha amaliy tajribasi tufayli Nurana xalqaro biznes masalalarini samarali hal etish hamda xorijiy mijozlarni Ozarbayjon yurisdiksiyasiga moslashtirishda kompleks yondashuvni ta'minlaydi.": { ru: "Благодаря глубокому знанию корпоративного законодательства и практики взаимодействия с государственными органами, Нурана обеспечивает комплексный подход к решению задач международного бизнеса и правовой адаптации иностранных клиентов в азербайджанской юрисдикции.", en: "Thanks to her deep knowledge of corporate legislation and practical experience in working with government authorities, Nurana provides a comprehensive approach to addressing the needs of international businesses and ensuring the legal adaptation of foreign clients within the Azerbaijani jurisdiction." },
    "Nurana Ozarbayjon Respublikasida migratsiya huquqi va xorijiy fuqarolarga huquqiy xizmat ko'rsatish bo'yicha ixtisoslashgan yuristlar qatoriga kiradi. Uning faoliyati vaqtinchalik yashash ruxsatnomasini (VYR) olish, mamlakatda yashash huquqiy maqomi hamda migratsiya qonunchiligiga rioya etish masalalari bo'yicha maslahat berishni qamrab oladi.": { ru: "Нурана входит в число юристов, специализирующихся на миграционном праве и правовом сопровождении иностранных граждан в Азербайджанской Республике. Её деятельность охватывает консультирование по вопросам получения РВП, правового статуса пребывания и соблюдения миграционного законодательства.", en: "Nurana is among the lawyers specializing in migration law and legal support for foreign nationals in the Republic of Azerbaijan. Her practice covers consultations on obtaining temporary residence permits (TRP), residence status matters, and compliance with migration legislation." },
    "U mijozlarni migratsiya jarayonlarining barcha bosqichlarida, jumladan hujjatlarni tayyorlash, davlat organlari bilan hamkorlik qilish hamda xorijiy fuqarolarning qonuniy yashashini ta'minlashda huquqiy yordam ko'rsatib boradi. Migratsiya normalari va ma'muriy amaliyotni chuqur bilishi unga ushbu sohada turli murakkablikdagi masalalarni samarali hal etish imkonini beradi.": { ru: "Она сопровождает клиентов на всех этапах миграционных процедур, включая подготовку документов, взаимодействие с государственными органами и правовое обеспечение законного пребывания иностранных граждан. Глубокое знание миграционных норм и административной практики позволяет ей эффективно решать вопросы различной сложности в сфере миграционного регулирования.", en: "She supports clients at all stages of migration procedures, including document preparation, interaction with government authorities, and ensuring the lawful stay of foreign nationals. Her deep understanding of migration regulations and administrative practice enables her to effectively resolve a wide range of complex issues in the field of migration regulation." },
    "Nurana shartnomaviy ishlarni barcha bosqichlarda to'liq huquqiy jihatdan qo'llab-quvvatlaydi, jumladan shartnomalarni tayyorlash, ularni huquqiy ekspertizadan o'tkazish va tahlil qilish, mumkin bo'lgan huquqiy risklarni aniqlash hamda ularni kamaytirish bo'yicha choralarni ishlab chiqish, shuningdek kontragentlar bilan muzokaralarda ishtirok etish va shartlar bo'yicha kelishuvlarga erishishni ta'minlaydi.": { ru: "Нурана осуществляет полное юридическое сопровождение договорной работы на всех этапах, включая подготовку, правовую экспертизу и анализ договоров, выявление возможных правовых рисков и разработку мер по их минимизации, а также участие в переговорах и согласовании условий с контрагентами.", en: "Nurana provides full legal support for contractual work at all stages, including the preparation, legal review, and analysis of contracts, identification of potential legal risks and the development of measures to minimize them, as well as participation in negotiations and the coordination of terms with counterparties." },
    "Fuqarolik qonunchiligi va amaldagi sud amaliyotini chuqur bilishi tufayli u shartnomaviy munosabatlarning to'g'ri huquqiy rasmiylashtirilishini hamda majburiyatlar huquqi sohasida mijozlarning qonuniy manfaatlarini samarali himoya qilishni ta'minlaydi.": { ru: "Обладая глубокими знаниями гражданского законодательства и актуальной судебной практики, она обеспечивает надлежащее правовое оформление договорных отношений и защиту законных интересов клиентов в сфере обязательственного права.", en: "With deep knowledge of civil legislation and current judicial practice, she ensures the proper legal formalization of contractual relations and the effective protection of clients' legitimate interests in the field of law of obligations." },
    "«Huquq chegaralarni bilmaydi — u yo'q joyda ko'priklar quradi»": { ru: "«Право не знает границ — оно строит мосты там, где их нет»", en: "\"Law knows no borders — it builds bridges where none exist\"" },
    "«Gulyamov, Sadikov va Hamkorlar» yuridik firmasi": { ru: "Юридическая фирма «Гулямов, Садиков и Партнёры»", en: "Law Firm \"Gulyamov, Sadikov and Partners\"" },
    "Toshkent, O'zbekiston Respublikasi": { ru: "Ташкент, Республика Узбекистан", en: "Tashkent, Republic of Uzbekistan" },

    /* ---- Jamoa a'zosi profili: Abdulloh Sodiq ---- */
    "Boshqaruvchi sherik": { ru: "Управляющий партнёр", en: "Managing Partner" },
    "«Gulyamov, Sadikov & Partners» advokatlik firmasi Boshqaruvchi sherigi, Advokat": { ru: "Управляющий партнёр адвокатской фирмы «Gulyamov, Sadikov & Partners», Адвокат", en: "Managing Partner of the law firm \"Gulyamov, Sadikov & Partners\", Attorney" },
    "Biznes huquqi": { ru: "Бизнес-право", en: "Business Law" },
    "Soliq huquqi": { ru: "Налоговое право", en: "Tax Law" },
    "Xalqaro savdo": { ru: "Международная торговля", en: "International Trade" },
    "Risklarni boshqarish": { ru: "Управление рисками", en: "Risk Management" },
    "Korporativ himoya": { ru: "Корпоративная защита", en: "Corporate Defense" },
    "20+ yil tajriba": { ru: "20+ лет опыта", en: "20+ years experience" },
    "Biznes-advokat": { ru: "Бизнес-адвокат", en: "Business Attorney" },
    "Abdulloh Sodiq — huquq sohasida yigirma yillik muvaffaqiyatli tajribaga ega, biznesni himoya qilish va yirik iqtisodiy loyihalarni huquqiy qo'llab-quvvatlash bo'yicha yetakchi ekspertlardan biri. U davlat organlaridagi ko'p yillik faoliyati hamda tadbirkorlik subyektlari bilan ishlashdagi chuqur tahliliy yondashuvi tufayli bugungi kunda mamlakatimizning eng nufuzli biznes-advokatlari qatoridan joy olgan.": { ru: "Абдулло Содик — обладает двадцатилетним успешным опытом в сфере права и является одним из ведущих экспертов по защите бизнеса и юридическому сопровождению крупных экономических проектов. Благодаря многолетней работе в государственных органах и глубокому аналитическому подходу в работе с субъектами предпринимательства, сегодня он входит в число самых авторитетных бизнес-адвокатов страны.", en: "Abdulloh Sodiq has twenty years of successful experience in law and is one of the leading experts in business protection and the legal support of large economic projects. Thanks to his many years in government bodies and his deep analytical approach to working with business entities, today he is among the most respected business attorneys in the country." },
    "Ta'lim va kasbiy yo'l": { ru: "Образование и карьерный путь", en: "Education and Career Path" },
    "Abdulloh Sodiq o'zining fundamental huquqiy bilimlarini yurtimizning bosh yuridik dargohi — Toshkent davlat yuridik institutida (2001–2005) olgan.": { ru: "Фундаментальные юридические знания Абдулло Содик получил в главном юридическом вузе страны — Ташкентском государственном юридическом институте (2001–2005).", en: "Abdulloh Sodiq obtained his fundamental legal knowledge at the country's leading legal institution — the Tashkent State Institute of Law (2001–2005)." },
    "Universitetni tamomlagach, u o'z faoliyatini davlat huquq-tartibot organlarida davom ettirdi. 2005–2010-yillarda Qoraqalpog'iston Respublikasi Prokuraturasi Iqtisodiy jinoyatchilik va korrupsiyaga qarshi kurashish bo'limida mas'ul lavozimlarda xizmat qildi. Prokuratura tizimidagi ushbu 5 yillik faoliyat unga iqtisodiy jinoyatlar, moliyaviy tekshiruvlar va davlat nazorat organlarining ish yuritish mexanizmlarini ich-ichidan o'rganish hamda kelgusida biznesni har qanday xavf-xatarlardan samarali himoya qilish bo'yicha bebaho tajriba maktabini berdi.": { ru: "После окончания университета он продолжил свою деятельность в государственных правоохранительных органах. В 2005–2010 годах он занимал ответственные должности в отделе по борьбе с экономической преступностью и коррупцией Прокуратуры Республики Каракалпакстан. Эти 5 лет работы в системе прокуратуры стали для него бесценной школой опыта: позволили изнутри изучить экономические преступления, финансовые проверки и механизмы работы государственных контролирующих органов, а в дальнейшем — эффективно защищать бизнес от любых рисков.", en: "After graduating, he continued his career in state law-enforcement bodies. From 2005 to 2010 he held responsible positions in the Department for Combating Economic Crime and Corruption of the Prosecutor's Office of the Republic of Karakalpakstan. These five years within the prosecution system gave him an invaluable school of experience — the chance to study economic crimes, financial audits and the working mechanisms of state oversight bodies from the inside, and later to effectively protect business from any risks." },
    "Bugungi faoliyat": { ru: "Сегодняшняя деятельность", en: "Current Activities" },
    "Bugungi kunda Abdulloh Sodiq nafaqat advokat, balki yirik tadbirkorlar va biznes hamjamiyatlarining strategik maslahatchisi hisoblanadi:": { ru: "Сегодня Абдулло Содик — не только адвокат, но и стратегический советник крупных предпринимателей и бизнес-сообществ:", en: "Today Abdulloh Sodiq is not only an attorney but also a strategic advisor to major entrepreneurs and business communities:" },
    "«Gulyamov, Sadikov & Partners» advokatlik firmasi Boshqaruvchi sherigi sifatida u kompaniyaning strategik rivojlanishini boshqaradi va mijozlarga eng yuqori xalqaro standartlar darajasida huquqiy xizmat ko'rsatilishini ta'minlaydi.": { ru: "Как управляющий партнёр адвокатской фирмы «Gulyamov, Sadikov & Partners» он руководит стратегическим развитием компании и обеспечивает оказание клиентам юридических услуг на уровне самых высоких международных стандартов.", en: "As Managing Partner of the law firm \"Gulyamov, Sadikov & Partners\", he leads the company's strategic development and ensures that clients receive legal services at the highest international standards." },
    "O'zbekiston Iqtisodiy assambleyasi raisining huquqiy masalalar bo'yicha o'rinbosari lavozimida mamlakatimizdagi tadbirkorlik muhitini yaxshilash, qonunchilikni takomillashtirish va biznes huquqlarini tizimli himoya qilishga ulkan hissa qo'shib kelmoqda.": { ru: "В должности заместителя председателя Экономической ассамблеи Узбекистана по правовым вопросам он вносит большой вклад в улучшение предпринимательской среды страны, совершенствование законодательства и системную защиту прав бизнеса.", en: "As Deputy Chairman for Legal Affairs of the Economic Assembly of Uzbekistan, he makes a major contribution to improving the country's business environment, refining legislation and systematically protecting business rights." },
    "MFakor, Milliard va Alliance kabi nufuzli biznes klublarining rasmiy eksperti sifatida yuzlab tadbirkorlarga soliq, shartnomalar, xalqaro savdo va risklarni boshqarish bo'yicha amaliy va strategik maslahatlar beradi.": { ru: "В качестве официального эксперта авторитетных бизнес-клубов, таких как MFakor, Milliard и Alliance, он даёт сотням предпринимателей практические и стратегические консультации по налогам, договорам, международной торговле и управлению рисками.", en: "As an official expert of prestigious business clubs such as MFakor, Milliard and Alliance, he provides hundreds of entrepreneurs with practical and strategic advice on taxes, contracts, international trade and risk management." },
    "\"Bizning maqsadimiz — shunchaki muammolarni hal qilish emas, balki biznesingizning xavfsiz va barqaror o'sishi uchun mustahkam huquqiy qalqon yaratishdir.\"": { ru: "«Наша цель — не просто решать проблемы, а создавать прочный правовой щит для безопасного и устойчивого роста вашего бизнеса.»", en: "\"Our goal is not merely to solve problems, but to build a strong legal shield for the safe and sustainable growth of your business.\"" },
    "Asoschi": { ru: "Основатель", en: "Founder" },
    "Bosh advokat": { ru: "Главный адвокат", en: "Lead Attorney" },
    "15+ yil tajriba": { ru: "15+ лет опыта", en: "15+ years experience" },
    "Huquqiy maslahatchi": { ru: "Юридический консультант", en: "Legal Advisor" },
    "10+ yil tajriba": { ru: "10+ лет опыта", en: "10+ years experience" },
    "Yurist": { ru: "Юрист", en: "Lawyer" },
    "8+ yil tajriba": { ru: "8+ лет опыта", en: "8+ years experience" },

    /* ---- Testimonials ---- */
    "Mijozlar fikrlari": { ru: "Отзывы клиентов", en: "Client Testimonials" },
    "Mijozlarimiz nima deydi": { ru: "Что говорят наши клиенты", en: "What Our Clients Say" },
    "Tom McCutcheon nohaq o'lim ishimni ajoyib mehribonlik va professionallik bilan olib bordi. U hayotimizning eng og'ir davrida oilamga g'amxo'rlik qilindi deb ishonch hosil qildi.": { ru: "Том МакКатчеон вёл моё дело о противоправной смерти с исключительной добротой и профессионализмом. Он позаботился о том, чтобы о моей семье заботились в самый тяжёлый период нашей жизни.", en: "Tom McCutcheon handled my wrongful death case with exceptional kindness and professionalism. He made sure my family was cared for during the hardest time of our lives." },

    /* ---- Contact ---- */
    "Biz bilan bog'laning": { ru: "Свяжитесь с нами", en: "Get in Touch" },
    "Bepul ish ko'rib chiqishni belgilang": { ru: "Запишитесь на бесплатный разбор дела", en: "Schedule a Free Case Review" },
    "Quyidagi shaklni to'ldiring, jamoamiz a'zosi 24 soat ichida siz bilan bog'lanadi. Barcha konsultatsiyalar 100% bepul va maxfiy.": { ru: "Заполните форму ниже, и член нашей команды свяжется с вами в течение 24 часов. Все консультации на 100% бесплатны и конфиденциальны.", en: "Fill out the form below and a member of our team will contact you within 24 hours. All consultations are 100% free and confidential." },
    "Ism *": { ru: "Имя *", en: "First Name *" },
    "Ism": { ru: "Имя", en: "First name" },
    "Familya *": { ru: "Фамилия *", en: "Last Name *" },
    "Familya": { ru: "Фамилия", en: "Last name" },
    "Telefon raqami *": { ru: "Номер телефона *", en: "Phone Number *" },
    "Elektron pochta manzili": { ru: "Адрес электронной почты", en: "Email Address" },
    "Ish turi *": { ru: "Вид дела *", en: "Case Type *" },
    "Ish turini tanlang...": { ru: "Выберите вид дела...", en: "Select a case type..." },
    "Ishingizni tasvirlab bering": { ru: "Опишите ваше дело", en: "Describe Your Case" },
    "Nima sodir bo'lgani va qachon bo'lgani haqida qisqacha yozing...": { ru: "Кратко опишите, что и когда произошло...", en: "Briefly describe what happened and when..." },
    "Bepul konsultatsiya so'rovini yuboring": { ru: "Отправить запрос на бесплатную консультацию", en: "Send My Free Consultation Request" },
    "Ushbu shaklni yuborish orqali siz Maxfiylik siyosatimizga rozilik bildirasiz. Bu shakl advokat-mijoz munosabatini yaratmaydi.": { ru: "Отправляя эту форму, вы соглашаетесь с нашей Политикой конфиденциальности. Эта форма не создаёт отношений адвокат-клиент.", en: "By submitting this form, you agree to our Privacy Policy. This form does not create an attorney-client relationship." },
    "Bizning ofislarimiz": { ru: "Наши офисы", en: "Our Offices" },
    "Joylashuvi": { ru: "Расположение", en: "Locations" },
    "Daria Alijonova ofisi": { ru: "Офис Дарии Алиджоновой", en: "Daria Alijonova Office" },
    "Toshkent shahri": { ru: "город Ташкент", en: "Tashkent city" },
    "Decatur ofisi": { ru: "Офис в Декейтере", en: "Decatur Office" },
    "Ish vaqti": { ru: "Часы работы", en: "Working Hours" },
    "Dushanba – Juma: 08:00 – 18:00": { ru: "Понедельник – Пятница: 08:00 – 18:00", en: "Monday – Friday: 08:00 – 18:00" },
    "Dam olish kunlari: Oldindan kelishuv asosida": { ru: "Выходные: по предварительной договорённости", en: "Weekends: by prior appointment" },
    "24/7 favqulodda liniya mavjud": { ru: "Круглосуточная экстренная линия", en: "24/7 emergency line available" },
    "24/7 mavjud": { ru: "Доступны 24/7", en: "Available 24/7" },
    "Bepul konsultatsiya · G'alaba qozonguncha to'lov yo'q": { ru: "Бесплатная консультация · Оплата только после победы", en: "Free consultation · No fee until we win" },

    /* ---- Founder page ---- */
    "Orqaga": { ru: "Назад", en: "Back" },
    "Firma asoschisi": { ru: "Основатель фирмы", en: "Firm Founder" },
    "Bosh advokat & Firma asoschisi": { ru: "Главный адвокат & Основатель фирмы", en: "Lead Attorney & Firm Founder" },
    "Firma asoschisi & Bosh advokat": { ru: "Основатель фирмы & Главный адвокат", en: "Firm Founder & Lead Attorney" },
    "\"Adolat — bu faqat qonuniy tushuncha emas. Bu har bir insonning huquqi va biz shu huquq uchun kurashish uchun bu yerda turibmiz.\"": { ru: "«Справедливость — это не только юридическое понятие. Это право каждого человека, и мы здесь, чтобы бороться за это право.»", en: "\"Justice is not just a legal concept. It is the right of every person, and we are here to fight for that right.\"" },
    "Ta'lim": { ru: "Образование", en: "Education" },
    "Toshkent Davlat Yuridik Universiteti": { ru: "Ташкентский государственный юридический университет", en: "Tashkent State University of Law" },
    "Huquqshunoslik bo'yicha bakalavr — Faxriy diplom bilan": { ru: "Бакалавр права — с отличием", en: "Bachelor of Law — with honors" },
    "O'zbekiston Milliy Universiteti": { ru: "Национальный университет Узбекистана", en: "National University of Uzbekistan" },
    "Xalqaro huquq bo'yicha magistratura": { ru: "Магистратура по международному праву", en: "Master's in International Law" },
    "Vena Universiteti (Avstriya)": { ru: "Венский университет (Австрия)", en: "University of Vienna (Austria)" },
    "Xalqaro tijorat arbitraji bo'yicha malaka oshirish": { ru: "Повышение квалификации по международному коммерческому арбитражу", en: "Advanced training in international commercial arbitration" },
    "Kasbiy faoliyat": { ru: "Профессиональная деятельность", en: "Professional Experience" },
    "O'zbekiston Adliya Vazirligi": { ru: "Министерство юстиции Узбекистана", en: "Ministry of Justice of Uzbekistan" },
    "Katta yurist sifatida 3 yil xizmat qildi": { ru: "Прослужила 3 года в качестве старшего юриста", en: "Served 3 years as a senior lawyer" },
    "Alijonova Huquq Firmasi — Asoschi": { ru: "Юридическая фирма Алиджоновой — Основатель", en: "Alijonova Law Firm — Founder" },
    "O'z firmasini tashkil etdi va bosh advokat sifatida faoliyatni boshladi": { ru: "Основала собственную фирму и начала работу в качестве главного адвоката", en: "Founded her own firm and began practicing as lead attorney" },
    "O'zbekiston Advokatlar Palatasi — Kengash a'zosi": { ru: "Палата адвокатов Узбекистана — член Совета", en: "Chamber of Advocates of Uzbekistan — Council Member" },
    "Huquqiy islohotlar va advokatura rivojiga hissa qo'shdi": { ru: "Внесла вклад в правовые реформы и развитие адвокатуры", en: "Contributed to legal reforms and the development of the bar" },
    "A'zoliklar": { ru: "Членство", en: "Memberships" },
    "O'zbekiston Advokatlar Palatasi": { ru: "Палата адвокатов Узбекистана", en: "Chamber of Advocates of Uzbekistan" },
    "Xalqaro Advokatlar Assotsiatsiyasi (IBA)": { ru: "Международная ассоциация юристов (IBA)", en: "International Bar Association (IBA)" },
    "O'rta Osiyo Huquq Markazi": { ru: "Центральноазиатский правовой центр", en: "Central Asia Law Center" },
    "MDH Davlatlari Yuristlar Ittifoqi": { ru: "Союз юристов стран СНГ", en: "Union of Lawyers of CIS Countries" },
    "Unvonlar & Mukofotlar": { ru: "Звания & Награды", en: "Titles & Awards" },
    "\"Yilning eng yaxshi advokati\" — 2019, 2022": { ru: "«Лучший адвокат года» — 2019, 2022", en: "\"Attorney of the Year\" — 2019, 2022" },
    "O'zbekiston \"Shon-Sharaf\" medallari sohibi": { ru: "Обладатель медали «Шон-Шараф» Узбекистана", en: "Recipient of Uzbekistan's \"Shon-Sharaf\" medal" },
    "Top-10 ta'sirchan yuristlar ro'yxati — Forbes O'zbekiston": { ru: "Список топ-10 влиятельных юристов — Forbes Узбекистан", en: "Top-10 influential lawyers list — Forbes Uzbekistan" },
    "Xalqaro Arbitraj Sertifikati (Vena, 2012)": { ru: "Сертификат международного арбитража (Вена, 2012)", en: "International Arbitration Certificate (Vienna, 2012)" },
    "Yil tajriba": { ru: "лет опыта", en: "Years of experience" },
    "Muvaffaqiyatli ish": { ru: "Успешных дел", en: "Successful cases" },
    "G'alaba ko'rsatkichi": { ru: "Показатель побед", en: "Win rate" },
    "Xalqaro arbitraj ishi": { ru: "Международных арбитражных дел", en: "International arbitration cases" },

    /* ---- Firma modal ---- */
    "Yopish": { ru: "Закрыть", en: "Close" },
    "Biz haqimizda": { ru: "О нас", en: "About Us" },
    "Huquq Firmasi": { ru: "Юридическая фирма", en: "Law Firm" },
    "O'zbekistonning eng ishonchli advokatlari qatorida tanilgan Daria Alijonova huquq firmasi 2010-yildan buyon jabrlanuvchilarning huquqlarini himoya qilib kelmoqda.": { ru: "Юридическая фирма Дарии Алиджоновой, признанная одной из самых надёжных в Узбекистане, защищает права пострадавших с 2010 года.", en: "Recognized among Uzbekistan's most trusted attorneys, the Daria Alijonova law firm has protected victims' rights since 2010." },
    "Bizning falsafamiz": { ru: "Наша философия", en: "Our Philosophy" },
    "Biz — O'zbekiston Respublikasi va xalqaro hamkorlarning eng nufuzli va yuqori malakali advokatlarini birlashtirgan yopiq xalqaro hamjamiyatmiz. Biz an'anaviy yuridik firma modelidan voz kechdik: bizning tuzilmamiz — har bir loyihani faqat sheriklar shaxsan olib boradigan ekspertlar kollegiyasi. Vazifalarni kichik xodimlarga topshirmasdan, amaliyot rahbarlaridan bevosita tijoriy ahamiyatga ega konsultatsiyalar olishni kafolatlaymiz.": { ru: "Мы — закрытое международное сообщество, объединяющее наиболее авторитетных и квалифицированных адвокатов Республики Узбекистан и международных партнёров. Мы отошли от модели традиционной юридической фирмы: наша структура — это коллегия экспертов, где каждый проект сопровождается исключительно партнёрами. Мы гарантируем получение коммерчески значимых консультаций напрямую от руководителей практик, без передачи задач младшим сотрудникам.", en: "We are a closed international community uniting the most authoritative and highly qualified attorneys of the Republic of Uzbekistan and international partners. We have moved away from the traditional law firm model: our structure is a collegium of experts in which every project is handled exclusively by partners. We guarantee commercially significant counsel directly from practice leaders, with no delegation to junior staff." },
    "O'zbekistonda mustaqil kuch bo'la turib, biz keng xalqaro qamrovga egamiz. Bizning International Desks (jumladan Turkiya va Ozarbayjon) bo'limlarimiz har qanday murakkablikdagi transchegaraviy bitim va nizolarda yagona jamoa sifatida ishlash imkonini beradi. Biz — O'zbekistonni xalqaro yurisdiksiyalar bilan bog'lovchi huquqiy ko'prikmiz.": { ru: "Будучи независимой силой в Узбекистане, мы обладаем широким международным охватом. Наши International Desks (включая Турцию и Азербайджан) позволяют нам работать как единая команда в трансграничных сделках и спорах любой сложности. Мы — правовой мост, соединяющий Узбекистан с международными юрисдикциями.", en: "As an independent force in Uzbekistan, we have broad international reach. Our International Desks (including Turkey and Azerbaijan) allow us to work as a single team on cross-border deals and disputes of any complexity. We are a legal bridge connecting Uzbekistan with international jurisdictions." },
    "Shaxsiy jarohat va fuqarolik ishlari bo'yicha": { ru: "По делам о личных травмах и гражданским делам", en: "In personal injury and civil cases" },
    "5 000+ muvaffaqiyatli ish": { ru: "5 000+ успешных дел", en: "5,000+ successful cases" },
    "Mijozlar manfaati har doim birinchi o'rinda": { ru: "Интересы клиента всегда на первом месте", en: "Client interests always come first" },
    "Yutmasak — to'lov yo'q": { ru: "Не выиграем — оплаты нет", en: "No win — no fee" },
    "Bepul konsultatsiya va natijaga asoslangan to'lov": { ru: "Бесплатная консультация и оплата по результату", en: "Free consultation and result-based fee" },
    "O'zbekiston Respublikasi bo'ylab xizmat ko'rsatamiz": { ru: "Обслуживаем по всей Республике Узбекистан", en: "We serve throughout the Republic of Uzbekistan" },

    /* ---- Footer ---- */
    "— Huquqshunoslik bo'yicha advokatlar —": { ru: "— Адвокаты по юридическим вопросам —", en: "— Attorneys at Law —" },
    "O'n yillar davomida Shimoliy Alabama bo'ylab jabrlanuvchilarga xizmat qilamiz. Siz munosib kompensatsiya olishingiz uchun tinimsiz kurashemiz.": { ru: "Десятилетиями мы служим пострадавшим по всей Северной Алабаме. Мы неустанно боремся, чтобы вы получили достойную компенсацию.", en: "For decades we have served victims across North Alabama. We fight relentlessly so you receive the compensation you deserve." },
    "Amaliyot sohalari": { ru: "Области практики", en: "Practice Areas" },
    "Ish natijalari": { ru: "Результаты дел", en: "Case Results" },
    "Jangchilar uchun vasiyatnomalar": { ru: "Завещания для военнослужащих", en: "Wills for Warriors" },
    "Ishingizni yutmasak — to'lov yo'q.": { ru: "Не выиграем ваше дело — оплаты нет.", en: "If we don't win your case, you don't pay." },
    "© 2026 yil Daria Alijonova, Huquqshunoslik bo'yicha advokat. Barcha huquqlar himoyalangan. ·": { ru: "© 2026 Дария Алиджонова, адвокат по юридическим вопросам. Все права защищены. ·", en: "© 2026 Daria Alijonova, Attorney at Law. All rights reserved. ·" },
    "Maxfiylik siyosati": { ru: "Политика конфиденциальности", en: "Privacy Policy" },
    "Mas'uliyat rad etish": { ru: "Отказ от ответственности", en: "Disclaimer" },
    "Sayt xaritasi": { ru: "Карта сайта", en: "Sitemap" },
    "Ushbu veb-saytdagi ma'lumotlar faqat umumiy ma'lumot maqsadida berilgan. Bu saytdagi hech narsa biron-bir alohida ish yoki holat uchun huquqiy maslahat sifatida qabul qilinmasligi kerak. Bu ma'lumot advokat-mijoz munosabatini yaratishga mo'ljallanmagan va uni qabul qilish yoki ko'rish bunday munosabatni tashkil etmaydi.": { ru: "Информация на этом веб-сайте предоставлена исключительно в общих информационных целях. Ничто на этом сайте не должно рассматриваться как юридическая консультация по какому-либо конкретному делу или ситуации. Эта информация не предназначена для создания отношений адвокат-клиент, и её получение или просмотр не создаёт таких отношений.", en: "The information on this website is provided for general informational purposes only. Nothing on this site should be taken as legal advice for any specific case or situation. This information is not intended to create an attorney-client relationship, and receiving or viewing it does not create such a relationship." },
    "Accessibility Options": { ru: "Параметры доступности", en: "Accessibility Options" },

    /* ---- Yangiliklar ---- */
    "So'nggi yangilik": { ru: "Последняя новость", en: "Latest News" },
    "28 mart 2025": { ru: "28 марта 2025", en: "March 28, 2025" },
    "Fuqarolik huquqi": { ru: "Гражданское право", en: "Civil Law" },
    "O'zbekistonda huquqiy islohotlar: advokatura yangi bosqichga": { ru: "Правовые реформы в Узбекистане: адвокатура на новом этапе", en: "Legal reforms in Uzbekistan: the bar enters a new stage" },
    "2025-yilda O'zbekiston Respublikasida advokatlik faoliyatini tartibga soluvchi yangi qonun loyihasi muhokamaga qo'yildi. Ushbu islohot advokat-mijoz munosabatlarini tubdan o'zgartirishi kutilmoqda.": { ru: "В 2025 году в Республике Узбекистан вынесен на обсуждение новый законопроект, регулирующий адвокатскую деятельность. Ожидается, что эта реформа коренным образом изменит отношения адвокат-клиент.", en: "In 2025, a new draft law regulating advocacy was put up for discussion in the Republic of Uzbekistan. This reform is expected to fundamentally change attorney-client relations." },
    "Batafsil o'qish": { ru: "Читать подробнее", en: "Read More" },
    "Barchasi": { ru: "Все", en: "All" },
    "Sud amaliyoti": { ru: "Судебная практика", en: "Court Practice" },
    "Islohotlar": { ru: "Реформы", en: "Reforms" },
    "15 mart 2025": { ru: "15 марта 2025", en: "March 15, 2025" },
    "Avtohalokat jabrlanuvchilariga kompensatsiya miqdori oshirildi": { ru: "Размер компенсации жертвам ДТП увеличен", en: "Compensation amounts for accident victims increased" },
    "Yangi tartibga ko'ra jabrlanuvchilarga to'lanadigan eng kam kompensatsiya miqdori 40 foizga oshirildi.": { ru: "Согласно новому порядку, минимальный размер компенсации пострадавшим увеличен на 40 процентов.", en: "Under the new rules, the minimum compensation paid to victims has been raised by 40 percent." },
    "O'qish": { ru: "Читать", en: "Read" },
    "10 mart 2025": { ru: "10 марта 2025", en: "March 10, 2025" },
    "Oliy sud: sug'urta kompaniyalari da'vo muddatini uzaytirdi": { ru: "Верховный суд: срок рассмотрения страховых исков продлён", en: "Supreme Court: insurance claim deadlines extended" },
    "Oliy sud qarori bilan sug'urta da'volarini ko'rib chiqish muddati 30 kundan 60 kunga uzaytirildi.": { ru: "Решением Верховного суда срок рассмотрения страховых исков продлён с 30 до 60 дней.", en: "By a Supreme Court ruling, the period for reviewing insurance claims has been extended from 30 to 60 days." },
    "5 mart 2025": { ru: "5 марта 2025", en: "March 5, 2025" },
    "Advokatura qonuniga yangi o'zgartishlar kiritildi": { ru: "В закон об адвокатуре внесены новые изменения", en: "New amendments introduced to the advocacy law" },
    "Advokatlik litsenziyasini olish tartibi soddalashtirildi va raqamli platforma orqali arizalar qabul qilina boshlandi.": { ru: "Порядок получения адвокатской лицензии упрощён, заявки начали приниматься через цифровую платформу.", en: "The procedure for obtaining an attorney license has been simplified, and applications are now accepted via a digital platform." },
    "28 fev 2025": { ru: "28 февраля 2025", en: "February 28, 2025" },
    "Uy-joy nizolarida yangi hal etish mexanizmi joriy etildi": { ru: "Введён новый механизм разрешения жилищных споров", en: "New mechanism for resolving housing disputes introduced" },
    "Fuqarolik kodeksiga kiritilgan o'zgartishlar uy-joy nizolarini suddan tashqari hal etish imkonini beradi.": { ru: "Изменения в Гражданском кодексе позволяют разрешать жилищные споры во внесудебном порядке.", en: "Amendments to the Civil Code allow housing disputes to be resolved out of court." },
    "20 fev 2025": { ru: "20 февраля 2025", en: "February 20, 2025" },
    "Ish joyi xavfsizligi: yangi standartlar tasdiqlandi": { ru: "Безопасность на рабочем месте: утверждены новые стандарты", en: "Workplace safety: new standards approved" },
    "Mehnat vazirligi ish joylarida xavfsizlikni ta'minlash bo'yicha 45 ta yangi standartni tasdiqladi.": { ru: "Министерство труда утвердило 45 новых стандартов по обеспечению безопасности на рабочих местах.", en: "The Ministry of Labor approved 45 new standards for ensuring workplace safety." },
    "12 fev 2025": { ru: "12 февраля 2025", en: "February 12, 2025" },
    "Elektron sud tizimi butun O'zbekistonga joriy etildi": { ru: "Электронная судебная система внедрена по всему Узбекистану", en: "Electronic court system rolled out across Uzbekistan" },
    "Onlayn sud majlislari va raqamli hujjatlar aylanmasi endi barcha viloyat sudlarida qo'llanilmoqda.": { ru: "Онлайн-заседания суда и цифровой документооборот теперь применяются во всех областных судах.", en: "Online court hearings and digital document flow are now used in all regional courts." },

    /* ---- Haqida ---- */
    "2010 yildan beri": { ru: "С 2010 года", en: "Since 2010" },
    "Adolat uchun": { ru: "Борцы за", en: "Fighters for" },
    "kurashuvchilar": { ru: "справедливость", en: "justice" },
    "Daria Alijonova huquq firmasi O'zbekistonning eng ishonchli advokatlik tashkilotlaridan biri sifatida 15 yildan ortiq vaqt davomida minglab mijozlarga xizmat ko'rsatib kelmoqda.": { ru: "Юридическая фирма Дарии Алиджоновой, как одна из самых надёжных адвокатских организаций Узбекистана, более 15 лет обслуживает тысячи клиентов.", en: "As one of Uzbekistan's most trusted law organizations, the Daria Alijonova firm has served thousands of clients for over 15 years." },
    "G'alaba darajasi": { ru: "Уровень побед", en: "Win rate" },
    "Qo'llab-quvvatlash": { ru: "Поддержка", en: "Support" },
    "Missiyamiz": { ru: "Наша миссия", en: "Our Mission" },
    "Har bir fuqaroning huquqini himoya qilish, adolatni ta'minlash va jabrlanuvchilarga munosib tovon undirish uchun tinimsiz kurashish — bizning bosh maqsadimiz.": { ru: "Защищать права каждого гражданина, обеспечивать справедливость и неустанно бороться за достойную компенсацию пострадавшим — наша главная цель.", en: "Protecting the rights of every citizen, ensuring justice and tirelessly fighting for fair compensation for victims — that is our primary goal." },
    "Vazifamiz": { ru: "Наша задача", en: "Our Vision" },
    "O'zbekistonda huquqiy madaniyatni yuksaltirish, fuqarolarning huquqiy savodxonligini oshirish va ularga sifatli yuridik xizmat ko'rsatish.": { ru: "Повышать правовую культуру в Узбекистане, повышать правовую грамотность граждан и оказывать им качественные юридические услуги.", en: "To raise legal culture in Uzbekistan, improve citizens' legal literacy and provide them with quality legal services." },
    "Qadriyatlarimiz": { ru: "Наши ценности", en: "Our Values" },
    "Halollik, shaffoflik, professionallik va mijozga sadoqat — biz qoidalar emas, qadriyatlar asosida ishlaymiz.": { ru: "Честность, прозрачность, профессионализм и преданность клиенту — мы работаем на основе ценностей, а не правил.", en: "Honesty, transparency, professionalism and devotion to the client — we work based on values, not rules." },
    "Tarix": { ru: "История", en: "History" },
    "Firmaning tarixiy yo'li": { ru: "Исторический путь фирмы", en: "The Firm's Journey" },
    "Firma tashkil etildi": { ru: "Фирма основана", en: "The Firm Was Founded" },
    "Daria Alijonova tomonidan Toshkent shahrida kichik huquqiy maslahat markazi sifatida faoliyat boshlandi.": { ru: "Деятельность началась как небольшой центр юридических консультаций в Ташкенте, основанный Дарией Алиджоновой.", en: "Operations began as a small legal consultation center in Tashkent, founded by Daria Alijonova." },
    "Birinchi yirik g'alaba": { ru: "Первая крупная победа", en: "First Major Victory" },
    "Avtohalokat bo'yicha 500 million so'mlik kompensatsiya undirib, firma O'zbekiston bo'ylab tanildi.": { ru: "Взыскав компенсацию в 500 миллионов сумов по делу о ДТП, фирма стала известна по всему Узбекистану.", en: "By winning 500 million soums in compensation in a car accident case, the firm became known across Uzbekistan." },
    "Jamoani kengaytirish": { ru: "Расширение команды", en: "Expanding the Team" },
    "10 nafar mutaxassis advokat va 5 ta huquqiy maslahatchi qo'shilib, firma to'laqonli advokatlik kompaniyasiga aylandi.": { ru: "С присоединением 10 опытных адвокатов и 5 юридических консультантов фирма превратилась в полноценную адвокатскую компанию.", en: "With 10 specialist attorneys and 5 legal advisors joining, the firm became a full-fledged law company." },
    "\"Yilning eng yaxshi firmasi\"": { ru: "«Лучшая фирма года»", en: "\"Firm of the Year\"" },
    "O'zbekiston Advokatlar Palatasi tomonidan \"Yilning eng yaxshi advokatlik firmasi\" mukofotiga sazovor bo'lindi.": { ru: "Удостоена награды «Лучшая адвокатская фирма года» от Палаты адвокатов Узбекистана.", en: "Awarded \"Best Law Firm of the Year\" by the Chamber of Advocates of Uzbekistan." },
    "Raqamli platforma ishga tushdi": { ru: "Запущена цифровая платформа", en: "Digital Platform Launched" },
    "Mijozlar uchun onlayn maslahat va kuzatuv tizimi ishga tushirildi. 5 000+ muvaffaqiyatli ish yopildi.": { ru: "Запущена система онлайн-консультаций и отслеживания для клиентов. Закрыто 5 000+ успешных дел.", en: "An online consultation and tracking system for clients was launched. 5,000+ successful cases closed." },
    "Afzalliklar": { ru: "Преимущества", en: "Advantages" },
    "Nima uchun bizni tanlashadi": { ru: "Почему выбирают нас", en: "Why Clients Choose Us" },
    "To'lovsiz dastlabki konsultatsiya": { ru: "Бесплатная первичная консультация", en: "Free Initial Consultation" },
    "Birinchi uchrashuvimiz mutlaqo bepul. Sizning ishingizni tinglap, real imkoniyatlarni baholaymiz.": { ru: "Наша первая встреча абсолютно бесплатна. Выслушав ваше дело, мы оценим реальные перспективы.", en: "Our first meeting is completely free. After hearing your case, we assess the real possibilities." },
    "Natijaga asoslangan to'lov": { ru: "Оплата по результату", en: "Result-Based Fee" },
    "Biz g'alaba qozonmasak — hech narsa to'lamaysiz. Bizning muvaffaqiyatimiz sizning muvaffaqiyatingiz.": { ru: "Если мы не выиграем — вы ничего не платите. Наш успех — это ваш успех.", en: "If we don't win, you pay nothing. Our success is your success." },
    "Bevosita advokat bilan ishlash": { ru: "Работа напрямую с адвокатом", en: "Work Directly With an Attorney" },
    "Ishingiz yordamchilarga emas, to'g'ridan-to'g'ri tajribali advokatga topshiriladi.": { ru: "Ваше дело передаётся не помощникам, а напрямую опытному адвокату.", en: "Your case is handed not to assistants, but directly to an experienced attorney." },
    "24/7 mavjudlik": { ru: "Доступность 24/7", en: "24/7 Availability" },
    "Favqulodda holatlarda istalgan vaqt biz bilan bog'lanishingiz mumkin.": { ru: "В экстренных ситуациях вы можете связаться с нами в любое время.", en: "In emergencies you can reach us at any time." },

    /* ---- Huquq amaliyoti ---- */
    "Bizning ixtisoslik sohamiz": { ru: "Наша сфера специализации", en: "Our Area of Expertise" },
    "Huquq": { ru: "Юридическая", en: "Legal" },
    "amaliyoti": { ru: "практика", en: "Practice" },
    "Daria Alijonova huquq firmasi shaxsiy jarohat, fuqarolik va mehnat huquqi bo'yicha O'zbekistonda yetakchi maslahat va vakillik xizmatlarini taqdim etadi.": { ru: "Юридическая фирма Дарии Алиджоновой предоставляет ведущие в Узбекистане услуги консультаций и представительства по личным травмам, гражданскому и трудовому праву.", en: "The Daria Alijonova law firm provides Uzbekistan's leading consultation and representation services in personal injury, civil and labor law." },
    "Amaliyot": { ru: "Практика", en: "Practice" },
    "Har bir sohada chuqur tajriba va muvaffaqiyatli ish tarixi": { ru: "Глубокий опыт и история успешных дел в каждой области", en: "Deep experience and a track record of success in every area" },
    "Turli baxtsiz hodisalardan jabrlanganlarni himoya qilamiz.": { ru: "Защищаем пострадавших от различных несчастных случаев.", en: "We defend victims of various incidents." },
    "muvaffaqiyatli ish": { ru: "успешных дел", en: "successful cases" },
    "Mehnat huquqi": { ru: "Трудовое право", en: "Labor Law" },
    "Ish joyidagi jarohat, nohaq ishdan bo'shatish, ish haqi to'lanmasligi va mehnat shartnomasi nizolarida ishchilarni himoya qilamiz.": { ru: "Защищаем работников при травмах на рабочем месте, незаконном увольнении, невыплате зарплаты и спорах по трудовому договору.", en: "We protect workers in workplace injuries, wrongful dismissal, unpaid wages and labor contract disputes." },
    "Ish joyi xavfsizligi": { ru: "Безопасность на рабочем месте", en: "Workplace safety" },
    "Nohaq ishdan bo'shatish": { ru: "Незаконное увольнение", en: "Wrongful dismissal" },
    "Mehnat shartnomasi nizolari": { ru: "Споры по трудовому договору", en: "Labor contract disputes" },
    "Mulk va uy-joy huquqi": { ru: "Имущественное и жилищное право", en: "Property and Housing Law" },
    "Uy-joy sotib olish-sotish nizolari, ijaraga berish muammolari, mulk chegarasi va binoning javobgarligi masalalarida professional yordamiz.": { ru: "Профессионально помогаем в спорах о купле-продаже жилья, проблемах аренды, границах собственности и ответственности владельцев помещений.", en: "We professionally assist with home purchase-sale disputes, rental issues, property boundaries and premises liability." },
    "Uy-joy nizolari": { ru: "Жилищные споры", en: "Housing disputes" },
    "Ijara muammolari": { ru: "Проблемы аренды", en: "Rental issues" },
    "Mulk chegarasi nizolari": { ru: "Споры о границах собственности", en: "Property boundary disputes" },
    "Bino xavfsizligi": { ru: "Безопасность зданий", en: "Building safety" },
    "Tibbiy beparvolik": { ru: "Врачебная халатность", en: "Medical Malpractice" },
    "Shifokor xatosi, noto'g'ri tashxis, operatsiya paytidagi beparvolik va tibbiy muassasaning javobgarligi bo'yicha da'volar.": { ru: "Иски о врачебных ошибках, неверном диагнозе, халатности во время операции и ответственности медучреждения.", en: "Claims for doctor error, misdiagnosis, surgical negligence and medical facility liability." },
    "Shifokor xatosi": { ru: "Врачебная ошибка", en: "Doctor error" },
    "Noto'g'ri tashxis": { ru: "Неверный диагноз", en: "Misdiagnosis" },
    "Operatsiya jarohatlari": { ru: "Операционные травмы", en: "Surgical injuries" },
    "Kasalxona javobgarligi": { ru: "Ответственность больницы", en: "Hospital liability" },
    "Fuqarolik nizolari": { ru: "Гражданские споры", en: "Civil Disputes" },
    "Shartnoma buzilishi, mol-mulk zarar ko'rishi, mahsulot javobgarligi va boshqa fuqarolik da'volari bo'yicha sud vakillik.": { ru: "Судебное представительство по нарушению договоров, ущербу имуществу, ответственности за продукцию и другим гражданским искам.", en: "Court representation for breach of contract, property damage, product liability and other civil claims." },
    "Shartnoma nizolari": { ru: "Договорные споры", en: "Contract disputes" },
    "Zarar undirish": { ru: "Взыскание ущерба", en: "Damage recovery" },
    "Iste'molchi huquqlari": { ru: "Права потребителей", en: "Consumer rights" },
    "Oila huquqi": { ru: "Семейное право", en: "Family Law" },
    "Ajralish, nafaqa, bolaning vasiyati, meros bo'linishi va oilaviy mulkka oid nizolarda insoniy va professional yondashuv.": { ru: "Человечный и профессиональный подход в спорах о разводе, алиментах, опеке над ребёнком, разделе наследства и семейного имущества.", en: "A humane and professional approach in disputes over divorce, alimony, child custody, inheritance and family property division." },
    "Ajralish ishlari": { ru: "Бракоразводные дела", en: "Divorce cases" },
    "Bola vasiyati": { ru: "Опека над ребёнком", en: "Child custody" },
    "Meros nizolari": { ru: "Споры о наследстве", en: "Inheritance disputes" },
    "Nafaqa masalalari": { ru: "Вопросы алиментов", en: "Alimony matters" },
    /* ---- Qo'shimcha amaliyot yo'nalishlari (PRACTICES) ---- */
    "Jinoiy-huquqiy himoya va White-Collar Crime": { ru: "Уголовно-правовая защита и White-Collar Crime", en: "Criminal Defense & White-Collar Crime" },
    "Boshqaruvchi sherikning yetakchi ixtisosligi — jinoyat ishlarining barcha bosqichlarida himoya va korporativ tekshiruvlar.": { ru: "Ведущая специализация управляющего партнёра — защита на всех стадиях уголовного судопроизводства и корпоративные расследования.", en: "The managing partner's lead specialization — defense at every stage of criminal proceedings and corporate investigations." },
    "Jinoyat ishlari bo'yicha himoya": { ru: "Защита по уголовным делам", en: "Criminal defense" },
    "Iqtisodiy va mansabdorlik jinoyatlari": { ru: "Экономические и должностные преступления", en: "Economic & official crimes" },
    "Komplayens va ichki tekshiruvlar": { ru: "Комплаенс и внутренние расследования", en: "Compliance & internal investigations" },
    "Global mobillik va vizaviy xizmatlar «kalit topshirish»": { ru: "Глобальная мобильность и визовые услуги «под ключ»", en: "Global Mobility & Turnkey Visa Services" },
    "Viza, VNJ va fuqarolik masalalarini birinchi bosqichdan natijagacha to'liq hamrohlik bilan hal qilamiz.": { ru: "Решаем вопросы виз, ВНЖ и гражданства с полным сопровождением от первого этапа до результата.", en: "We handle visa, residence permit and citizenship matters with full support from the first step to the result." },
    "Barcha toifadagi vizalarni rasmiylashtirish": { ru: "Оформление всех категорий виз", en: "All visa categories" },
    "VNJ va fuqarolik (O'zbekiston, Turkiya, Ozarbayjon)": { ru: "ВНЖ и гражданство (Узбекистан, Турция, Азербайджан)", en: "Residence permit & citizenship (Uzbekistan, Turkey, Azerbaijan)" },
    "Pasport va rezidensiya masalalari": { ru: "Паспорта и резиденция", en: "Passports & residency" },
    "Ko'chishda soliq rejalashtirish": { ru: "Налоговое планирование при переезде", en: "Tax planning on relocation" },
    "Korporativ huquq va M&A": { ru: "Корпоративное право и M&A", en: "Corporate Law & M&A" },
    "Investitsion risklarni baholashdan transchegaraviy bitimlargacha biznesni to'liq huquqiy qo'llab-quvvatlash.": { ru: "Полное юридическое сопровождение бизнеса — от оценки инвестиционных рисков до трансграничных сделок.", en: "Full legal support for business — from investment-risk assessment to cross-border deals." },
    "Yuridik audit (Due Diligence)": { ru: "Юридический аудит (Due Diligence)", en: "Legal audit (Due Diligence)" },
    "Qo'shilish va yutib olishlar (M&A)": { ru: "Слияния и поглощения (M&A)", en: "Mergers & acquisitions (M&A)" },
    "Korporativ boshqaruv va minoritarlar himoyasi": { ru: "Корпоративное управление и защита миноритариев", en: "Corporate governance & minority protection" },
    "Innovatsiyalar, raqamli va kosmik huquq": { ru: "Инновации, цифровое и космическое право", en: "Innovation, Digital & Space Law" },
    "Boshqaruvchi sherikning noyob nishasi — texnologiya, ma'lumotlar va raqamli aktivlarni tartibga solish.": { ru: "Уникальная ниша управляющего партнёра — регулирование технологий, данных и цифровых активов.", en: "The managing partner's unique niche — regulation of technology, data and digital assets." },
    "Kiberhuquq va ma'lumotlarni himoya": { ru: "Киберправо и защита данных", en: "Cyber law & data protection" },
    "Kosmik huquq": { ru: "Космическое право", en: "Space law" },
    "Fintex va kriptovalyutalar": { ru: "Финтех и криптовалюты", en: "Fintech & cryptocurrencies" },
    "Ma'muriy huquq va transport": { ru: "Административное право и транспорт", en: "Administrative Law & Transport" },
    "Litsenziyalashdan tortib YTH va bojxona nizolarigacha davlat organlari bilan munosabatlarda himoya.": { ru: "Защита во взаимодействии с госорганами — от лицензирования до споров по ДТП и таможне.", en: "Protection in dealings with state bodies — from licensing to traffic-accident and customs disputes." },
    "Ma'muriy protseduralar va litsenziyalash": { ru: "Административные процедуры и лицензирование", en: "Administrative procedures & licensing" },
    "YTH va huquqdan mahrum qilishda himoya": { ru: "Защита при ДТП и лишении прав", en: "Defense in traffic accidents & license revocation" },
    "Bojxona huquqi va TIF": { ru: "Таможенное право и ВЭД", en: "Customs law & foreign trade" },
    "Soliqlar, moliya va kadrlar": { ru: "Налоги, финансы и кадры", en: "Tax, Finance & HR" },
    "Soliq optimizatsiyasi, moliyaviy huquq va kadrlar hujjatlarini yagona tizimda yuritamiz.": { ru: "Ведём в единой системе налоговую оптимизацию, финансовое право и кадровое делопроизводство.", en: "We manage tax optimization, financial law and HR administration in a single system." },
    "Soliq maslahati va optimizatsiya": { ru: "Налоговое консультирование и оптимизация", en: "Tax advisory & optimization" },
    "Bank va moliya huquqi": { ru: "Банковское и финансовое право", en: "Banking & finance law" },
    "Kadrlar ma'muriyatchiligi": { ru: "Кадровое администрирование", en: "HR administration" },
    "Shaxsiy kapital (Private Client)": { ru: "Частный капитал (Private Client)", en: "Private Client" },
    "VIP-mijozlar uchun oilaviy aktivlar, meros va shaxsiy kapitalni to'liq maxfiylikda boshqarish.": { ru: "Управление семейными активами, наследством и частным капиталом VIP-клиентов с полной конфиденциальностью.", en: "Managing family assets, inheritance and private capital for VIP clients with full confidentiality." },
    "Oila va xalqaro meros huquqi": { ru: "Семейное и международное наследственное право", en: "Family & international inheritance law" },
    "Shaxsiy kapitalni boshqarish (trast va fondlar)": { ru: "Управление частным капиталом (трасты и фонды)", en: "Private capital management (trusts & funds)" },
    "Intellektual mulk (IP) va innovatsiyalarni himoya": { ru: "Интеллектуальная собственность (IP) и защита инноваций", en: "Intellectual Property (IP) & Innovation Protection" },
    "Tovar belgilari, patentlar va mualliflik huquqlarini ro'yxatga olish, monetizatsiya va kontrafaktdan himoya.": { ru: "Регистрация товарных знаков, патентов и авторских прав, монетизация и защита от контрафакта.", en: "Registration of trademarks, patents and copyrights, monetization and protection against counterfeiting." },
    "Strategik IP himoyasi": { ru: "Стратегическая защита IP", en: "Strategic IP protection" },
    "Monetizatsiya va litsenziyalash": { ru: "Монетизация и лицензирование", en: "Monetization & licensing" },
    "Kontrafaktga qarshi kurash": { ru: "Борьба с контрафактом", en: "Anti-counterfeiting" },
    "IP-audit (Due Diligence)": { ru: "IP-аудит (Due Diligence)", en: "IP audit (Due Diligence)" },
    "Qarzdorlikni undirish va tijoriy nizolar": { ru: "Взыскание задолженности и коммерческие споры", en: "Debt Recovery & Commercial Disputes" },
    "Debitorlik qarzini undirish va aktivlarni qaytarish, jumladan murakkab ko'pyurisdiksiyali nizolarda.": { ru: "Взыскание дебиторской задолженности и возврат активов, в том числе в сложных многоюрисдикционных спорах.", en: "Recovery of receivables and assets, including complex multi-jurisdictional disputes." },
    "Debt Recovery — qarz undirish": { ru: "Debt Recovery — взыскание долгов", en: "Debt Recovery" },
    "Asset Recovery — aktivlarni qidirish va arest": { ru: "Asset Recovery — розыск и арест активов", en: "Asset Recovery — tracing & freezing assets" },
    "TIF doirasida undiruv": { ru: "Взыскание в рамках ВЭД", en: "Recovery in foreign trade" },
    "Oila huquqi va aliment majburiyatlari": { ru: "Семейное право и алиментные обязательства", en: "Family Law & Alimony Obligations" },
    "VIP-mijozlar uchun aliment, mol-mulkni bo'lish va nikoh shartnomalari — to'liq maxfiylik bilan.": { ru: "Алименты, раздел имущества и брачные контракты для VIP-клиентов — с полной конфиденциальностью.", en: "Alimony, property division and marriage contracts for VIP clients — with full confidentiality." },
    "Aliment va ta'minot": { ru: "Алименты и содержание", en: "Alimony & maintenance" },
    "Mol-mulkni bo'lish (xalqaro aktivlar)": { ru: "Раздел имущества (международные активы)", en: "Property division (international assets)" },
    "Nikoh shartnomalari (prenup/postnup)": { ru: "Брачные контракты (пренуп/постнуп)", en: "Marriage contracts (prenup/postnup)" },
    "Global mobillik va vizaviy xizmatlar": { ru: "Глобальная мобильность и визовые услуги", en: "Global Mobility & Visa Services" },
    "O'zbekiston, Turkiya va Ozarbayjonga viza, VNJ, fuqarolik va relokatsiya «kalit topshirish» tamoyilida.": { ru: "Визы, ВНЖ, гражданство и релокация в Узбекистан, Турцию и Азербайджан «под ключ».", en: "Visas, residence permits, citizenship and relocation to Uzbekistan, Turkey and Azerbaijan — turnkey." },
    "Viza va VNJ rasmiylashtirish": { ru: "Оформление виз и ВНЖ", en: "Visa & residence permit processing" },
    "Fuqarolik va relokatsiya": { ru: "Гражданство и релокация", en: "Citizenship & relocation" },
    "O'zbekiston, Turkiya, Ozarbayjon": { ru: "Узбекистан, Турция, Азербайджан", en: "Uzbekistan, Turkey, Azerbaijan" },
    "Jarayon": { ru: "Процесс", en: "Process" },
    "Biz bilan ishlash bosqichlari": { ru: "Этапы работы с нами", en: "Steps of Working With Us" },
    "Oddiy va shaffof — sizga faqat gaplashish kerak": { ru: "Просто и прозрачно — вам нужно только поговорить", en: "Simple and transparent — all you have to do is talk" },
    "Birinchi qo'ng'iroq yoki uchrashuvda ishingizni bepul baholaymiz.": { ru: "При первом звонке или встрече мы бесплатно оценим ваше дело.", en: "At the first call or meeting we evaluate your case for free." },
    "Ish tahlili": { ru: "Анализ дела", en: "Case Analysis" },
    "Barcha dalil-isbotlarni to'plash va strategiya ishlab chiqish.": { ru: "Сбор всех доказательств и разработка стратегии.", en: "Gathering all evidence and developing a strategy." },
    "Muzokara yoki sud": { ru: "Переговоры или суд", en: "Negotiation or Trial" },
    "Avval kelishuv; zarur bo'lsa sudda qat'iy himoya qilamiz.": { ru: "Сначала урегулирование; при необходимости решительно защищаем в суде.", en: "Settlement first; if needed, we firmly defend in court." },
    "G'alaba & to'lov": { ru: "Победа & оплата", en: "Victory & Payment" },
    "Kompensatsiya undirilgandan so'ng g'anorar olinadi.": { ru: "Гонорар берётся только после взыскания компенсации.", en: "The fee is taken only after compensation is recovered." },
    "Ishingizni bepul baholang": { ru: "Оцените ваше дело бесплатно", en: "Get Your Case Evaluated Free" },
    "Bugun bog'laning — birinchi qadam sizdan, qolgani bizdan": { ru: "Свяжитесь сегодня — первый шаг за вами, остальное за нами", en: "Contact us today — the first step is yours, the rest is ours" },

    /* ---- FAQ ---- */
    "Savollar": { ru: "Вопросы", en: "Questions" },
    "Eng ko'p uchraydigan savollarga javoblar. Agar savolingiz javobsiz qolgan bo'lsa, biz bilan bog'laning.": { ru: "Ответы на самые частые вопросы. Если ваш вопрос остался без ответа, свяжитесь с нами.", en: "Answers to the most common questions. If your question remains unanswered, contact us." },
    "Shaxsiy jarohat bo'yicha da'vo qanday ochiladi?": { ru: "Как подать иск о личной травме?", en: "How is a personal injury claim filed?" },
    "Shaxsiy jarohat bo'yicha da'vo ochish uchun avval hujjatlarni to'plash kerak: tibbiy xulosa, voqea joyi fotosuratlari, guvohlar ma'lumotlari va sug'urta kompaniyasi javoblari. Keyin tajribali advokat bilan maslahatlashing va sudga ariza topshiring. Bizning firmamiz barcha bosqichlarda sizga yordam beradi.": { ru: "Чтобы подать иск о личной травме, сначала нужно собрать документы: медицинское заключение, фотографии с места происшествия, данные свидетелей и ответы страховой компании. Затем проконсультируйтесь с опытным адвокатом и подайте заявление в суд. Наша фирма поможет вам на всех этапах.", en: "To file a personal injury claim, you first need to gather documents: a medical report, photos of the scene, witness information and the insurer's responses. Then consult an experienced attorney and file with the court. Our firm helps you at every stage." },
    "Da'vo muddatlari qancha?": { ru: "Каковы сроки исковой давности?", en: "What are the claim deadlines?" },
    "O'zbekiston qonunchiligiga ko'ra, shaxsiy jarohat bo'yicha da'vo muddati 3 yil. Lekin ba'zi hollarda bu muddat qisqarishi yoki uzayishi mumkin. Shuning uchun iloji boricha tezroq advokat bilan bog'lanish tavsiya etiladi.": { ru: "Согласно законодательству Узбекистана, срок исковой давности по личным травмам составляет 3 года. Однако в некоторых случаях этот срок может сокращаться или продлеваться. Поэтому рекомендуется как можно скорее связаться с адвокатом.", en: "Under Uzbek law, the statute of limitations for personal injury is 3 years. However, in some cases this period may be shortened or extended. Therefore it is advised to contact an attorney as soon as possible." },
    "Kompensatsiya miqdori qanday hisoblanadi?": { ru: "Как рассчитывается размер компенсации?", en: "How is the compensation amount calculated?" },
    "Kompensatsiya miqdori bir nechta omillarga bog'liq: jarohat darajasi, davolanish xarajatlari, bo'sh vaqt boy berilgan daromad, kelajakdagi tibbiy xarajatlar va og'riq-qayg'u uchun tazminat. Har bir holat alohida baholanadi.": { ru: "Размер компенсации зависит от нескольких факторов: тяжести травмы, расходов на лечение, упущенного дохода, будущих медицинских расходов и возмещения за боль и страдания. Каждый случай оценивается индивидуально.", en: "The compensation amount depends on several factors: severity of injury, treatment costs, lost income, future medical expenses and compensation for pain and suffering. Each case is assessed individually." },
    "Sug'urta kompaniyasi to'lovni rad etsa nima qilish kerak?": { ru: "Что делать, если страховая компания отказывает в выплате?", en: "What should I do if the insurer denies payment?" },
    "Agar sug'urta kompaniyasi to'lovni asossiz rad etsa, biz sud orqali ularni majbur qilamiz. Ko'p hollarda sud jarayonida sug'urta kompaniyalari kelishuvga rozi bo'lishadi. Biz 15 yillik tajriba bilan bunday ishlami muvaffaqiyatli olib boramiz.": { ru: "Если страховая компания необоснованно отказывает в выплате, мы принудим их через суд. Во многих случаях в ходе судебного процесса страховые компании соглашаются на урегулирование. С 15-летним опытом мы успешно ведём такие дела.", en: "If an insurer unreasonably denies payment, we compel them through the courts. In many cases insurers agree to settle during litigation. With 15 years of experience, we handle such cases successfully." },
    "Konsultatsiya pullikmi?": { ru: "Консультация платная?", en: "Is the consultation paid?" },
    "Yo'q! Birinchi konsultatsiyamiz butunlay bepul. Sizning ishingizni tinglaymiz, imkoniyatlarni baholaymiz va qanday yordam bera olishimizni tushuntiramiz. To'lov faqat muvaffaqiyatli natijadan keyin amalga oshiriladi.": { ru: "Нет! Наша первая консультация полностью бесплатна. Мы выслушаем ваше дело, оценим возможности и объясним, чем можем помочь. Оплата производится только после успешного результата.", en: "No! Our first consultation is completely free. We listen to your case, assess the options and explain how we can help. Payment is made only after a successful outcome." },
    "Yutmasak to'lov qilishim kerakmi?": { ru: "Нужно ли платить, если мы не выиграем?", en: "Do I have to pay if we don't win?" },
    "Yo'q! Bizning \"yutmasak — to'lov yo'q\" tamoyilimiz bor. G'alaba qozonmasak, sizdan hech qanday to'lov olinmaydi. Bizning daromadimiz sizning muvaffaqiyatingizga bog'liq.": { ru: "Нет! У нас действует принцип «не выиграем — оплаты нет». Если мы не победим, с вас не возьмут никакой оплаты. Наш доход зависит от вашего успеха.", en: "No! We have a \"no win — no fee\" principle. If we don't win, you are charged nothing. Our income depends on your success." },
    "Mehnat huquqi bo'yicha nima yordam bera olasiz?": { ru: "Чем вы можете помочь по трудовому праву?", en: "What help can you provide in labor law?" },
    "Ishdan nohaq bo'shatish, ish haqi to'lanmasligi, ish joyi xavfsizligi buzilishi, diskriminatsiya va boshqa mehnat huquqi masalalarida ish beruvchiga qarshi da'vo ochish, sulh kelishuvlari va sudda vakillik qilamiz.": { ru: "Мы подаём иски против работодателя, заключаем мировые соглашения и представляем вас в суде по вопросам незаконного увольнения, невыплаты зарплаты, нарушения безопасности труда, дискриминации и другим трудовым вопросам.", en: "We file claims against employers, reach settlements and represent you in court on wrongful dismissal, unpaid wages, workplace safety violations, discrimination and other labor matters." },
    "Oila huquqi bo'yicha ajralish qanday amalga oshiriladi?": { ru: "Как происходит развод в семейном праве?", en: "How is a divorce carried out under family law?" },
    "Ajralish ham ixtiyoriy (kelishuvli), ham sud orqali amalga oshirilishi mumkin. Bolalar vasiyati, nafaqa miqdori va mulk bo'linishi masalalarini hal qilamiz. Har bir holat uchun individual yondashuv qo'llaniladi.": { ru: "Развод может быть как добровольным (по соглашению), так и через суд. Мы решаем вопросы опеки над детьми, размера алиментов и раздела имущества. К каждому случаю применяется индивидуальный подход.", en: "A divorce can be carried out either voluntarily (by agreement) or through the courts. We handle child custody, alimony amounts and property division. An individual approach is applied to each case." },
    "Boshqa savollaringiz bormi?": { ru: "Есть другие вопросы?", en: "Have other questions?" },
    "Bepul konsultatsiya uchun hozir bog'laning": { ru: "Свяжитесь сейчас для бесплатной консультации", en: "Contact us now for a free consultation" },
    "Qo'ng'iroq qiling": { ru: "Позвоните", en: "Call Now" },

    /* ---- Huquqiy manbalar ---- */
    "O'zbekiston Respublikasining asosiy qonunlari va me'yoriy hujjatlari bilan tanishing.": { ru: "Ознакомьтесь с основными законами и нормативными актами Республики Узбекистан.", en: "Get acquainted with the main laws and regulations of the Republic of Uzbekistan." },
    "Konstitutsiya": { ru: "Конституция", en: "Constitution" },
    "O'zbekiston Respublikasi Konstitutsiyasi — davlatning asosiy qonuni": { ru: "Конституция Республики Узбекистан — основной закон государства", en: "The Constitution of the Republic of Uzbekistan — the state's fundamental law" },
    "Fuqarolik kodeksi": { ru: "Гражданский кодекс", en: "Civil Code" },
    "Fuqarolik huquqi, shartnomalar, mulk huquqi va meros masalalari": { ru: "Гражданское право, договоры, право собственности и вопросы наследства", en: "Civil law, contracts, property rights and inheritance matters" },
    "Oila kodeksi": { ru: "Семейный кодекс", en: "Family Code" },
    "Nikoh, ajralish, bolalar huquqlari, vasiyatlık va nafaqa masalalari": { ru: "Брак, развод, права детей, опека и вопросы алиментов", en: "Marriage, divorce, children's rights, guardianship and alimony matters" },
    "Mehnat kodeksi": { ru: "Трудовой кодекс", en: "Labor Code" },
    "Ish shartnomasi, ish haqi, mehnat sharoitlari va huquqlar": { ru: "Трудовой договор, зарплата, условия труда и права", en: "Employment contracts, wages, working conditions and rights" },
    "Sud to'g'risida": { ru: "О судах", en: "On the Courts" },
    "Sud tizimi, sudlov muddatlari va sud qarorlari": { ru: "Судебная система, сроки судопроизводства и судебные решения", en: "The court system, procedural deadlines and court decisions" },
    "Jinoiy kodeks": { ru: "Уголовный кодекс", en: "Criminal Code" },
    "Jinoiy javobgarlik, jazolar va protsessual normalar": { ru: "Уголовная ответственность, наказания и процессуальные нормы", en: "Criminal liability, penalties and procedural rules" },
    "Yo'l harakati qoidalari": { ru: "Правила дорожного движения", en: "Traffic Rules" },
    "Avtomobil harakati, yo'l-transport hodisalari va javobgarlik": { ru: "Автомобильное движение, ДТП и ответственность", en: "Vehicle traffic, road accidents and liability" },
    "Tibbiy xizmatlar to'g'risida": { ru: "О медицинских услугах", en: "On Medical Services" },
    "Tibbiy yordam huquqlari va shifokor javobgarligi": { ru: "Права на медицинскую помощь и ответственность врача", en: "Rights to medical care and doctor liability" },
    "Uy-joy qonunchiligi": { ru: "Жилищное законодательство", en: "Housing Legislation" },
    "Mulk huquqi, ijaraga berish va uy-joy nizolari": { ru: "Право собственности, аренда и жилищные споры", en: "Property rights, leasing and housing disputes" },
    "Foydali havolalar": { ru: "Полезные ссылки", en: "Useful Links" },
    "O'zbekiston Qonunlari Milliy bazasi": { ru: "Национальная база законов Узбекистана", en: "National Database of Uzbek Legislation" },
    "Oliy Sud rasmiy sayti": { ru: "Официальный сайт Верховного суда", en: "Supreme Court official website" },
    "Advokatlar Palatasi": { ru: "Палата адвокатов", en: "Chamber of Advocates" },
    "Bosh prokuratura": { ru: "Генеральная прокуратура", en: "Prosecutor General's Office" },
    "Sud qarorlari bazasi": { ru: "База судебных решений", en: "Database of court decisions" },
    "Iste'molchilar huquqlari": { ru: "Права потребителей", en: "Consumer rights" },

    /* ---- Ofislar ---- */
    "Biz bilan shaxsan uchrashing": { ru: "Встретьтесь с нами лично", en: "Meet Us in Person" },
    "Bizning": { ru: "Наши", en: "Our" },
    "Ofislarimiz": { ru: "офисы", en: "Offices" },
    "Zamonaviy jihozlangan, qulay joylarda va tajribali mutaxassislar bilan to'ldirilgan ofislarimizda sizga eng yaxshi xizmat ko'rsatamiz.": { ru: "В наших современно оборудованных, удобно расположенных офисах с опытными специалистами мы окажем вам лучший сервис.", en: "In our modern, conveniently located offices staffed with experienced specialists, we provide you the best service." },
    "Shahar": { ru: "Города", en: "Cities" },
    "Advokat": { ru: "Адвокатов", en: "Attorneys" },
    "Toshkent": { ru: "Ташкент", en: "Tashkent" },
    "Bosh ofis": { ru: "Главный офис", en: "Head Office" },
    "Samarqand": { ru: "Самарканд", en: "Samarkand" },
    "Navoiy": { ru: "Навои", en: "Navoi" },
    "Yunusobod tumani, Amir Temur shoh ko'chasi 107": { ru: "Юнусабадский район, проспект Амира Темура 107", en: "Yunusobod district, Amir Temur Avenue 107" },
    "Dush - Juma: 09:00 - 18:00": { ru: "Пн - Пт: 09:00 - 18:00", en: "Mon - Fri: 09:00 - 18:00" },
    "Jamoa": { ru: "Команда", en: "Team" },
    "15 nafar advokat": { ru: "15 адвокатов", en: "15 attorneys" },
    "Email": { ru: "Эл. почта", en: "Email" },
    "Ofis imkoniyatlari": { ru: "Возможности офиса", en: "Office Amenities" },
    "Tezkor Wi-Fi": { ru: "Быстрый Wi-Fi", en: "Fast Wi-Fi" },
    "Bepul parking": { ru: "Бесплатная парковка", en: "Free parking" },
    "Mehmondo'st": { ru: "Гостеприимство", en: "Hospitable" },
    "Merosiz kirish": { ru: "Доступная среда", en: "Step-free access" },
    "Video-konferensiya": { ru: "Видеоконференция", en: "Video conferencing" },
    "Konditsioner": { ru: "Кондиционер", en: "Air conditioning" },
    "Xizmatlar": { ru: "Услуги", en: "Services" },
    "Shaxsiy jarohat da'volari": { ru: "Иски о личных травмах", en: "Personal injury claims" },
    "Fuqarolik ishlari": { ru: "Гражданские дела", en: "Civil cases" },
    "Meros masalalari": { ru: "Вопросы наследства", en: "Inheritance matters" },
    "Mulk huquqi": { ru: "Право собственности", en: "Property rights" },
    "Qo'ng'iroq": { ru: "Позвонить", en: "Call" },
    "Uchrashuv": { ru: "Встреча", en: "Appointment" },
    "Yo'nalish": { ru: "Маршрут", en: "Directions" },
    "Samarqand shahri": { ru: "город Самарканд", en: "Samarkand city" },
    "O'zbekiston ko'chasi 45": { ru: "улица Узбекистан 45", en: "Uzbekistan Street 45" },
    "Dush - Juma: 09:00 - 17:00": { ru: "Пн - Пт: 09:00 - 17:00", en: "Mon - Fri: 09:00 - 17:00" },
    "8 nafar mutaxassis": { ru: "8 специалистов", en: "8 specialists" },
    "Bepul maslahat": { ru: "Бесплатная консультация", en: "Free consultation" },
    "Hujjat tayyorlash": { ru: "Подготовка документов", en: "Document preparation" },
    "Sud vakilligi": { ru: "Судебное представительство", en: "Court representation" },
    "Konsultatsiya": { ru: "Консультация", en: "Consultation" },
    "Navoiy shahri": { ru: "город Навои", en: "Navoi city" },
    "Istiqlol ko'chasi 12": { ru: "улица Истиклол 12", en: "Istiqlol Street 12" },
    "5 nafar mutaxassis": { ru: "5 специалистов", en: "5 specialists" },
    "Maslahat": { ru: "Консультация", en: "Advice" },
    "Hujjatlashtirish": { ru: "Оформление документов", en: "Documentation" },
    "Alohida uchrashuv": { ru: "Индивидуальная встреча", en: "Private meeting" },
    "Uyda uchrashuv": { ru: "Встреча на дому", en: "Home Visit" },
    "Kelishuv asosida ixtiyoriy manzilga chiqamiz": { ru: "По договорённости выезжаем по любому адресу", en: "By arrangement, we travel to any address" },

    /* ---- Floating buttons ---- */
    "Tema almashtirish": { ru: "Сменить тему", en: "Switch theme" },
    "Back to top": { ru: "Наверх", en: "Back to top" }
  };

  /* ----- Dvigatel ----- */
  function norm(s) {
    return (s || "")
      .replace(/[‘’ʻʼʹ`´]/g, "'")
      .replace(/\s+/g, " ")
      .trim();
  }

  var D = {};
  for (var k in T) { if (T.hasOwnProperty(k)) D[norm(k)] = T[k]; }

  var ATTRS = ["placeholder", "title", "aria-label"];
  var textNodes = [];
  var attrNodes = [];

  function collect() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = n.parentNode;
        if (!p) return NodeFilter.FILTER_REJECT;
        var tag = p.nodeName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return NodeFilter.FILTER_REJECT;
        if (p.closest && p.closest("[data-i18n-skip]")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = walker.nextNode())) {
      if (D[norm(n.nodeValue)]) textNodes.push({ node: n, orig: n.nodeValue });
    }
    ATTRS.forEach(function (a) {
      var els = document.querySelectorAll("[" + a + "]");
      Array.prototype.forEach.call(els, function (el) {
        if (el.closest && el.closest("[data-i18n-skip]")) return;
        var v = el.getAttribute(a);
        if (v && D[norm(v)]) attrNodes.push({ el: el, attr: a, orig: v });
      });
    });
  }

  function apply(lang) {
    if (lang !== "ru" && lang !== "en") lang = "uz";
    textNodes.forEach(function (t) {
      if (lang === "uz") { t.node.nodeValue = t.orig; return; }
      var e = D[norm(t.orig)];
      var tr = e && e[lang];
      if (tr) {
        var lead = (t.orig.match(/^\s*/) || [""])[0];
        var trail = (t.orig.match(/\s*$/) || [""])[0];
        t.node.nodeValue = lead + tr + trail;
      } else {
        t.node.nodeValue = t.orig;
      }
    });
    attrNodes.forEach(function (t) {
      if (lang === "uz") { t.el.setAttribute(t.attr, t.orig); return; }
      var e = D[norm(t.orig)];
      t.el.setAttribute(t.attr, (e && e[lang]) || t.orig);
    });
    document.documentElement.lang = lang;
    var btns = document.querySelectorAll(".lang-switch__btn");
    Array.prototype.forEach.call(btns, function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });
  }

  function injectStyles() {
    if (document.getElementById("i18n-style")) return;
    var css =
      ".lang-switch{display:inline-flex;gap:4px;align-items:center}" +
      ".lang-switch__btn{background:transparent;border:1px solid rgba(201,168,76,.4);color:#bbb;font-size:11px;font-weight:700;letter-spacing:.5px;padding:3px 8px;border-radius:4px;cursor:pointer;line-height:1;transition:all .2s;font-family:inherit}" +
      ".lang-switch__btn:hover{color:#fff;border-color:var(--gold,#c9a84c)}" +
      ".lang-switch__btn.active{background:var(--gold,#c9a84c);color:#111;border-color:var(--gold,#c9a84c)}" +
      ".lang-switch--mobile{margin-top:14px;padding-top:14px;border-top:1px solid #1e1e1e}";
    var s = document.createElement("style");
    s.id = "i18n-style";
    s.textContent = css;
    document.head.appendChild(s);
  }

  function init() {
    injectStyles();
    collect();
    apply("uz");
    document.addEventListener("click", function (ev) {
      var btn = ev.target.closest && ev.target.closest(".lang-switch__btn");
      if (btn) { ev.preventDefault(); apply(btn.getAttribute("data-lang")); }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.setSiteLang = apply;
})();
