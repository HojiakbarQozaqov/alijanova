/* ============================================================
   tr-catalog.js — Türkiye'de Avukatlık Hizmetleri Kataloğu
   ============================================================ */

// ─── DATA ───────────────────────────────────────────────────

const TR_SECTIONS = [
  {
    id: '01',
    title: "Medeni Hukuk Davaları",
    icon: "fas fa-balance-scale",
    color: "#4a90d9",
    normativ: "Türk Medeni Kanunu (TMK No. 4721); Türk Borçlar Kanunu (TBK No. 6098); Hukuk Muhakemeleri Kanunu (HMK No. 6100).",
    qamrov: "Kişisel ve mal varlığı hakları, borç ilişkileri, zarar, sözleşmeler, tüketici ve diğer medeni hukuk uyuşmazlıkları.",
    services: [
      { title: "Alacak Tahsili", desc: "Borç sözleşmesi, senet, hizmet veya mal teslimine dayalı belgeler kapsamında asıl alacak, faiz, temerrüt faizi ve cezanın tahsiline yönelik dava açılması ve yürütülmesi." },
      { title: "Maddi ve Manevi Tazminat Davası", desc: "Trafik kazası, iş kazası, haksız fiil veya sözleşmeye aykırılık sonucu uğranılan zararın hesaplanması, ispatlanması ve tazmini." },
      { title: "Sözleşmenin İptali veya Geçersizliği", desc: "Satış, bağış, kira, kefalet ve diğer sözleşmelerde hata, hile, ikrah, ehliyetsizlik veya kanuna aykırılık gerekçesiyle iptal davası açılması." },
      { title: "Sözleşmenin İfasını Talep", desc: "Sözleşme kapsamında mal teslimi, iş tamamlama, hizmet sunumu, mülkü iade veya diğer yükümlülüklerin aynen ifasının talep edilmesi." },
      { title: "Kişilik Hakkı ve İtibar Koruması", desc: "Hakaret, iftira veya yanlış bilgi yayılması durumunda düzeltme, özür ve tazminat talebinde bulunulması." },
      { title: "Sigorta Uyuşmazlıkları", desc: "Sigorta tazminatının reddedilmesi, düşürülmesi veya gecikmesi durumunda sigorta şirketiyle uyuşmazlığın yürütülmesi." },
      { title: "Tüketici Haklarının Korunması", desc: "Ayıplı mal, eksik hizmet, iade, değişim, tazminat ve ceza konularında tüketici adına hareket edilmesi." },
      { title: "Fiil Ehliyeti ve Hukuki Olgu Tespiti", desc: "Bir kişinin kısıtlı, kayıp veya ölmüş sayılması gibi işlemlerde mahkeme veya ilgili kurumlara başvuru belgelerinin hazırlanması." },
      { title: "Vesayet ve Kayyımlık İşlemleri", desc: "Vasi/kayyım atanması, vesayet makamlarıyla yazışmalar ve ilgili yargısal ya da idari süreçlerde temsil." },
      { title: "İcra ve Sonrası Aşama", desc: "İlam veya ilamsız takip başlatma, haciz işlemleri, ödeme planı, şikayet ve itiraz yollarının kullanılması." },
      { title: "İstinaf ve Temyiz", desc: "İlk derece mahkemesinin kararına karşı Bölge Adliye Mahkemesi ve Yargıtay nezdinde kanun yollarına başvurulması." },
      { title: "Dava Öncesi İhtar ve Uzlaşma", desc: "Dava açılmadan önce ihtarname, müzakere, arabuluculuk ve ödeme planı aracılığıyla uyuşmazlığın çözülmesi stratejisinin geliştirilmesi." }
    ]
  },
  {
    id: '02',
    title: "Ceza Davaları",
    icon: "fas fa-gavel",
    color: "#e74c3c",
    normativ: "Türk Ceza Kanunu (TCK No. 5237); Ceza Muhakemesi Kanunu (CMK No. 5271); Avukatlık Kanunu (No. 1136).",
    qamrov: "Şüpheli, sanık veya mağdur menfaatlerinin soruşturma ve yargılama aşamalarında korunması.",
    services: [
      { title: "Şüpheli ve Sanığın Müdafiliği", desc: "Gözaltından itibaren haklarının açıklanması, savunma pozisyonunun belirlenmesi ve tüm usul işlemlerinde katılım sağlanması." },
      { title: "Tutukluluk ve Koruma Tedbirlerine İtiraz", desc: "Tutuklama, adli kontrol, kefalet veya diğer koruma tedbirlerine itiraz edilmesi, değiştirilmesi ya da kaldırılması." },
      { title: "İfade ve Soruşturma İşlemlerinde Hazır Bulunma", desc: "Sorgu, yüzleştirme, yer gösterme, arama, el koyma, bilirkişi tayini gibi soruşturma işlemlerinde savunma." },
      { title: "Delillerin Değerlendirilmesi ve Hukuka Aykırılık", desc: "Hukuka aykırı elde edilen delillerin reddi, usul hatalarının tespiti ve savunmaya yarar delil toplanması." },
      { title: "Mağdur Vekili Sıfatıyla Katılım", desc: "Şikayet hazırlanması, davaya katılma, zarar hesabının sunulması ve fail aleyhine tazminat tedbirlerinin alınması." },
      { title: "Ekonomik Suçlar ve Görevi Kötüye Kullanma", desc: "Dolandırıcılık, zimmete geçirme, görevi kötüye kullanma, evrak sahteciliği ve benzeri suçlarda savunma veya temsil." },
      { title: "Çocuk ve Genç Sanık İşlemleri", desc: "Reşit olmayan kişilerin yer aldığı soruşturma ve yargılamada yasal güvencelerin sağlanmasının denetlenmesi." },
      { title: "Trafik ve Taksirli Suçlar", desc: "Trafik, iş güvenliği, taksirle yaralama ya da ölüme sebebiyet verme davalarında savunma yürütülmesi." },
      { title: "El Konulan Mal ve Mülke İlişkin Tedbirler", desc: "Tedbirlerin kaldırılması, malın iadesi, delil maddesi statüsünün yeniden değerlendirilmesi için dilekçe ve şikayet hazırlanması." },
      { title: "Savunma Beyanı ve Usul Belgeleri", desc: "Suçlamaya yanıt, talepler, itirazlar, son savunma ve diğer usul belgelerinin eksiksiz hazırlanması." },
      { title: "Karara İtiraz", desc: "İstinaf, temyiz veya yeniden yargılama yoluyla hüküm ve kararların bozulması için başvuru yapılması." },
      { title: "Ceza İnfazı Aşaması", desc: "Cezanın hafifletilmesi, koşullu tahliye, infaz şeklinin değiştirilmesi veya infaza ilişkin meselelerde hukuki yardım sağlanması." }
    ]
  },
  {
    id: '03',
    title: "Ticari ve İş Anlaşmazlıkları",
    icon: "fas fa-briefcase",
    color: "#27ae60",
    normativ: "Türk Ticaret Kanunu (TTK No. 6102); Hukuk Muhakemeleri Kanunu (HMK No. 6100); İflas ve İcra Kanunu (İİK No. 2004).",
    qamrov: "Girişimciler ve tüzel kişiler arasındaki sözleşmesel, kurumsal, yatırım ve diğer ticari uyuşmazlıklar.",
    services: [
      { title: "Tedarik, Hizmet ve Eser Sözleşmesi Uyuşmazlıkları", desc: "Sözleşmenin hiç veya gereği gibi ifa edilmemesi durumunda dava hazırlanması ve ticaret mahkemesinde temsil." },
      { title: "Alacak Tahsili", desc: "Şirket alacağı, faiz, gecikme zammı ve cezaların hesaplanması, ihtarname gönderilmesi ve mahkeme yoluyla tahsil." },
      { title: "Cezai Şart ve Zararların Tazmini", desc: "Sözleşmedeki ceza hükümlerinin, gerçek zararın ve yoksun kalınan kârın hukuki dayanakla talep edilmesi." },
      { title: "Sözleşmenin Uyarlanması veya Feshi", desc: "Değişen koşullar, karşı taraf ihlali veya mücbir sebep halinde sözleşmenin sona erdirilmesi veya yeniden müzakere edilmesi." },
      { title: "Şirketler Hukuku Uyuşmazlıkları", desc: "Genel kurul kararları, yönetim kurulu kararları, pay devri, yönetim organı yetkileri ve ortaklar arası uyuşmazlıkların yürütülmesi." },
      { title: "Ticaret Sicili ve İzinlere İlişkin Uyuşmazlıklar", desc: "Şirket tescilinin reddi, lisans/izin kararlarının ticari veya idari yolda yeniden incelenmesi." },
      { title: "Tahkim ve Hakem Kararlarına İlişkin İşlemler", desc: "Hakem kararının iptali veya tenfizi, tahkim şartlarının ve Türkiye Tahkim Merkezi sürecinin analizi." },
      { title: "Yabancı Yatırım ve Ortak Girişim Uyuşmazlıkları", desc: "Yerli ve yabancı yatırımcılar arasındaki anlaşmalar, pay devirleri, giriş ve çıkış koşullarında savunma." },
      { title: "Banka Hesaplarına Yönelik Tedbir Kararları", desc: "Hesap blokajı, işlem durdurma veya mal sınırlamasından doğan ticari sonuçların giderilmesi." },
      { title: "İflas ve Konkordato", desc: "Borçlu veya alacaklı adına konkordato, kayyımlık, tasfiye veya yeniden yapılandırma süreçlerine katılım." },
      { title: "Yabancı Mahkeme ve Tahkim Kararlarının Tanınması", desc: "Yabancı kararların Türkiye'de tanınması ve tenfizi için başvuru ile delil hazırlanması." },
      { title: "Dava Öncesi Ticari Müzakere", desc: "İhtarname, sulh, ödeme planı, risk paylaşımı ve arabuluculuk yoluyla uyuşmazlığın dava öncesinde çözülmesi." }
    ]
  },
  {
    id: '04',
    title: "Aile Hukuku",
    icon: "fas fa-heart",
    color: "#e91e8c",
    normativ: "Türk Medeni Kanunu — Aile Hukuku Kitabı (TMK No. 4721); Hukuk Muhakemeleri Kanunu (HMK No. 6100).",
    qamrov: "Evlilik, boşanma, çocuklar, nafaka, eş mülkiyet rejimi ve aile hukuku ilişkileri.",
    services: [
      { title: "Boşanma Davası", desc: "Anlaşmalı veya çekişmeli boşanma koşullarının tespiti, dava hazırlanması ve yargılama sürecinin yürütülmesi." },
      { title: "Evliliğin İptali", desc: "Sahte evlilik, zorla evlendirme, kanuna aykırılık veya ehliyet sorunları halinde evliliğin butlanının talep edilmesi." },
      { title: "Nafaka Talebi", desc: "Küçük çocuk, bakıma muhtaç eş veya diğer yasal dayanaklar kapsamında nafaka belirlenmesi ve tahsili." },
      { title: "Nafaka Miktarının Değiştirilmesi veya Nafaka Borcunun Tahsili", desc: "Gelir değiştiğinde nafakanın artırılması/azaltılması, nafaka borcu ve faizi meselesinin gündeme getirilmesi." },
      { title: "Evlilik Birliği Mallarının Tasfiyesi", desc: "Evlilik süresinde edinilen mal, borç ve yatırımların analizi ile payların mahkemede belirlenmesi." },
      { title: "Evlilik Sözleşmesi", desc: "Evlilik öncesi veya sırasında düzenlenecek mal rejimi, ayrı mal ve sorumluluk kurallarının kaleme alınması." },
      { title: "Velayet ve Kişisel İlişki Düzeni", desc: "Çocuğun hangi ebeveynde kalacağı, diğer tarafın görüşme düzeni ve çocuk eğitimine ilişkin anlaşmaların resmileştirilmesi." },
      { title: "Babalığın Tespiti veya Reddi", desc: "DNA testi, nüfus kayıtları ve diğer delillere dayalı babalık davasının yürütülmesi." },
      { title: "Velayet Hakkından Yoksunluk veya Kısıtlama", desc: "Çocuğun menfaatine aykırı davranışlar mevcutsa ilgili dava ve delil hazırlanması." },
      { title: "Evlat Edinme, Vesayet ve Kayyımlık", desc: "Evlat edinme usulü, belgeler, kurumlarla koordinasyon ve yargılama aşamasının yürütülmesi." },
      { title: "Yabancı Unsurlu Aile Uyuşmazlıkları", desc: "Yabancı ülkede kurulan evlilik, yurt dışındaki boşanma kararları veya yabancı uyruklu tarafın dahil olduğu aile uyuşmazlıklarında rehberlik." },
      { title: "Aile Anlaşmaları ve Dava Öncesi Müzakere", desc: "Boşanma, nafaka, çocuk ve mal konularında sulh anlaşmaları hazırlanması." }
    ]
  },
  {
    id: '05',
    title: "İş Hukuku Anlaşmazlıkları",
    icon: "fas fa-hard-hat",
    color: "#f39c12",
    normativ: "İş Kanunu (No. 4857); İş Mahkemeleri Kanunu (No. 7036); Hukuk Muhakemeleri Kanunu (HMK No. 6100).",
    qamrov: "İşçi ve işveren arasındaki bireysel ve toplu iş uyuşmazlıkları.",
    services: [
      { title: "Haksız İşten Çıkarılmaya Karşı Savunma", desc: "Fesih gerekçelerinin incelenmesi, kararın iptali ve işçinin işe iade edilmesinin talep edilmesi." },
      { title: "İşe İade ve Boşta Geçen Süre Ücreti", desc: "Mahkeme kararıyla işe iade halinde ortalama ücret, tazminat ve diğer ödemelerin tahsili." },
      { title: "Ücret, Prim ve Tazminat Talepleri", desc: "Ödenmemiş ücret, ikramiye, yıllık izin ücreti, seyahat masrafları veya fazla mesai bedelinin talep edilmesi." },
      { title: "İş Sözleşmesinin Düzenlenmesi, Değiştirilmesi ve Feshi", desc: "Sözleşme hükümlerinin hazırlanması, deneme süresi, uzaktan çalışma, nakil ve feshin hukuka uygunluğunun değerlendirilmesi." },
      { title: "Disiplin Cezasına İtiraz", desc: "İhtar, para cezası, unvan düşürme veya diğer iç tedbirlere itiraz edilmesi." },
      { title: "İş Sağlığı ve Güvenliği ile İş Kazası", desc: "Kaza tutanakları, soruşturma, kusur tespiti ve tazminat meselelerinin yürütülmesi." },
      { title: "Maddi Sorumluluk Uyuşmazlıkları", desc: "İşçi veya işverene verilen zarar nedeniyle sorumluluk, kesinti ve tazminat meselelerinin çözülmesi." },
      { title: "Ayrımcılık ve Eşit Muamele", desc: "İşe alım, terfi, ücret veya işten çıkarmada ayrımcılık belirtileri mevcutsa savunma stratejisinin oluşturulması." },
      { title: "Toplu İş Uyuşmazlıkları", desc: "Sendika, toplu iş sözleşmesi, greve giden uyuşmazlıklar ve uzlaşma mekanizmalarında hukuki eşlik." },
      { title: "İş Uyuşmazlıkları Arabuluculuğu ve Mahkemesi", desc: "Zorunlu arabuluculuk süreci, iş mahkemesine başvuru belgelerinin ve stratejisinin hazırlanması." },
      { title: "İşveren İçin İK-Hukuk Denetimi", desc: "Şirket içi yönetmeliklerin, iş emirlerinin ve özlük dosyalarının iş mevzuatına uyumunun sağlanması." },
      { title: "Çalışanlarla Uzlaşma ve Arabuluculuk", desc: "Uyuşmazlığın dava öncesinde çözülmesi, ayrılış paketleri, sulh anlaşmaları ve gizlilik hükümlerinin düzenlenmesi." }
    ]
  },
  {
    id: '06',
    title: "Taşınmaz ve Mülkiyet Hukuku",
    icon: "fas fa-building",
    color: "#1abc9c",
    normativ: "Türk Medeni Kanunu — Eşya Hukuku (TMK); Tapu Kanunu; İmar Kanunu; Kat Mülkiyeti Kanunu (No. 634).",
    qamrov: "Konut, arsa, bina, pay, kira, tapu ve diğer ayni haklara ilişkin meseleler.",
    services: [
      { title: "Tapu ve Mülkiyet Tespiti", desc: "Ev, daire, arazi, bina veya diğer taşınmazlarda mülkiyet hakkının mahkeme kararıyla tescil ettirilmesi." },
      { title: "Gayrimenkul Sözleşmeleri", desc: "Satış, bağış, trampa, kira, ipotek, kat karşılığı inşaat ve diğer sözleşmelerin incelenmesi ve düzenlenmesi." },
      { title: "Tapu Kütüğüne İlişkin İşlemler", desc: "Tapu belgesi, tescil, kütük hatalarının düzeltilmesi veya reddedilen tescil işlemlerine itiraz." },
      { title: "Arazi ve Kadastro Uyuşmazlıkları", desc: "Parsel sınırı, kullanım hakkı, irtifak, kamulaştırma veya tahsis meselelerinde temsil." },
      { title: "Paylı ve Elbirliği Mülkiyeti Uyuşmazlıkları", desc: "Birden fazla maliki olan taşınmazlarda kullanım düzeni, payın ayrılması ve tazminat meselelerinin çözümü." },
      { title: "Taşınmazdan Faydalanma ve Tahliye", desc: "Kayıttan silinme, tahliye kararı, kullanım düzeninin belirlenmesi veya kiracılarla uyuşmazlıkların yürütülmesi." },
      { title: "Kaçak Yapı ve İmar Sorunları", desc: "Yapının yasallaştırılması, yıkım kararına itiraz veya mülkün korunmasına yönelik hukuki pozisyon geliştirilmesi." },
      { title: "İnşaat ve Müteahhit Uyuşmazlıkları", desc: "Yapım sözleşmesi, kat karşılığı, geç teslim, ayıplı yapı ve kabul belgelerine ilişkin uyuşmazlıklar." },
      { title: "İpotek ve Rehne Konu Taşınmaz", desc: "Rehinli mülke haciz gönderilmesi, satışa itiraz, yeniden finansman veya borçlu savunması konusunda uyuşmazlık." },
      { title: "Kamulaştırma ve Tazminat", desc: "Kamulaştırma, yıkım, taşınma ve tazminat miktarına itiraz edilmesi." },
      { title: "Kat Mülkiyeti ve Ortak Alanlar", desc: "Ortak alanlar, yönetim kurulları, aidat ve kat malikleri kararlarına ilişkin uyuşmazlıklar." },
      { title: "Gayrimenkul Hukuki Durum Tespiti", desc: "Satın almadan önce taşınmazın geçmişi, kısıtlamalar, yasaklar ve risklerin kapsamlı şekilde araştırılması." }
    ]
  },
  {
    id: '07',
    title: "Vergi ve Kurumsal Meseleler",
    icon: "fas fa-chart-pie",
    color: "#9b59b6",
    normativ: "Vergi Usul Kanunu (VUK No. 213); Türk Ticaret Kanunu (TTK No. 6102); Kurumlar Vergisi Kanunu (No. 5520); Gelir Vergisi Kanunu (No. 193).",
    qamrov: "Şirket kuruluşu, yönetim, yeniden yapılandırma, vergi yükümlülükleri ve kurumsal yönetişime ilişkin işler.",
    services: [
      { title: "Şirket Kuruluşu", desc: "Anonim şirket, limited şirket ve diğer tüzel kişilerin ticaret sicile tescili, esas sözleşme ve kuruluş belgelerinin hazırlanması." },
      { title: "Esas Sözleşme ve Kurumsal Yönetim", desc: "Genel kurul, yönetim kurulu, denetçi yetkisi, toplantı tutanakları ve iç yönetmeliklerin düzenlenmesi." },
      { title: "Hisse ve Paya İlişkin Meseleler", desc: "Hisse devri, temlik, miras yoluyla geçiş, önalım hakkı ve pay sahiplerinin haklarının korunması." },
      { title: "Yeniden Yapılanma ve Tasfiye", desc: "Birleşme, devralma, bölünme, kısmi bölünme, ihtiyari tasfiye veya faaliyetin sona erdirilmesi süreçleri." },
      { title: "Kurumsal Uyuşmazlık", desc: "Genel kurul kararlarının iptali, yöneticilerin eylemlerine itiraz, azınlık pay sahiplerinin haklarının korunması." },
      { title: "Vergi İncelemesinde Eşlik", desc: "İncelemeye hazırlık, belge ibrazı, inceleme tutanağına itiraz ve ek açıklamaların verilmesi." },
      { title: "Vergi Cezalarına İtiraz", desc: "Ek tarhiyat, vergi cezası, faiz ve blokaj tedbirlerinin idare mahkemesi veya uzlaşma yoluyla kaldırılması." },
      { title: "Vergi Risklerinin Değerlendirilmesi", desc: "Sözleşmeler, hesaplamalar, KDV, kurumlar vergisi, acentelik ödemeleri ve diğer işlemler için risk değerlendirmesi." },
      { title: "Lisans ve İzinlere İlişkin Kurumsal Meseleler", desc: "Belirli faaliyet türleri için gerekli izinlerin alınması, yenilenmesi, askıya alınması veya iptali." },
      { title: "Birleşme-Devralma ve Yasal Durum Tespiti", desc: "Şirket veya varlık satın alımından önce kurumsal, sözleşmesel, vergisel ve yargısal risklerin araştırılması." },
      { title: "Nihai Yararlanıcı ve Temsil Meseleleri", desc: "Vekâletname, imza yetkisi, çıkar çatışması ve sorumluluk dağılımı belgelerinin hazırlanması." },
      { title: "Kurumsal ve Vergi Uyum", desc: "Belge dolaşımı, karar alma usulü ve raporlama disiplininin mevzuata uyumlu kılınması." }
    ]
  },
  {
    id: '08',
    title: "İdare Hukuku ve İdari Davalar",
    icon: "fas fa-landmark",
    color: "#607d8b",
    normativ: "İdari Yargılama Usulü Kanunu (İYUK No. 2577); Kabahatler Kanunu (No. 5326); İdare Kanunu (No. 3046) ve ilgili özel mevzuat.",
    qamrov: "Devlet kurumları, yetkililer ve idari organların kararları, işlemleri (işlemsizliği) ve idari yaptırım davaları.",
    services: [
      { title: "İdari Kurul Kararlarına İtiraz", desc: "Belediye, kadastro, vergi, gümrük, adalet, lisans veren kurum ve diğer idari kararların idare mahkemesinde iptali." },
      { title: "İdari İşlem veya Eylemsizliğin Hukuka Aykırılığı", desc: "Başvurunun işleme konulmaması, yanıt verilmemesi, hizmetin gecikmesi veya yetki aşımı hallerine itiraz." },
      { title: "Tescil ve İzin Redlerine İtiraz", desc: "İşyeri, taşınmaz, nüfus, noter, göç veya diğer devlet hizmetlerine ilişkin redlerin yeniden incelenmesi." },
      { title: "Lisans ve Ruhsat Kararları", desc: "Faaliyete ilişkin lisansın askıya alınması, iptali veya verilmemesine itiraz edilmesi." },
      { title: "İdari Para Cezaları ve Yaptırımlar", desc: "Para cezası, faaliyet kısıtlaması, el koyma, geçici durdurma veya diğer yaptırımların kaldırılmasına yönelik girişim." },
      { title: "Trafik ve Diğer Kabahat Davaları", desc: "Trafik, ticaret, çevre, sağlık, göç ve diğer alanlardaki idari tutanak ile kararlara karşı savunma." },
      { title: "Kadastro, İmar ve Yıkım Kararları", desc: "Yıkım, kaçak yapı, kadastro tespit ve arazi tahsisine ilişkin idari kararların itiraz yoluyla incelenmesi." },
      { title: "Kamu İhalesi ve Denetim Kurullarıyla İlgili Uyuşmazlıklar", desc: "Denetim sonuçları, talimatlar, kısıtlamalar ve denetim tedbirleri karşısında hukuki savunma." },
      { title: "İdari Kuruluşa Yükümlülük Yerine Getirilmesinin Zorlatılması", desc: "Kurumun tescil, belge düzenleme veya resmiyet kazandırma yükümlülüğünün yerine getirilmesinin talep edilmesi." },
      { title: "İdare Mahkemesinde Temsil", desc: "Dava dilekçesi, itiraz, talep, delil ve duruşmalara tam katılımın sağlanması." },
      { title: "Bölge İdare Mahkemesi ve Danıştay", desc: "İdare mahkemesi kararlarına karşı kanun yollarına başvurulması ve icra meselesinin yürütülmesi." },
      { title: "Dava Öncesi Şikayet ve İdari Başvuru", desc: "Bazı durumlarda önce üst makama veya ilgili yetkililere başvurulması gerektiğinde bu usulün doğru şekilde işletilmesi." }
    ]
  },
  {
    id: '09',
    title: "Miras Hukuku",
    icon: "fas fa-scroll",
    color: "#E30A17",
    normativ: "Türk Medeni Kanunu — Miras Hukuku Kitabı (TMK No. 4721); Noterlik Kanunu; Hukuk Muhakemeleri Kanunu (HMK No. 6100).",
    qamrov: "Vasiyet, tereke kapsamı, mirasçı payları, noter reddi ve mirasın kabulüne ilişkin meseleler.",
    services: [
      { title: "Mirasın Kabulü ve Tenfizi", desc: "Noterde tereke işleminin açılması, gerekli belgelerin toplanması ve hakkın resmileştirilmesi." },
      { title: "Mirasa Katılım Süresinin İadesi", desc: "Sürenin geçirilmesi halinde mazeret gösterilerek mahkeme kararıyla sürenin yeniden tanınması." },
      { title: "Tereke Kapsamının Belirlenmesi", desc: "Hangi varlıkların miras terkesine dahil olduğunun, hukuki durumlarının ve değerlerinin tespiti." },
      { title: "Mirasçı Paylarının Belirlenmesi", desc: "Kanuni ve vasiyete dayalı mirasçılar için payların hesaplanması ve taksimi." },
      { title: "Vasiyetnamenin İncelenmesi ve İptali", desc: "Vasiyetnamenin geçerliliği, saklı pay hakkı, ehliyet ve baskı altında düzenlenme meselelerinin tartışmaya açılması." },
      { title: "Saklı Payın Korunması", desc: "Reşit olmayan, bakıma muhtaç veya diğer koruma altındaki mirasçıların yasal haklarının güvence altına alınması." },
      { title: "Fiilen Kabul Edilmiş Mirasın Tescili", desc: "Kişinin fiilen miras malından yararlandığı, harcama yaptığı veya onu koruduğu durumlarda bu vakıanın mahkemece tespit ettirilmesi." },
      { title: "Noterlik Redlerine İtiraz", desc: "Noterin işlem yapmayı reddetmesi kararlarına itiraz ve gerekli belgelerin yeniden incelenmesi." },
      { title: "Miras Borçları ve Yükümlülükler", desc: "Müteveffanın borçları, kredi, vergi yükümlülükleri ve mirasçının sorumluluk sınırlarının belirlenmesi." },
      { title: "Taşınmaz ve Pay İçeren Miras", desc: "Ev, arazi, şirket hissesi, limited şirket payı ve senetlerin miras yoluyla devrine ilişkin hukuki işlemler." },
      { title: "Yabancı Unsurlu Miras", desc: "Yurt dışındaki varlıklar veya yabancı uyruklu mirasçıların dahil olduğu davalarda belge uyumu ve onayına dair rehberlik." },
      { title: "Miras Davalarında Temsil", desc: "Mirasa ilişkin dava dilekçeleri, deliller, istinaf ve icra aşamasında tam temsil sağlanması." }
    ]
  },
  {
    id: '10',
    title: "Sözleşmeler ve Hukuki Danışmanlık",
    icon: "fas fa-handshake",
    color: "#00bcd4",
    normativ: "Türk Borçlar Kanunu (TBK No. 6098); Türk Ticaret Kanunu (TTK No. 6102); Avukatlık Kanunu (No. 1136).",
    qamrov: "Sözleşme hazırlama, inceleme, müzakere, uyum ve günlük hukuki danışmanlık.",
    services: [
      { title: "Sözleşme Taslağı Hazırlama", desc: "Satış, tedarik, eser, kira, hizmet, ödünç, kefalet, acente, NDA ve diğer sözleşmelerin sıfırdan kaleme alınması." },
      { title: "Mevcut Sözleşmenin Hukuki İncelemesi", desc: "Risk, muğlak hükümler, ceza mekanizması, tek taraflı fesih koşulları ve sorumluluk sınırlarının denetlenmesi." },
      { title: "İki Dilli veya Uluslararası Unsurlu Sözleşmeler", desc: "Türkçe, İngilizce veya diğer dillerdeki taslakların içerik uyumunun sağlanması, esas metin ve yargı yeri hükümlerinin belirlenmesi." },
      { title: "Müzakere ve Uzlaşma Stratejisi", desc: "Karşı tarafla fiyat, süre, kalite, kabul ve ödeme mekanizması konusunda hukuki pozisyonun hazırlanması." },
      { title: "İhtarname ve İhtilaf İşlemleri", desc: "Sözleşme ihlaline dayalı ihtarname, gecikme zammı hesabı ve uzlaşma seçeneklerinin hazırlanması." },
      { title: "Sözleşmenin Değiştirilmesi ve Feshi", desc: "Ek protokol, uzatma, yenilik, borcun devri veya sözleşmenin sona erdirilmesine ilişkin belge hazırlığı." },
      { title: "Teminat Araçları", desc: "Rehin, ipotek, kefalet, depozit, cezai şart ve diğer güvence mekanizmalarının hukuki açıdan doğru biçimde yerleştirilmesi." },
      { title: "Hukuki Görüş ve Muhtıra", desc: "Belirli bir proje, işlem veya uyuşmazlık için yazılı hukuki görüş, risk notu veya tutum mektubu hazırlanması." },
      { title: "Şirket İçi Politika ve Yönetmelikler", desc: "Gizlilik, evrak takibi, karşı taraf araştırması, yetki ve onay prosedürlerinin hazırlanması." },
      { title: "Abonelik Hukuki Danışmanlığı", desc: "İşletmeye sürekli danışman olarak günlük soruların, sözleşmelerin ve ihtarnamelerin operasyonel yürütülmesi." },
      { title: "Yasal Durum Tespiti ve Hukuki Denetim", desc: "İşlemden önce belgelerin, davaların, borçların, IP, vergi ve kurumsal risklerin kapsamlı incelenmesi." },
      { title: "Yargılama İçin Belge Paketi", desc: "Sözleşme ilişkisine dayalı dava dilekçesi, itiraz, talep, açıklama ve delillerin eksiksiz hazırlanması." }
    ]
  },
  {
    id: '11',
    title: "Bankacılık ve Alacak Meseleleri",
    icon: "fas fa-university",
    color: "#3f51b5",
    normativ: "Bankacılık Kanunu (No. 5411); Türk Borçlar Kanunu (TBK No. 6098); İcra ve İflas Kanunu (İİK No. 2004); Finansal Kiralama, Faktoring ve Finansman Şirketleri Kanunu.",
    qamrov: "Kredi, borç, bankacılık hizmeti, rehin, yeniden yapılandırma, tahsil ve ödeme güçlüğüne ilişkin işler.",
    services: [
      { title: "Kredi ve Borç Sözleşmelerine İlişkin Uyuşmazlıklar", desc: "Faiz oranı, vade, teminat, erken tahsil ve sözleşme hükümlerinin analizi ile uyuşmazlık yönetimi." },
      { title: "Alacak Tahsili", desc: "Gerçek ve tüzel kişilerden alacağın dava öncesi ve yargısal yolda tahsil stratejisinin geliştirilmesi." },
      { title: "Borç Yeniden Yapılandırması", desc: "Ödeme planı, erteleme, faiz yeniden hesaplaması, sulh anlaşması veya yeniden finansman konusunda müzakere." },
      { title: "Kefalet ve Müteselsil Sorumluluk", desc: "Kefilin sorumluluğu, rücu talebi ve kredi nedeniyle birden fazla borçlu arasındaki hesaplaşmalar." },
      { title: "Rehinli veya İpotekli Mala Haciz", desc: "Teminatlı varlığın satışı, hacze itiraz veya kanuni yollarla tahsilin gerçekleştirilmesi." },
      { title: "Banka Hesabı ve Operasyonları", desc: "Hesap blokajı, ödemenin asılsız reddedilmesi, izinsiz para çekilmesi veya hizmet sözleşmesi ihlaline ilişkin uyuşmazlık." },
      { title: "Banka Mevduatı ve Para Varlıkları", desc: "Mevduatın iadesi, faiz ödenmesi veya bankacılık hizmetlerine ilişkin sözleşmesel ihlallere itiraz." },
      { title: "Tüketici Kredisi ve Mikro Kredi Savunması", desc: "Gerçek kişiler için kredi yükünün azaltılması, hukuka aykırı ceza ve aşırı faizlere itiraz." },
      { title: "İcra İflas Dairesi ve Tahsil Süreci", desc: "İcra belgesi, haciz işlemleri, hesaptan kesinti ve icra işlemlerine itirazın yürütülmesi." },
      { title: "İflas ve Konkordato", desc: "Alacaklı veya borçlu adına konkordato, iflasın açılması, alacakların kayıt altına alınması ve süreçlere katılım." },
      { title: "Borcun Varlığını Kanıtlayan Belgelerin Hazırlanması", desc: "Senet, borç sözleşmesi, ödeme planı, sulh, rehin belgesi ve tasdik tutanaklarının doğru şekilde düzenlenmesi." },
      { title: "Dava ve Müzakerenin Birleştirilmesi", desc: "Borcun daha hızlı geri alınması için eş zamanlı ihtarname, müzakere ve mahkeme tedbirlerinin uyumlaştırılması." }
    ]
  },
  {
    id: '12',
    title: "Fikri Mülkiyet Hukuku",
    icon: "fas fa-lightbulb",
    color: "#8bc34a",
    normativ: "Sınai Mülkiyet Kanunu (SMK No. 6769); Fikir ve Sanat Eserleri Kanunu (FSEK No. 5846); Türk Patent ve Marka Kurumu (TÜRKPATENT) mevzuatı.",
    qamrov: "Marka, telif hakkı, patent, yazılım, know-how ve ticari sırların korunması.",
    services: [
      { title: "Marka Tescili", desc: "Marka seçimi, benzerlik araştırması, başvuru hazırlığı ve TÜRKPATENT uzmanlık sorularına cevap verilmesi." },
      { title: "Markaya İtiraz ve İptal", desc: "Önceki hak sahibi sıfatıyla itiraz ya da asılsız tescil edilmiş markanın iptali için başvuru yapılması." },
      { title: "Telif Hakkı Koruması", desc: "Metin, tasarım, fotoğraf, video, müzik, yazılım ve diğer eserlerden izinsiz yararlanılmasının durdurulması." },
      { title: "Patent ve Endüstriyel Tasarım", desc: "Buluş, faydalı model veya endüstriyel tasarım için hukuki koruma alınması ve hak kapsamının belirlenmesi." },
      { title: "Lisans ve Franchise Sözleşmeleri", desc: "Fikri mülkiyet nesnesinin kullanım hakkının devri, royalti, bölge, süre ve denetim hükümlerinin düzenlenmesi." },
      { title: "Hak İhlaline Karşı Dava", desc: "Taklit ürün, intihal, izinsiz çoğaltma veya markaya benzer işaret kullanılmasına karşı hukuki tedbirler alınması." },
      { title: "Alan Adı ve Çevrimiçi Marka Koruması", desc: "Alan adının yasadışı olarak edinilmesi, siber-suistimal veya internet reklamcılığında markanın izinsiz kullanımına itiraz." },
      { title: "Yazılım ve BT Hakları", desc: "Kod üzerindeki hak, sipariş üzerine geliştirilen ürün, çalışan tarafından yaratılan fikri mülkiyet ve lisanslama meselelerinin düzenlenmesi." },
      { title: "Ticari Sır ve Know-How", desc: "Gizlilik rejimi, NDA, yeniden kullanmama hükümleri ve sırrın ifşası halinde dava stratejisinin oluşturulması." },
      { title: "Fikri Mülkiyet Varlıklarının Devri", desc: "Telif veya sınai mülkiyet haklarının satışı, devri, mirasa konu edilmesi veya şirkete sermaye olarak konulması." },
      { title: "Gümrük ve Sahte Ürünlere Karşı Tedbirler", desc: "Taklit ürünlerin ithalatı veya ticaretinin durdurulması için delil ve başvuru hazırlığı." },
      { title: "Yargılama ve Bilirkişi", desc: "Fikri mülkiyete ilişkin uyuşmazlıklarda bilirkişi tayini, delillerin pekiştirilmesi ve hak sahibinin çıkarlarının mahkemede korunması." }
    ]
  }
];

