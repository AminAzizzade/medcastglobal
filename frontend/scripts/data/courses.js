/* Eğitim bilgileri, görselleri ve isteğe bağlı eğitmen bilgisi. */
const demoSampleUrl = 'assets/ornek-ders-demo.mp4';
const demoSamples = [
  { url: demoSampleUrl, title: 'MRG görüntülerine genel bakış', duration: '00:06' },
  { url: 'assets/ornek-ders-demo-2.mp4', title: 'Görüntü inceleme örneği', duration: '00:06' }
];
const siteCourses = [
  {
    "title": "Temel Nöroradyoloji İlkeleri – 1",
    "route": { "step": 1, "stage": "Temel", "focus": "MRG sekansları" },
    "description": "Radyoloji ve nöroloji alanında çalışan asistan ve uzman hekimlere yönelik bu eğitimde T1, T2 ve FLAIR görüntüleri karşılaştırılır. Kesitsel nöroanatomi ve normal varyasyonlar, sistematik görüntü değerlendirme yaklaşımıyla ele alınır.",
    "audience": "Radyoloji ve nöroloji alanında çalışan asistan ve uzman hekimler.",
    "registrationProcess": "Kayıt yöntemi ve iletişim bilgileri eklenecek.",
    "instructorBio": "",
    "module": 1,
    "intro": "Beyin MRG incelemelerinde temel sekansları ayırt etmeyi ve kesitsel nöroanatomiyi sistematik olarak değerlendirmeyi öğrenin.",
    "sampleTitles": ["Temel MRG sekansları", "Kesitsel nöroanatomi"],
    "samplePosters": ["assets/Demiyelinizan Hastalıklarda MRG.jpeg", "assets/Temel Nöroradyoloji İlkeleri–2.jpeg"],
    "topics": [
      ["Temel MRG sekansları", "T1, T2 ve FLAIR sekanslarının özellikleri ve görüntü değerlendirmeye katkıları."],
      ["DWI ve SWI’ye giriş", "Difüzyon ve duyarlılık ağırlıklı görüntülemenin temel kavramları."],
      ["Kesitsel nöroanatomi", "Beyin yapılarını MRG kesitleri üzerinde tanıma ve sistematik olarak inceleme."],
      ["Normal varyasyonlar", "Normal anatomik farklılıkların görüntüler üzerinden değerlendirilmesi."]
    ],
    "sampleUrl": demoSampleUrl,
    "outcomes": [
      "T1, T2 ve FLAIR sekanslarını ayırt etmek",
      "Kesitsel nöroanatomiyi görüntü üzerinde değerlendirmek",
      "Normal varyasyonları tanımak"
    ],
    "date": "26 Nisan 2026",
    "duration": "2,5 saat",
    "summary": "Beyin MRG’de T1, T2 ve FLAIR sekanslarını ayırt etmeyi öğrenin.",
    "instructor": "Doç. Dr. Mert Örnek",
    "series": "Nöroradyoloji serisi",
    "accessDuration": "2 ay erişim",
    "recordingAvailable": true,
    "image": "assets/Temel Nöroradyoloji İlkeleri–1.jpeg"
  },
  {
    "title": "Temel Nöroradyoloji İlkeleri – 2",
    "route": { "step": 2, "stage": "Yorumlama", "focus": "Bulguları yorumlama" },
    "description": "Radyoloji ve nöroloji alanında çalışan asistan ve uzman hekimlere yönelik bu eğitimde DWI, SWI ve kontrastlanma paternleri vakalar üzerinden incelenir. Bulguların klinik bağlamı, yorum tuzakları ve rapora aktarılması birlikte ele alınır.",
    "audience": "Radyoloji ve nöroloji alanında çalışan asistan ve uzman hekimler.",
    "registrationProcess": "Kayıt yöntemi ve iletişim bilgileri eklenecek.",
    "instructorBio": "",
    "module": 2,
    "intro": "Klinik vakalarda DWI ve SWI bulgularını değerlendirin, kontrastlanma paternlerini yorumlayın.",
    "topics": [
      ["DWI ve SWI", "Difüzyon ve duyarlılık ağırlıklı görüntülerin vakalar üzerinden incelenmesi."],
      ["Kontrastlanma paternleri", "Kontrast sonrası görüntülerde paternlerin sistematik olarak değerlendirilmesi."],
      ["Tanısal tuzaklar", "Vakalar üzerinden sık karşılaşılan yorum hataları."],
      ["Günlük raporlama yaklaşımı", "Sekans bulguları ile rapordaki değerlendirme arasındaki ilişki."]
    ],
    "sampleUrl": demoSampleUrl,
    "outcomes": [
      "DWI ve SWI bulgularını klinik vakalar üzerinden değerlendirmek.",
      "Kontrastlanma paternlerini yorumlarken sık karşılaşılan tuzakları tanımak.",
      "Sekans bulgularını günlük raporlama yaklaşımıyla ilişkilendirmek."
    ],
    "date": "5 Mayıs 2026",
    "duration": "2,5 saat",
    "summary": "DWI, SWI ve kontrastlanma paternlerini vakalar üzerinden yorumlayın.",
    "instructor": "Doç. Dr. Mert Örnek",
    "series": "Nöroradyoloji serisi",
    "accessDuration": "2 ay erişim",
    "recordingAvailable": true,
    "image": "assets/Temel Nöroradyoloji İlkeleri–2.jpeg"
  },
  {
    "title": "Sıfırdan Spinal MRG",
    "route": { "step": 3, "stage": "Spinal MRG", "focus": "Spinal görüntüleme" },
    "description": "Radyoloji ve nöroloji alanında çalışan asistan ve uzman hekimlere yönelik bu eğitimde servikal, torakal ve lomber MRG görüntüleri incelenir. Spinal anatomi ve lezyonların kompartmanlara göre değerlendirilmesi, ayırıcı tanı ve raporlama yaklaşımıyla birlikte ele alınır.",
    "audience": "Radyoloji ve nöroloji alanında çalışan asistan ve uzman hekimler.",
    "registrationProcess": "Kayıt yöntemi ve iletişim bilgileri eklenecek.",
    "instructorBio": "",
    "topics": [
      ["Servikal, torakal ve lomber MRG", "Omurganın üç bölgesinin sistematik incelenmesi."],
      ["Spinal anatomi", "Spinal yapıların MRG kesitleri üzerinde tanınması."],
      ["Kompartman yaklaşımı", "Lezyonların anatomik yerleşimlerine göre ele alınması."],
      ["Ayırıcı tanı ve raporlama", "Sık görülen spinal patolojilerde bulguların rapora aktarılması."]
    ],
    "sampleUrl": demoSampleUrl,
    "outcomes": [
      "Servikal, torakal ve lomber incelemelerde spinal anatomiyi değerlendirmek.",
      "Lezyonları yerleştikleri kompartmana göre ele almak.",
      "Sık görülen spinal patolojilerde ayırıcı tanıyı ve raporlamayı yapılandırmak."
    ],
    "date": "6 Haziran 2026",
    "duration": "3 saat",
    "summary": "Spinal MRG’de lezyonları kompartmanlarına göre değerlendirmeyi öğrenin.",
    "instructor": "Doç. Dr. Mert Örnek",
    "accessDuration": "2 ay erişim",
    "recordingAvailable": true,
    "image": "assets/Sıfırdan Spinal MRG.jpeg"
  },
  {
    "title": "MR Anjiyografi ve SVST",
    "route": { "step": 5, "stage": "Damar görüntüleme", "focus": "Arter ve venleri değerlendirme" },
    "description": "Radyoloji ve nöroloji alanında çalışan asistan ve uzman hekimlere yönelik bu eğitimde TOF MR anjiyografi ve MR venografi görüntüleri incelenir. İntrakranyal arterler, venöz sistem ve serebral venöz sinüs trombozu bulguları sistematik olarak ele alınır.",
    "audience": "Radyoloji ve nöroloji alanında çalışan asistan ve uzman hekimler.",
    "registrationProcess": "Kayıt yöntemi ve iletişim bilgileri eklenecek.",
    "instructorBio": "",
    "topics": [
      ["TOF MR anjiyografi", "TOF tekniğinin temel özellikleri."],
      ["İntrakranyal arterler", "Arterlerin MR anjiyografi görüntülerinde sistematik değerlendirilmesi."],
      ["MR venografi", "Serebral venöz sistemin MR venografi ile incelenmesi."],
      ["Serebral venöz sinüs trombozu", "Görüntüleme bulguları, ayırıcı tanı ve yorum tuzakları."]
    ],
    "sampleUrl": demoSampleUrl,
    "outcomes": [
      "TOF MR anjiyografi ve MR venografi tekniklerinin temel özelliklerini tanımak.",
      "İntrakranyal arterleri ve serebral venöz sistemi sistematik biçimde değerlendirmek.",
      "Serebral venöz sinüs trombozunun görüntüleme bulgularını ve sık yorum hatalarını tanımak."
    ],
    "date": "25 Haziran 2026",
    "duration": "3 saat",
    "summary": "MR venografi üzerinden serebral venöz sinüs trombozu bulgularını inceleyin.",
    "instructor": "Doç. Dr. Mert Örnek",
    "accessDuration": "2 ay erişim",
    "recordingAvailable": true,
    "image": "assets/MR Anjiyografi & SVST.jpeg"
  },
  {
    "title": "Demiyelinizan Hastalıklarda MRG",
    "route": { "step": 4, "stage": "Hastalık paterni", "focus": "Ayırıcı tanı" },
    "description": "Radyoloji ve nöroloji alanında çalışan asistan ve uzman hekimlere yönelik bu eğitimde beyin ve spinal MRG paternleri karşılaştırılır. Hastalık aktivitesi, benzer görünümler ve ayırıcı tanı, görüntülerin rapora aktarılmasıyla birlikte ele alınır.",
    "audience": "Radyoloji ve nöroloji alanında çalışan asistan ve uzman hekimler.",
    "registrationProcess": "Kayıt yöntemi ve iletişim bilgileri eklenecek.",
    "instructorBio": "",
    "topics": [
      ["Beyin ve spinal MRG", "Demiyelinizan hastalıklarda beyin ve omurilik bulgularının değerlendirilmesi."],
      ["Görüntüleme paternleri", "Farklı hastalık gruplarının MRG görünümlerinin karşılaştırılması."],
      ["Hastalık aktivitesi", "Aktiviteyle ilişkili görüntüleme bulgularının ele alınması."],
      ["Benzer görünümler ve ayırıcı tanı", "Benzer bulgular veren durumların ayırıcı tanı ve raporlama açısından incelenmesi."]
    ],
    "sampleUrl": demoSampleUrl,
    "outcomes": [
      "Beyin ve spinal MRG’de demiyelinizan hastalıkların görüntüleme paternlerini karşılaştırmak.",
      "Hastalık aktivitesiyle ilişkili bulguları değerlendirmek.",
      "Benzer görünüm veren durumları ayırıcı tanıda ele almak ve bulguları rapora aktarmak."
    ],
    "date": "2 Eylül 2026",
    "duration": "3 saat",
    "summary": "Beyin ve spinal MRG’de demiyelinizan hastalıkların görüntüleme paternlerini karşılaştırın.",
    "instructor": "Doç. Dr. Mert Örnek",
    "accessDuration": "2 ay erişim",
    "recordingAvailable": true,
    "image": "assets/Demiyelinizan Hastalıklarda MRG.jpeg"
  }
];