const TR_SOURCES = [
  { label: "Avukatlık Kanunu (1136)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.1136.pdf" },
  { label: "Türk Medeni Kanunu (4721)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.4721.pdf" },
  { label: "Türk Borçlar Kanunu (6098)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6098.pdf" },
  { label: "Hukuk Muhakemeleri Kanunu (6100)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6100.pdf" },
  { label: "Türk Ticaret Kanunu (6102)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6102.pdf" },
  { label: "Türk Ceza Kanunu (5237)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.5237.pdf" },
  { label: "Ceza Muhakemesi Kanunu (5271)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.5271.pdf" },
  { label: "İdari Yargılama Usulü Kanunu (2577)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.2577.pdf" },
  { label: "İş Kanunu (4857)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.4857.pdf" },
  { label: "İş Mahkemeleri Kanunu (7036)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.7036.pdf" },
  { label: "Vergi Usul Kanunu (213)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.213.pdf" },
  { label: "Kurumlar Vergisi Kanunu (5520)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.5520.pdf" },
  { label: "Kat Mülkiyeti Kanunu (634)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.634.pdf" },
  { label: "İcra ve İflas Kanunu (2004)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.2004.pdf" },
  { label: "Bankacılık Kanunu (5411)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.5411.pdf" },
  { label: "Sınai Mülkiyet Kanunu (6769)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6769.pdf" },
  { label: "Fikir ve Sanat Eserleri Kanunu (5846)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.5846.pdf" },
  { label: "Kabahatler Kanunu (5326)", url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.5326.pdf" }
];

// ─── UTILS ──────────────────────────────────────────────────

function trDebounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

function trEsc(str) {
  return str
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function trHighlight(text, query) {
  if (!query) return trEsc(text);
  const safe = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return trEsc(text).replace(new RegExp(`(${safe})`, 'gi'), '<mark class="trcat__hl">$1</mark>');
}

// ─── CLASS ──────────────────────────────────────────────────

class TrCatalog {
  constructor() {
    this._isOpen = false;
    this._currentSection = 'overview';
    this._host = document.getElementById('trCatalogModal');
    if (!this._host) return;
    this._buildDOM();
    this._bindEvents();
  }

  _buildDOM() {
    this._host.innerHTML = `
      <div class="trcat" id="trCat" role="dialog" aria-modal="true" aria-label="Türkiye avukatlık hizmetleri kataloğu">

        <div class="trcat__header">
          <div class="trcat__header-left">
            <button class="trcat__back" id="trCatBack">
              <i class="fas fa-arrow-left"></i>
              <span>Geri</span>
            </button>
            <div class="trcat__header-flag">
              <svg viewBox="0 0 90 60" xmlns="http://www.w3.org/2000/svg">
                <rect width="90" height="60" fill="#E30A17"/>
                <circle cx="34" cy="30" r="13" fill="white"/>
                <circle cx="39" cy="30" r="10.5" fill="#E30A17"/>
                <polygon points="50,30 47.2,38.5 54.5,33.1 45.5,33.1 52.8,38.5" fill="white" transform="rotate(-18,50,30)"/>
              </svg>
            </div>
            <span class="trcat__header-label">Türkiye — Avukatlık Hizmetleri Kataloğu</span>
          </div>
          <div class="trcat__header-right">
            <div class="trcat__search-wrap">
              <i class="fas fa-search trcat__search-icon"></i>
              <input class="trcat__search" id="trCatSearch" type="text" placeholder="Hizmetlerde ara...">
            </div>
            <button class="trcat__close" id="trCatClose" aria-label="Kapat" title="Kapat">&times;</button>
          </div>
        </div>

        <div class="trcat__body">

          <aside class="trcat__sidebar">
            <div class="trcat__sidebar-inner" id="trCatNav">
              <button class="trcat__nav-item trcat--active" data-section="overview" style="--sec-color:#E30A17">
                <span class="trcat__nav-num">00</span>
                <span class="trcat__nav-icon"><i class="fas fa-th-list"></i></span>
                <span class="trcat__nav-label">Genel Bakış</span>
              </button>
              <div class="trcat__nav-divider"></div>
              <div class="trcat__nav-group-label">Uygulama Alanları</div>
              ${TR_SECTIONS.map(s => `
              <button class="trcat__nav-item" data-section="${s.id}" style="--sec-color:${s.color}">
                <span class="trcat__nav-num">${s.id}</span>
                <span class="trcat__nav-icon"><i class="${s.icon}"></i></span>
                <span class="trcat__nav-label">${trEsc(s.title)}</span>
                <span class="trcat__nav-count">12</span>
              </button>`).join('')}
            </div>
          </aside>

          <main class="trcat__content" id="trCatContent">

            <div class="trcat__panel trcat--active" data-panel="overview">
              <div class="trcat__overview">

                <div class="trcat__ov-hero">
                  <div class="trcat__ov-flag-wrap">
                    <svg class="trcat__ov-flag" viewBox="0 0 90 60" xmlns="http://www.w3.org/2000/svg">
                      <rect width="90" height="60" fill="#E30A17"/>
                      <circle cx="34" cy="30" r="13" fill="white"/>
                      <circle cx="39" cy="30" r="10.5" fill="#E30A17"/>
                      <polygon points="50,30 47.2,38.5 54.5,33.1 45.5,33.1 52.8,38.5" fill="white" transform="rotate(-18,50,30)"/>
                    </svg>
                  </div>
                  <div class="trcat__ov-badge"><i class="fas fa-balance-scale"></i> Avukatlık Hizmetleri Kataloğu</div>
                  <h1 class="trcat__ov-title">Türkiye'de Avukatlık Hizmetleri Kataloğu</h1>
                  <p class="trcat__ov-sub">Bireyler ve işletmeler için pratik uygulama alanları, iş türleri ve avukatın yürüttüğü görevler<br><small>Durum: Nisan 2026 itibarıyla yürürlükteki açık resmi kaynaklara göre hazırlanmıştır</small></p>
                  <div class="trcat__ov-line"></div>
                </div>

                <div class="trcat__ov-gives">
                  <div class="trcat__ov-give">
                    <div class="trcat__ov-give-icon"><i class="fas fa-list-ul"></i></div>
                    <div class="trcat__ov-give-text">Site menüsü, hizmetler sayfası veya ticari teklif için hazır, uygulamalı hizmet listesi.</div>
                  </div>
                  <div class="trcat__ov-give">
                    <div class="trcat__ov-give-icon"><i class="fas fa-tasks"></i></div>
                    <div class="trcat__ov-give-text">Her uygulama alanında avukatın pratikte yürüttüğü işler kısa ve net biçimde açıklanmıştır.</div>
                  </div>
                  <div class="trcat__ov-give">
                    <div class="trcat__ov-give-icon"><i class="fas fa-book"></i></div>
                    <div class="trcat__ov-give-text">Liste normatif dayanağa dayansa da her somut davada yargı yetkisi ve deliller ayrıca değerlendirilir.</div>
                  </div>
                </div>

                <div class="trcat__ov-sections-label">12 uygulama alanı</div>
                <div class="trcat__ov-grid" id="trCatOvGrid"></div>

                <div class="trcat__ov-note">
                  <strong>Not:</strong> Bazı meseleler aynı anda birden fazla alana girebilir. Örneğin, bir gayrimenkul uyuşmazlığı medeni hukuk, ticaret veya idare yargısı unsurlarını bir arada barındırabilir.
                </div>

                <div class="trcat__sources-label">Başvurulan Resmi Kaynaklar</div>
                <div class="trcat__sources-grid">
                  ${TR_SOURCES.map(s => `
                  <a class="trcat__source-link" href="${s.url}" target="_blank" rel="noopener noreferrer">
                    <i class="fas fa-external-link-alt"></i>
                    <span>${trEsc(s.label)}</span>
                  </a>`).join('')}
                </div>

              </div>
            </div>

            <div id="trCatSections"></div>

          </main>
        </div>
      </div>`;

    this._el = document.getElementById('trCat');
    this._renderOverviewCards();
    this._renderSectionPanels();
  }

  _renderOverviewCards() {
    const grid = document.getElementById('trCatOvGrid');
    if (!grid) return;
    grid.innerHTML = TR_SECTIONS.map(s => `
      <button class="trcat__ov-card" data-goto="${s.id}" style="--sec-color:${s.color}">
        <span class="trcat__ovc-icon"><i class="${s.icon}"></i></span>
        <span class="trcat__ovc-num">${s.id} / 12</span>
        <span class="trcat__ovc-title">${trEsc(s.title)}</span>
        <span class="trcat__ovc-count"><i class="fas fa-check-circle"></i> 12 hizmet <i class="fas fa-arrow-right trcat__ovc-arrow"></i></span>
      </button>`).join('');
  }

  _renderSectionPanels() {
    const container = document.getElementById('trCatSections');
    if (!container) return;
    container.innerHTML = TR_SECTIONS.map((s, idx) => {
      const prev = TR_SECTIONS[idx - 1];
      const next = TR_SECTIONS[idx + 1];
      return `
        <div class="trcat__panel" data-panel="${s.id}">
          <div class="trcat__section" style="--sec-color:${s.color}">

            <div class="trcat__sec-hd">
              <div class="trcat__sec-hd-icon"><i class="${s.icon}"></i></div>
              <div class="trcat__sec-hd-body">
                <div class="trcat__sec-hd-num">Alan ${s.id} / 12</div>
                <h2 class="trcat__sec-hd-title">${trEsc(s.title)}</h2>
                <div class="trcat__sec-hd-tags">
                  <span class="trcat__sec-tag">12 hizmet</span>
                  <span class="trcat__sec-tag">Türkiye, 2026</span>
                </div>
              </div>
            </div>

            <div class="trcat__meta-row">
              <div class="trcat__meta-box">
                <div class="trcat__meta-box-lbl"><i class="fas fa-book-open"></i> Normatif Dayanak</div>
                <div class="trcat__meta-box-val">${trEsc(s.normativ)}</div>
              </div>
              <div class="trcat__meta-box">
                <div class="trcat__meta-box-lbl"><i class="fas fa-expand-arrows-alt"></i> Kapsam</div>
                <div class="trcat__meta-box-val">${trEsc(s.qamrov)}</div>
              </div>
            </div>

            <div class="trcat__svc-label">Hizmetler Kataloğu</div>
            <div class="trcat__svc-grid">
              ${s.services.map((svc, i) => `
              <div class="trcat__svc-card" style="--sec-color:${s.color}">
                <div class="trcat__svc-n">${String(i + 1).padStart(2, '0')}</div>
                <h3 class="trcat__svc-title">${trEsc(svc.title)}</h3>
                <p class="trcat__svc-desc">${trEsc(svc.desc)}</p>
                <div class="trcat__svc-bar"></div>
              </div>`).join('')}
            </div>

            <div class="trcat__sec-nav">
              <button class="trcat__sec-nav-btn" data-goto="${prev ? prev.id : ''}" ${!prev ? 'disabled' : ''}>
                <i class="fas fa-arrow-left"></i> ${prev ? trEsc(prev.title) : 'Önceki yok'}
              </button>
              <span class="trcat__sec-nav-pos">${s.id} / 12</span>
              <button class="trcat__sec-nav-btn" data-goto="${next ? next.id : ''}" ${!next ? 'disabled' : ''}>
                ${next ? trEsc(next.title) : 'Sonraki yok'} <i class="fas fa-arrow-right"></i>
              </button>
            </div>

          </div>
        </div>`;
    }).join('');
  }

  open() {
    this._isOpen = true;
    this._el.classList.add('trcat--open');
    document.body.style.overflow = 'hidden';
    this._navigateTo('overview');
    const inp = document.getElementById('trCatSearch');
    if (inp) inp.value = '';
    this._clearSearch();
  }

  close() {
    this._isOpen = false;
    this._el.classList.remove('trcat--open');
    document.body.style.overflow = '';
  }

  _navigateTo(id) {
    this._currentSection = id;
    this._el.querySelectorAll('.trcat__nav-item').forEach(btn => {
      btn.classList.toggle('trcat--active', btn.dataset.section === id);
    });
    this._el.querySelectorAll('.trcat__panel').forEach(panel => {
      panel.classList.toggle('trcat--active', panel.dataset.panel === id);
    });
    const content = document.getElementById('trCatContent');
    if (content) content.scrollTop = 0;
  }

  _clearSearch() {
    this._el.querySelectorAll('.trcat__svc-card').forEach(card => {
      card.classList.remove('trcat__svc-card--hidden');
      const t = card.querySelector('.trcat__svc-title');
      const d = card.querySelector('.trcat__svc-desc');
      if (t) t.innerHTML = trEsc(t.textContent);
      if (d) d.innerHTML = trEsc(d.textContent);
    });
    this._el.querySelectorAll('.trcat__no-results').forEach(el => el.remove());
  }

  _handleSearch(raw) {
    const q = raw.trim().toLowerCase();
    if (!q) { this._clearSearch(); return; }
    let firstMatch = null;
    this._el.querySelectorAll('.trcat__svc-card').forEach(card => {
      const t = card.querySelector('.trcat__svc-title');
      const d = card.querySelector('.trcat__svc-desc');
      const tt = t ? t.textContent : '';
      const dt = d ? d.textContent : '';
      const match = tt.toLowerCase().includes(q) || dt.toLowerCase().includes(q);
      card.classList.toggle('trcat__svc-card--hidden', !match);
      if (match) {
        if (t) t.innerHTML = trHighlight(tt, q);
        if (d) d.innerHTML = trHighlight(dt, q);
        if (!firstMatch) {
          const panel = card.closest('.trcat__panel');
          if (panel) firstMatch = panel.dataset.panel;
        }
      } else {
        if (t) t.innerHTML = trEsc(tt);
        if (d) d.innerHTML = trEsc(dt);
      }
    });
    if (firstMatch) this._navigateTo(firstMatch);
    else this._navigateTo('overview');
  }

  _bindEvents() {
    document.getElementById('trCatClose')?.addEventListener('click', () => this.close());
    document.getElementById('trCatBack')?.addEventListener('click',  () => this.close());
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && this._isOpen) this.close();
    });
    document.getElementById('trCatNav')?.addEventListener('click', e => {
      const btn = e.target.closest('.trcat__nav-item');
      if (btn?.dataset.section) this._navigateTo(btn.dataset.section);
    });
    document.getElementById('trCatOvGrid')?.addEventListener('click', e => {
      const card = e.target.closest('.trcat__ov-card');
      if (card?.dataset.goto) this._navigateTo(card.dataset.goto);
    });
    document.getElementById('trCatSections')?.addEventListener('click', e => {
      const btn = e.target.closest('.trcat__sec-nav-btn');
      if (btn && !btn.disabled && btn.dataset.goto) this._navigateTo(btn.dataset.goto);
    });
    const inp = document.getElementById('trCatSearch');
    if (inp) {
      const debounced = trDebounce(v => this._handleSearch(v), 260);
      inp.addEventListener('input', e => debounced(e.target.value));
    }
  }
}

// ─── INIT ────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  window.trCatalog = new TrCatalog();

  const trFlag = document.querySelector('.flag-item--tr');
  if (trFlag) {
    trFlag.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      window.trCatalog.open();
    });
    trFlag.style.cursor = 'pointer';
  }
});
