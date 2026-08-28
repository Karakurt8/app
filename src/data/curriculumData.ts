import { SlideItem, MosquePart, ProphetStory, ProphetTrait, HolyBookInfo, QuizQuestion } from '../types';

export const PROPHET_TRAITS: ProphetTrait[] = [
  {
    name: 'Sıdk (Doğruluk)',
    arabicName: 'صِدْق',
    meaning: 'Peygamberlerin daima doğru ve dürüst olmaları, asla ve asla yalan söylememeleridir.',
    exampleStory: 'Peygamber Efendimiz (s.a.v.), şaka yaparken bile hiçbir zaman doğrudan ayrılmamış ve haksız bir söz söylememiştir.',
    iconName: 'ShieldCheck',
    color: 'emerald'
  },
  {
    name: 'Emanet (Güvenilirlik)',
    arabicName: 'أَمَانَة',
    meaning: 'Peygamberlerin her konuda güvenilir olmaları, kendilerine bırakılan emanetlere asla hıyanet etmemeleridir.',
    exampleStory: 'Peygamberimiz Hz. Muhammed (s.a.v.) gençliğinde bile herkesin güvendiği biriydi ve ona "Muhammedü\'l-Emîn" (Güvenilir Muhammed) derlerdi.',
    iconName: 'Lock',
    color: 'blue'
  },
  {
    name: 'Fetanet (Akıl ve Zeka)',
    arabicName: 'فَطَانَة',
    meaning: 'Peygamberlerin üstün bir akıl, kavrayış, hikmet ve derin ferasete sahip olmalarıdır.',
    exampleStory: 'Kabe hakemliğinde Hacerü\'l-Esved taşını yerleştirirken çıkan kabile kavgasını, taşı bir örtüye koydurup her kabile reisine tutturarak zekice çözmüştür.',
    iconName: 'Brain',
    color: 'amber'
  },
  {
    name: 'İsmet (Günahtan Korunmuşluk)',
    arabicName: 'عِصْمَة',
    meaning: 'Peygamberlerin gizli ve açık her türlü günahtan, kötü davranıştan ve çirkin huylardan Allah tarafından korunmuş olmalarıdır.',
    exampleStory: 'Hz. Yusuf (a.s.), sarayda karşılaştığı tüm kötü tekliflere ve haksızlıklara karşı dürüstlüğünü ve temizliğini korumuştur.',
    iconName: 'Sparkles',
    color: 'purple'
  },
  {
    name: 'Tebliğ (Mesajı Ulaştırma)',
    arabicName: 'تَبْلِيغ',
    meaning: 'Peygamberlerin Allah\'tan aldıkları vahiy ve emirleri hiç değiştirmeden, eksiltmeden ve korkmadan insanlara ulaştırmalarıdır.',
    exampleStory: 'Hz. Musa (a.s.), Firavun\'un karşısına çıkarak Allah\'ın emirlerini büyük bir cesaretle tebliğ etmiştir.',
    iconName: 'Send',
    color: 'rose'
  }
];

export const HOLY_BOOKS: HolyBookInfo[] = [
  {
    bookName: 'Tevrat',
    prophet: 'Hz. Musa (a.s.)',
    meaning: 'İsrailoğullarına doğru yolu göstermek için indirilmiştir.',
    type: 'kitap',
    pagesOrInfo: '4 Büyük İlahi Kitaptan ilkidir.'
  },
  {
    bookName: 'Zebur',
    prophet: 'Hz. Davud (a.s.)',
    meaning: 'İçerisinde bolca ilahi ve dua yer alır.',
    type: 'kitap',
    pagesOrInfo: 'Hz. Davud\'un güzel sesiyle okuduğu ilahi kitaptır.'
  },
  {
    bookName: 'İncil',
    prophet: 'Hz. İsa (a.s.)',
    meaning: 'Müjde anlamına gelir, sevgi ve merhameti öğütler.',
    type: 'kitap',
    pagesOrInfo: 'Hz. İsa\'ya vahyedilen ilahi kitaptır.'
  },
  {
    bookName: 'Kur\'an-ı Kerim',
    prophet: 'Hz. Muhammed (s.a.v.)',
    meaning: 'Tüm insanlığa gönderilen son ve evrensel ilahi kitaptır.',
    type: 'kitap',
    pagesOrInfo: 'Kıyamete kadar korunacak olan son ilahi rehberdir.'
  },
  {
    bookName: 'Hz. Âdem Suhufları',
    prophet: 'Hz. Âdem (a.s.)',
    meaning: 'İlk insan ve ilk peygambere verilen ilahi sayfalar.',
    type: 'suhuf',
    pagesOrInfo: '10 Sayfa'
  },
  {
    bookName: 'Hz. Şit Suhufları',
    prophet: 'Hz. Şit (a.s.)',
    meaning: 'İnsanlara ahlak ve düzeni öğreten vahiyler.',
    type: 'suhuf',
    pagesOrInfo: '50 Sayfa'
  },
  {
    bookName: 'Hz. İdris Suhufları',
    prophet: 'Hz. İdris (a.s.)',
    meaning: 'Yazı yazmayı ve terziliği de insanlara öğreten peygamber.',
    type: 'suhuf',
    pagesOrInfo: '30 Sayfa'
  },
  {
    bookName: 'Hz. İbrahim Suhufları',
    prophet: 'Hz. İbrahim (a.s.)',
    meaning: 'Tevhid inancını ve güzel ahlakı açıklayan sayfalar.',
    type: 'suhuf',
    pagesOrInfo: '10 Sayfa'
  }
];

export const PRESENTATION_SLIDES: SlideItem[] = [
  {
    id: 'intro-prophets',
    unit: 'prophets',
    title: '1. Peygamberler Kimlerdir?',
    subtitle: 'İlahi Mesajın Rehberleri ve Elçileri',
    summary: 'Allah (c.c.), insanları karanlıktan aydınlığa çıkarmak, iyiyi kötüyü öğretmek ve doğru yolu göstermek için içlerinden seçtiği elçiler göndermiştir. Bu elçilere peygamber denir.',
    bulletPoints: [
      'Peygamberler de bizim gibi birer insandır; yer, içer, sevinir ve üzülürler.',
      'İnsanlara en güzel ahlak örneği olmuş ve bizzat yaşayarak öğretmişlerdir.',
      'İlk peygamber Hz. Âdem (a.s.), son peygamber ise Hz. Muhammed (s.a.v.)\'dir.',
      'Kur\'an-ı Kerim\'de adı geçen 25 peygamber vardır.'
    ],
    keyTerms: [
      { term: 'Nebi', definition: 'Kendisine yeni bir kitap verilmeyen, önceki peygamberin şeriatını anlatan peygamber.', iconName: 'Compass' },
      { term: 'Resul', definition: 'Kendisine yeni bir kutsal kitap ve şeriat verilen ulu peygamber.', iconName: 'BookOpen' },
      { term: 'Vahiy', definition: 'Allah\'ın emir ve yasaklarını Cebrail (a.s.) vasıtasıyla peygamberlere bildirmesi.', iconName: 'Zap' }
    ],
    interactiveQuestion: {
      question: 'Kendisine yeni bir kutsal kitap verilen peygamberlere ne ad verilir?',
      options: ['Nebi', 'Resul', 'Müezzin', 'İmam'],
      correctIndex: 1,
      explanation: 'Harika! Kendisine yeni kitap verilen peygamberlere "Resul", önceki kitabı tebliğ edenlere ise "Nebi" denir.'
    },
    classroomTip: 'Sınıf içi etkinlik: "Peygamberler neden insanlardan seçilmiştir? Bir melek peygamber olsaydı bize nasıl örnek olurdu?" sorusunu tartışınız.',
    badgeEarned: 'Peygamber Kaşifi',
    visualType: 'prophet_concept'
  },
  {
    id: 'prophet-traits-slide',
    unit: 'prophets',
    title: '2. Peygamberlerin 5 Temel Sıfatı',
    subtitle: 'Her Peygamberde Bulunan Üstün Özellikler',
    summary: 'Tüm peygamberler Allah tarafından özel olarak seçilmiş olup onları diğer insanlardan üstün kılan ve örnek yapan 5 ortak sıfat vardır.',
    bulletPoints: [
      'Sıdk: Doğruluk ve dürüstlük (Asla yalan söylemezler).',
      'Emanet: Güvenilirlik (Her konuda güven timsalidirler).',
      'Fetanet: Üstün akıl ve zeka (Sorunları ferasetle çözerler).',
      'İsmet: Günahtan korunmuşluk (Temiz bir hayat yaşarlar).',
      'Tebliğ: Vahyi eksiksiz ve korkusuzca insanlara bildirme.'
    ],
    keyTerms: [
      { term: 'Sıdk', definition: 'Özü sözü bir olmak, doğru sözlülük.', iconName: 'CheckCircle2' },
      { term: 'Emanet', definition: 'Hıyanet etmemek, Muhammedü\'l-Emin olmak.', iconName: 'Shield' },
      { term: 'Fetanet', definition: 'Keskin zeka, pratik ve adil çözüm kabiliyeti.', iconName: 'Lightbulb' },
      { term: 'İsmet', definition: 'Günahlardan ve çirkinliklerden uzak durmak.', iconName: 'Sparkles' },
      { term: 'Tebliğ', definition: 'Allah\'ın vahyini değiştirmeden aktarmak.', iconName: 'Share2' }
    ],
    interactiveQuestion: {
      question: 'Peygamber Efendimiz\'e gençliğinde dürüst ve güvenilir olduğu için verilen "Muhammedü\'l-Emin" lakabı peygamberlerin hangi sıfatıyla doğrudan ilgilidir?',
      options: ['Fetanet', 'Emanet', 'Tebliğ', 'İsmet'],
      correctIndex: 1,
      explanation: 'Tebrikler! Emanet sıfatı güvenilirlik demektir ve Muhammedü\'l-Emin ismi buradan gelir.'
    },
    classroomTip: 'Hafıza oyunu: Baş harflerini birleştirerek SEFİT (Sıdk, Emanet, Fetanet, İsmet, Tebliğ) şifresiyle kolayca ezberleyebilirsiniz!',
    badgeEarned: 'Sıfat Ustası',
    visualType: 'prophet_attributes'
  },
  {
    id: 'holy-books-slide',
    unit: 'prophets',
    title: '3. İlahi Kitaplar ve Suhuflar',
    subtitle: 'Yüce Allah\'ın İnsanlığa Gönderdiği Rehberler',
    summary: 'Allah, insanlara emir ve yasaklarını bildirmek, ibadetleri öğretmek için 4 büyük kitap ve bazı peygamberlere de sayfalar (suhuflar) indirmiştir.',
    bulletPoints: [
      'Tevrat: Hz. Musa\'ya (a.s.) vahyedilmiştir.',
      'Zebur: Hz. Davud\'a (a.s.) vahyedilmiştir.',
      'İncil: Hz. İsa\'ya (a.s.) vahyedilmiştir.',
      'Kur\'an-ı Kerim: Peygamberimiz Hz. Muhammed\'e (s.a.v.) vahyedilmiştir.',
      'Toplam 100 sayfa suhuf vardır: Hz. Âdem (10), Hz. Şit (50), Hz. İdris (30), Hz. İbrahim (10).'
    ],
    keyTerms: [
      { term: 'Suhuf', definition: 'Küçük kitapçıklar, sayfalar halinde indirilen vahiyler (Çoğulu: Suhuf, Tekili: Sahife).', iconName: 'FileText' },
      { term: 'Son Kitap', definition: 'Kur\'an-ı Kerim kıyamete kadar korunacak olan son ilahi rehberdir.', iconName: 'Bookmark' }
    ],
    interactiveQuestion: {
      question: 'Hangisi kendisine "Zebur" kitabı indirilen peygamberdir?',
      options: ['Hz. İsa', 'Hz. Davud', 'Hz. Musa', 'Hz. İbrahim'],
      correctIndex: 1,
      explanation: 'Doğru cevap! Zebur Hz. Davud (a.s.)\'a indirilmiştir.'
    },
    classroomTip: 'Etkinlik: "Kitap - Peygamber Eşleştirme" yarışmasıyla sınıfta 4 grubu yarıştırabilirsiniz.',
    badgeEarned: 'Kitap Muhafızı',
    visualType: 'holy_books'
  },
  {
    id: 'mosque-intro-slide',
    unit: 'mosques',
    title: '4. Camileri Tanıyalım: Birlik ve Huzur Mekanları',
    subtitle: 'Mimarimiz, Kültürümüz ve İbadet Alanlarımız',
    summary: 'Cami, Müslümanların günde 5 vakit bir araya gelip cemaatle namaz kıldıkları, dua ettikleri, ilim öğrendikleri ve kaynaştıkları kutsal mekanlardır. "Cami" kelimesi toplayan, bir araya getiren demektir.',
    bulletPoints: [
      'İlk inşa edilen mescit: Kuba Mescidi; Medine\'deki ana merkez: Mescid-i Nebevi\'dir.',
      'Cami sadece namaz yeri değil, aynı zamanda yardımlaşma, sevgi ve kardeşlik yuvasıdır.',
      'Tarihimizde camiler etrafında külliyeler kurularak halkın eğitim, sağlık ve beslenme ihtiyaçları karşılanmıştır.',
      'Mimar Sinan gibi büyük mimarlarımız dünyaca ünlü şaheser camiler inşa etmiştir.'
    ],
    keyTerms: [
      { term: 'Mescit', definition: 'Secde edilen yer demektir. Genellikle minaresi olmayan daha küçük ibadethanelere denir.', iconName: 'Home' },
      { term: 'Cami', definition: 'İnsanları bir araya getiren, cuma ve bayram namazlarının kılındığı büyük ibadethane.', iconName: 'Building' },
      { term: 'Külliye', definition: 'Cami merkezinde kurulan okul, hastane, aşevi gibi yapı topluluğu.', iconName: 'Layers' }
    ],
    interactiveQuestion: {
      question: '"Cami" kelimesinin sözlük anlamı nedir?',
      options: ['Yüksek bina', 'Toplayan, bir araya getiren', 'Sessiz mekan', 'Taş yapı'],
      correctIndex: 1,
      explanation: 'Harika! Cami "toplayan, bir araya getiren" anlamına gelir çünkü müminleri saflarda birleştirir.'
    },
    classroomTip: 'Düşünelim: "Cemaatle namaz kılmak toplumda sevgi ve kaynaşmayı nasıl artırır?"',
    badgeEarned: 'Cami Gönüllüsü',
    visualType: 'community_spirit'
  },
  {
    id: 'mosque-interior-slide',
    unit: 'mosques',
    title: '5. Caminin İç Bölümleri',
    subtitle: 'Mihrap, Minber, Vaaz Kürsüsü ve Kubbe',
    summary: 'Bir caminin içine girdiğimizde ibadeti kolaylaştıran, sesin duyulmasını sağlayan ve estetik katan özel bölümlerle karşılaşırız.',
    bulletPoints: [
      'Mihrap: İmamın namaz kıldırırken yöneldiği, kıble yönündeki girintili yerdir.',
      'Minber: Cuma ve bayram günleri imamın hutbe okumak için çıktığı merdivenli yüksek yerdir.',
      'Vaaz Kürsüsü: Cemaate dini nasihat ve vaaz vermek için oturulan yüksekçe yerdir.',
      'Kubbe: Caminin tavanındaki yarım küre şeklindeki örtüdür; sesi yankılatır ve genişlik hissi verir.',
      'Mahfil: Müezzinlerin ezan, kamet ve tesbihat yaptığı özel bölümdür.'
    ],
    keyTerms: [
      { term: 'Mihrap', definition: 'Kıble yönündeki oyuk bölüm (İmam durur).', iconName: 'Compass' },
      { term: 'Minber', definition: 'Basamaklı hutbe kürsüsü (Cuma/Bayram).', iconName: 'TrendingUp' },
      { term: 'Kürsü', definition: 'Vaaz ve ders verilen sandalye/sedir.', iconName: 'Book' },
      { term: 'Kubbe', definition: 'Tavanı örten ferah yarım küre.', iconName: 'Circle' }
    ],
    interactiveQuestion: {
      question: 'İmamın Cuma namazında hutbe okumak için basamaklarını çıktığı yer neresidir?',
      options: ['Mihrap', 'Minber', 'Vaaz Kürsüsü', 'Şadırvan'],
      correctIndex: 1,
      explanation: 'Tebrikler! Basamaklı yüksek yere Minber denir.'
    },
    classroomTip: 'Akıllı Tahta İpucu: Yan sekmedeki "Cami Keşif Rehberi"ne tıklayarak iç bölümleri 3 boyutlu gibi inceleyebilirsiniz!',
    badgeEarned: 'İç Mekan Mimarı',
    visualType: 'mosque_interior'
  },
  {
    id: 'mosque-exterior-slide',
    unit: 'mosques',
    title: '6. Caminin Dış Bölümleri ve Külliye',
    subtitle: 'Minare, Şerefe, Şadırvan, Alem ve Avlu',
    summary: 'Caminin dışı da muhteşem bir mimari düzene sahiptir. Gökyüzüne yükselen minareler ve abdest alınan şadırvanlar caminin sembolleridir.',
    bulletPoints: [
      'Minare: Ezan okunan, göğe doğru uzanan zarif kulelerdir.',
      'Şerefe: Minarenin etrafındaki balkon şeklindeki çıkıntıdır.',
      'Alem: Kubbe ve minarelerin tepesindeki hilal şeklindeki madeni süstür.',
      'Şadırvan: Avluda bulunan, namaz öncesi temizlenip abdest alınan şırıl şırıl su kubbesidir.',
      'Avlu: Caminin önündeki geniş toplanma ve yürüyüş bahçesidir.'
    ],
    keyTerms: [
      { term: 'Minare', definition: 'Ezanın uzaklara duyurulması için yapılan kule.', iconName: 'TowerControl' },
      { term: 'Şerefe', definition: 'Minarenin etrafını saran korkuluklu balkon.', iconName: 'Maximize2' },
      { term: 'Alem', definition: 'En tepedeki hilal (ay) madeni sembol.', iconName: 'Moon' },
      { term: 'Şadırvan', definition: 'Abdest alma musluklarının olduğu çeşme.', iconName: 'Droplets' }
    ],
    interactiveQuestion: {
      question: 'Minarelerin üzerinde bulunan balkon şeklindeki bölüme ne ad verilir?',
      options: ['Şadırvan', 'Şerefe', 'Alem', 'Mahfil'],
      correctIndex: 1,
      explanation: 'Bravo! Müezzinin eskiden ezan okumak için çıktığı balkona "Şerefe" denir.'
    },
    classroomTip: 'Soru: "Bir camide neden birden fazla minare veya şerefe olabilir?" (Padişah camilerinde ihtişam ve sesin her yöne gitmesi için)',
    badgeEarned: 'Minare Gözcüsü',
    visualType: 'mosque_exterior'
  },
  {
    id: 'mosque-etiquette-slide',
    unit: 'mosques',
    title: '7. Cami Adabı ve Saygı Kuralları',
    subtitle: 'Allah\'ın Evinde Nasıl Davranmalıyız?',
    summary: 'Camiye girerken ve içeride bulunurken dikkat etmemiz gereken güzel ahlak ve nezaket kuralları vardır.',
    bulletPoints: [
      'Camiye temiz ve güzel kıyafetlerle, temiz çoraplarla gidilir.',
      'Camiye sağ ayakla girilir ve "Allah\'ım bana rahmet kapılarını aç" diye dua edilir.',
      'İçeride yüksek sesle konuşulmaz, koşulmaz, ibadet edenler rahatsız edilmez.',
      'Telefonların sesi mutlaka kapatılır veya sessize alınır.',
      'Çıkarken sol ayakla çıkılır ve şükredilir.'
    ],
    keyTerms: [
      { term: 'Huşu', definition: 'Kalbin saygı, sevgi ve huzurla Allah\'a yönelmesi.', iconName: 'Heart' },
      { term: 'Edep & Nezaket', definition: 'Başkalarının ibadet hakkına saygı duymak.', iconName: 'Smile' }
    ],
    interactiveQuestion: {
      question: 'Camiye girerken hangi ayakla girmek ve ne yapmak sünnettir?',
      options: ['Sol ayakla girmek ve koşmak', 'Sağ ayakla girmek ve dua etmek', 'Ayakkabıyla girmek', 'Yüksek sesle selam vermek'],
      correctIndex: 1,
      explanation: 'Doğru! Sağ ayakla girilir ve rahmet duası edilir.'
    },
    classroomTip: 'Uygulama: Caminin giriş duasını hep birlikte sınıfta tekrar edelim: "Allâhümmeftah lî ebvâbe rahmetik."',
    badgeEarned: 'Edep Rehberi',
    visualType: 'community_spirit'
  }
];

export const MOSQUE_PARTS: MosquePart[] = [
  // İç Bölümler
  {
    id: 'mihrap',
    name: 'Mihrap',
    location: 'interior',
    shortDesc: 'İmamın cemaate namaz kıldırırken durduğu, kıble yönündeki oyuk.',
    detailedDesc: 'Mihrap, caminin ana duvarında kıble (Kabe) istikametini gösteren özel girintidir. Genellikle çiniler, mermerler veya hat sanatı ayetlerle süslenir. İmam cemaatin önüne geçerek burada namazı kıldırır.',
    purpose: 'Cemaatin kıbleye tam yönelmesini sağlar ve imamın duracağı yeri belirler.',
    funFact: 'Tarihi camilerde mihrapların üzerinde genellikle "Küllüme dehale aleyha Zekeriyyel mihrab" (Zekeriya onun yanına, mihraba her girdiğinde...) ayeti yazılıdır.',
    coordinates: { x: 50, y: 55 },
    icon: 'Compass',
    audioText: 'Mihrap, caminin kıble yönündeki oyuk bölümdür. İmam efendi cemaate namaz kıldırırken tam burada durur.'
  },
  {
    id: 'minber',
    name: 'Minber',
    location: 'interior',
    shortDesc: 'Cuma ve bayram namazlarında hutbe okumak için çıkılan merdivenli yüksek yer.',
    detailedDesc: 'Mihrabın hemen sağ tarafında yer alan basamaklı ve külahlı ahşap veya mermer yapıdır. İmam basamakları çıkarak cemaatin rahatça görebileceği ve duyabileceği yükseklikten hutbe okur.',
    purpose: 'Hutbe okunurken hatibin tüm cemaate hitap edebilmesini sağlar.',
    funFact: 'Peygamber Efendimiz (s.a.v.) Medine\'de ilk başlarda hurma kütüğüne dayanarak hutbe okurdu, daha sonra 3 basamaklı ahşap bir minber yapılmıştır.',
    coordinates: { x: 74, y: 56 },
    icon: 'TrendingUp',
    audioText: 'Minber, Cuma ve bayram namazlarında imamın hutbe okumak için çıktığı basamaklı yüksek bölümdür.'
  },
  {
    id: 'kursu',
    name: 'Vaaz Kürsüsü',
    location: 'interior',
    shortDesc: 'Cemaate dini öğütler, vaazlar vermek ve ders anlatmak için oturulan yüksekçe yer.',
    detailedDesc: 'Genellikle mihrabın sol tarafında bulunan, merdivenle çıkılan oturma yeridir. Namaz öncesinde veya sonrasında vaiz veya hoca cemaate Kur\'an tefsiri, hadis ve güzel ahlak sohbetleri yapar.',
    purpose: 'Cemaatin din görevlisini rahatça dinleyip görmesini sağlamak.',
    funFact: 'Kürsülerde otururken rahat ders anlatılması için özel rahle ve kitap koyma bölmesi bulunur.',
    coordinates: { x: 26, y: 56 },
    icon: 'BookOpen',
    audioText: 'Vaaz Kürsüsü, cemaate güzel ahlak ve dini öğütler vermek için oturulan yüksekçe yerdir.'
  },
  {
    id: 'kubbe',
    name: 'Kubbe',
    location: 'interior',
    shortDesc: 'Caminin üzerini örten yarım küre şeklindeki görkemli tavan.',
    detailedDesc: 'Geniş bir iç mekan oluşturmak, aradaki sütunları azaltarak safları birleştirmek için geliştirilmiş mimari harikadır. Sesi muazzam bir şekilde dağıtır ve içindeki pencerelerden içeriye huzurlu bir ışık süzülür.',
    purpose: 'Kolon ihtiyacını azaltıp ferah bir ibadet salonu oluşturmak ve akustiği güçlendirmek.',
    funFact: 'Mimar Sinan\'ın Selimiye Camii\'ndeki kubbesi 31.25 metre çapındadır ve tek bir kubbe ile koca bir salon örtülmüştür.',
    coordinates: { x: 50, y: 20 },
    icon: 'Circle',
    audioText: 'Kubbe, caminin tavanını örten yarım küre şeklindeki görkemli yapıdır. Sesi yankılatır ve genişlik verir.'
  },
  {
    id: 'mahfil',
    name: 'Müezzin Mahfili',
    location: 'interior',
    shortDesc: 'Müezzinlerin namazda kamet getirdiği, tesbihat yaptığı yükseltilmiş platform.',
    detailedDesc: 'Caminin arka veya orta tarafında ahşap veya mermerden parmaklıklarla çevrilmiş özel bölümdür. Müezzinler buradan namaz tekbirlerini cemaate iletirler. Ayrıca padişahların namaz kıldığı "Hünkar Mahfili" ve kadınların ibadet ettiği "Kadınlar Mahfili" de vardır.',
    purpose: 'Müezzinlerin sesini tüm camiye duyurmasını ve ibadet düzenini koordine etmesini sağlar.',
    funFact: 'Büyük camilerde müezzinler karşılıklı ses vererek adeta bir koro uyumuyla kamet ve tesbihat yaparlar.',
    coordinates: { x: 50, y: 78 },
    icon: 'Layers',
    audioText: 'Müezzin Mahfili, müezzinlerin kamet getirip tesbihat yaptığı hafif yükseltilmiş özel bölümdür.'
  },
  {
    id: 'hali-saflar',
    name: 'Halı ve Saflar',
    location: 'interior',
    shortDesc: 'Cemaatin omuz omuza, düzgün saflar halinde namaz kılması için çizgili temiz zemin.',
    detailedDesc: 'Camilerin zemini boydan boya yumuşak, desenli ve çizgili halılarla kaplıdır. Çizgiler cemaatin düz bir hat halinde saf tutmasını sağlar.',
    purpose: 'Secde ederken rahatlık, temizlik ve intizamlı saf düzeni sağlamak.',
    funFact: 'Peygamber Efendimiz "Saflarınızı düzgün tutunuz, meleklerin safı gibi saf tutunuz" buyurarak safların intizamını öğütlemiştir.',
    coordinates: { x: 50, y: 88 },
    icon: 'Grid',
    audioText: 'Halı ve saflar, cemaatin omuz omuza, intizam içinde namaz kılması için hazırlanmış temiz çizgili örtüdür.'
  },
  // Dış Bölümler
  {
    id: 'minare',
    name: 'Minare',
    location: 'exterior',
    shortDesc: 'Ezanın uzak mesafelere duyurulması için yapılan ince, uzun kule.',
    detailedDesc: 'Caminin ana gövdesine bitişik veya köşelerinde gökyüzüne doğru yükselen zarif yapılardır. İçindeki döner merdivenlerle şerefelere çıkılır. Tepesinde alem bulunur.',
    purpose: 'Eski dönemlerde ezanın tüm şehre duyurulmasını sağlamak ve caminin yerini uzaktan belli etmek.',
    funFact: 'İstanbul\'daki Sultanahmet Camii 6 minarelidir ve dünyadaki en meşhur minareli yapılardandır.',
    coordinates: { x: 20, y: 35 },
    icon: 'TowerControl',
    audioText: 'Minare, ezanın uzaklara duyurulması için inşa edilen göğe yükselen zarif kulelerdir.'
  },
  {
    id: 'serefe',
    name: 'Şerefe',
    location: 'exterior',
    shortDesc: 'Minarenin gövdesini çepeçevre saran, etrafı parmaklıklı balkon.',
    detailedDesc: 'Müezzinin minare merdivenlerinden tırmanıp dışarı çıktığı ve dört bir yana dönerek ezan okuduğu balkon kısmıdır. Bir minarede 1, 2 veya 3 şerefe bulunabilir.',
    purpose: 'Müezzinin açık havada ezanı dört bir yana seslendirmesini sağlamak.',
    funFact: 'Edirne Selimiye Camii\'nin minarelerindeki 3 şerefeye çıkan 3 ayrı merdiven vardır ve yukarı çıkanlar birbirini hiç görmez!',
    coordinates: { x: 20, y: 22 },
    icon: 'Maximize2',
    audioText: 'Şerefe, minarenin etrafını saran ve müezzinin çıkıp ezan okuduğu balkon şeklindeki bölümdür.'
  },
  {
    id: 'sadirvan',
    name: 'Şadırvan',
    location: 'exterior',
    shortDesc: 'Cami avlusunda bulunan, abdest almak için etrafında musluklar olan havuzlu su kubbesi.',
    detailedDesc: 'Caminin avlu merkezinde yer alan sekizgen veya yuvarlak sütunlu, çatılı ve oturaklı su yapısıdır. İnsanlar burada namaz öncesi tertemiz abdest alırlar.',
    purpose: 'Cemaatin rahatça abdest alabilmesi ve serinlemesi.',
    funFact: 'Şadırvanların ortasındaki fıskiyeden akan su sesi, avluda bekleyen insanlara huzur verir.',
    coordinates: { x: 50, y: 80 },
    icon: 'Droplets',
    audioText: 'Şadırvan, cami avlusunda cemaatin oturarak abdest aldığı çeşmeli ve kubbeli su yapısıdır.'
  },
  {
    id: 'alem',
    name: 'Alem',
    location: 'exterior',
    shortDesc: 'Kubbe ve minarelerin en üst noktasına yerleştirilen hilal (ay) şeklindeki madeni süs.',
    detailedDesc: 'Genellikle bakır, bronz veya pirinçten yapılan ve altın varakla kaplanan hilal şeklindeki tepeliktir. İslam\'ın sembolü olan hilali gökyüzüne taşır.',
    purpose: 'Caminin zirve noktasını süslemek ve İslam medeniyetinin sembolünü taşımak.',
    funFact: 'Alemler aynı zamanda kubbe kurşunlarının birleşim yerini yağmur ve rüzgardan koruyan mimari bir kilit vazifesi görür.',
    coordinates: { x: 50, y: 6 },
    icon: 'Moon',
    audioText: 'Alem, kubbenin ve minarenin en tepesinde parıldayan hilal şeklindeki madeni süstür.'
  },
  {
    id: 'avlu',
    name: 'Cami Avlusu',
    location: 'exterior',
    shortDesc: 'Caminin etrafını çevreleyen geniş, ferah ve revaklı açık alan.',
    detailedDesc: 'Camiye girmeden önceki geniş toplanma bahçesidir. Etrafında genellikle sütunlu revaklar, ağaçlar, çiçekler ve dinlenme bankları bulunur.',
    purpose: 'Cemaatin buluşması, bayramlaşması, cenaze namazı kılınması ve taşan cemaatin saf tutması.',
    funFact: 'Tarihi cami avlularında güvercinler için özel kuş evleri (kuş sarayları) yapılmıştır.',
    coordinates: { x: 50, y: 92 },
    icon: 'Sun',
    audioText: 'Cami Avlusu, caminin etrafındaki ferah toplanma alanıdır. Cemaat burada hasbihal eder ve buluşur.'
  },
  // Külliye
  {
    id: 'kulliye-bilesen',
    name: 'Külliye ve Sosyal Alanlar',
    location: 'kulliye',
    shortDesc: 'Cami merkezli okul (medrese), aşevi (imarethane), hastane (darüşşifa) bütünü.',
    detailedDesc: 'Osmanlı ve Selçuklu mimarisinde camiler tek başına değil, birer hayat ve yardımlaşma merkezi olan külliyelerin kalbinde yer alırdı. Külliyede kütüphane, medrese, aşevi, hastane, hamam ve kervansaray bulunurdu.',
    purpose: 'Toplumun tüm eğitim, sağlık, beslenme ve sosyal ihtiyaçlarını tek bir merkezde ücretsiz karşılamak.',
    funFact: 'Fatih Külliyesi ve Süleymaniye Külliyesi o dönemin dünyanın en modern üniversite ve tıp kampüsleriydi.',
    coordinates: { x: 82, y: 75 },
    icon: 'Home',
    audioText: 'Külliye, cami merkezinde kurulan ve medrese, aşevi, hastane gibi yapıları barındıran yardımlaşma merkezidir.'
  }
];

export const PROPHET_STORIES: ProphetStory[] = [
  {
    id: 'hz-ibrahim',
    prophetName: 'Hz. İbrahim (a.s.)',
    title: 'Tevhid Mücadelesi ve Ateşin Gülistan Olması',
    theme: 'Cesaret, Tevhid ve Allah\'a Sonsuz Güven',
    periodOrLocation: 'Babil / Mezopotamya & Mekke',
    summary: 'Hz. İbrahim, aklını kullanarak putların ve yıldızların ilah olamayacağını anlamış, tek olan Allah\'a inanmış ve ateşe atıldığında teslimiyetiyle ateşi bir gül bahçesine çevirmiştir.',
    chapters: [
      {
        title: '1. Yıldızları ve Ay\'ı Tefekkür Etmesi',
        content: 'Hz. İbrahim gençliğinde gökyüzünü inceledi. Parlayan bir yıldız gördü, "Rabbim bu mu?" dedi. Yıldız batınca, "Ben batanları sevmem" dedi. Ay\'ı ve Güneş\'i gördü, onlar da batınca anladı ki: Bütün bu alemi yaratan ve asla yok olmayan tek bir Yaratıcı vardır, O da Allah\'tır.',
        illustrationTheme: 'star_sky',
        keyMoral: 'Aklımızı kullanarak ve tabiatı inceleyerek Allah\'ın varlığını ve birliğini anlayabiliriz.'
      },
      {
        title: '2. Putları Kırması ve Nemrut\'un Öfkesi',
        content: 'Kavmi taştan ve tahtadan yaptıkları putlara tapıyordu. Hz. İbrahim bayram gününde tapınağa girdi ve en büyük put hariç hepsini kırdı, baltayı da büyük putun boynuna astı. Kavmi gelip "Bunu kim yaptı?" deyince, "Belki şu büyük yapmıştır, ona sorun!" dedi. Putların konuşamadığını ve kendilerini bile koruyamadığını kavmine ispatladı.',
        illustrationTheme: 'temple_axes',
        keyMoral: 'Hakikati savunurken zekamızı ve mantığımızı kullanmalıyız.'
      },
      {
        title: '3. Ateşin Gül Bahçesine Dönüşmesi',
        content: 'Zalim kral Nemrut çok öfkelendi ve devasa bir ateş yaktırıp Hz. İbrahim\'i ateşe fırlattırdı. Hz. İbrahim mancınıktayken bile sadece "Hasbünallâh ve ni\'mel vekîl" (Allah bize yeter, O ne güzel vekildir) dedi. Yüce Allah ateşe emretti: "Ey ateş! İbrahim\'e karşı serin ve esenlik ol!" Ateş bir anda yemyeşil bir gül bahçesine, alevler serin sulara dönüştü.',
        illustrationTheme: 'rose_garden',
        keyMoral: 'Allah\'a güvenen ve O\'na sığınan insanı hiçbir kötülük alt edemez.'
      }
    ],
    lifeLessons: [
      'Her zaman doğruyu ve adaleti savunmalı, kimseden korkmamalıyız.',
      'Zorluklar karşısında Allah\'a tevekkül etmeli, O\'na güvenmeliyiz.',
      'Hz. İbrahim gibi misafirperver ve cömert olmalıyız (Halilullah).'
    ],
    quranVerse: {
      surah: 'Enbiyâ Suresi, 69. Ayet',
      text: 'قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ',
      meaning: '"Biz de dedik ki: Ey ateş! İbrahim\'e karşı serin ve esenlik ol!"'
    },
    badge: 'Tevhid Kahramanı'
  },
  {
    id: 'hz-yunus',
    prophetName: 'Hz. Yunus (a.s.)',
    title: 'Ninova Halkı, Fırtınalı Deniz ve Balığın Karnındaki Dua',
    theme: 'Sabır, Tevbe ve Samimi Dua',
    periodOrLocation: 'Ninova (Musul) & Akdeniz',
    summary: 'Hz. Yunus, kavminin inanmamasına üzülüp erken ayrılınca büyük bir imtihanla karşılaştı; balığın karnında samimiyetle dua ederek kurtuluşa erdi.',
    chapters: [
      {
        title: '1. Ninova\'ya Tebliğ ve Gemideki Fırtına',
        content: 'Hz. Yunus, Ninova halkını yıllarca tek Allah\'a inanmaya ve iyi insan olmaya çağırdı. Ancak halk inat etti. Hz. Yunus sabırsızlanıp şehirden ayrıldı ve bir gemiye bindi. Açık denizde şiddetli bir fırtına koptu, gemi batmak üzereydi.',
        illustrationTheme: 'storm_ship',
        keyMoral: 'Görevlerimizi yaparken her zaman sabırlı ve kararlı olmalıyız.'
      },
      {
        title: '2. Balığın Karnındaki İmtihan ve Meşhur Dua',
        content: 'Denize düşen Hz. Yunus\'u büyük bir balık yuttu. Karanlıklar içinde (gecenin karanlığı, denizin derinliği ve balığın karnı) Hz. Yunus hatasını anladı ve gözyaşlarıyla şu duayı yaptı: "Lâ ilâhe illâ ente sübhâneke innî küntü minez-zâlimîn" (Senden başka hiçbir ilah yoktur. Seni her türlü eksiklikten tenzih ederim. Gerçekten ben haksızlık edenlerden oldum).',
        illustrationTheme: 'whale_prayer',
        keyMoral: 'Hata yaptığımızda samimiyetle tevbe etmeli ve Allah\'tan af dilemeliyiz.'
      },
      {
        title: '3. Kurtuluş ve Ninova Halkının İmanı',
        content: 'Yüce Allah Hz. Yunus\'un samimi duasını kabul etti. Balık onu zarar vermeden sahile bıraktı. Üzerine gölge yapması için kabak cinsi geniş yapraklı bir bitki bitirildi. Hz. Yunus iyileşip Ninova\'ya döndüğünde gördü ki, halk da pişman olmuş ve hepsi Allah\'a iman etmiştir.',
        illustrationTheme: 'beach_tree',
        keyMoral: 'Dua müminin en büyük sığınağıdır; samimi dualar karanlıkları aydınlığa çevirir.'
      }
    ],
    lifeLessons: [
      'Zor durumlarda ümitsizliğe kapılmayıp dua etmeliyiz.',
      'Hatamızı kabul etmek ve özür dilemek bir erdemdir.',
      'Sabır, başarının ve kurtuluşun anahtarıdır.'
    ],
    quranVerse: {
      surah: 'Enbiyâ Suresi, 87. Ayet',
      text: 'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
      meaning: '"Senden başka ilah yoktur. Seni tenzih ederim. Şüphesiz ben haksızlık edenlerden oldum."'
    },
    badge: 'Dua ve Sabır Yıldızı'
  },
  {
    id: 'hz-nuh',
    prophetName: 'Hz. Nuh (a.s.)',
    title: 'Büyük Sabır, Gemi İnşası ve Tufan',
    theme: 'Yılmadan Çalışmak ve İlahi Kurtuluş',
    periodOrLocation: 'Mezopotamya & Cudi Dağı',
    summary: 'Hz. Nuh, yüzlerce yıl insanları iyiliğe ve adalete çağırdı. Karada devasa bir gemi inşa ederek inananları ve hayvan çiftlerini tufandan kurtardı.',
    chapters: [
      {
        title: '1. Yüz Yıllarca Süren Sabırlı Tebliğ',
        content: 'Hz. Nuh kavmine bıkmadan usanmadan sevgiyi, dürüstlüğü ve Allah\'a kulluğu anlattı. Gece gündüz onları doğru yola çağırdı. Ancak kibirli zenginler onunla alay ettiler ve yoksul inananları küçümsediler.',
        illustrationTheme: 'nuh_preach',
        keyMoral: 'İyiliği anlatırken insanların alaylarına aldırmamalı, sabırla devam etmeliyiz.'
      },
      {
        title: '2. Karada Gemi İnşası',
        content: 'Allah Hz. Nuh\'a büyük bir gemi yapmasını vahyetti. Çölün ortasında gemi yaparken inkarcılar "Deniz yokken gemi mi yapıyorsun?" diye gülüyorlardı. Hz. Nuh ise Allah\'ın emrine tam teslim oldu ve tahtaları çivileyerek dev gemiyi bitirdi.',
        illustrationTheme: 'nuh_ark_build',
        keyMoral: 'Emek ve azim olmadan başarı gelmez; Allah\'ın yardımına inanarak çok çalışmalıyız.'
      },
      {
        title: '3. Tufan ve Cudi Dağı\'na Oturuş',
        content: 'Gökten sular boşandı, yerden pınarlar fışkırdı. Hz. Nuh inananları ve her hayvan türünden birer çifti gemiye aldı. Büyük tufanın ardından sular çekildi ve gemi bereketli Cudi Dağı\'na oturdu. İnsanlık tertemiz bir sayfayla yeniden başladı.',
        illustrationTheme: 'nuh_ark_float',
        keyMoral: 'İyilik ve dürüstlük er ya da geç zafere ulaşır.'
      }
    ],
    lifeLessons: [
      'Zorluklar karşısında asla pes etmemek gerekir.',
      'Hayvanları ve tüm canlıları korumak, onlara şefkat göstermek ilahi bir görevdir.',
      'Doğru yolda yürürken çoğunluğun değil, hakkın yanında olmalıyız.'
    ],
    quranVerse: {
      surah: 'Hûd Suresi, 44. Ayet',
      text: 'وَقِيلَ يَا أَرْضُ ابْلَعِي مَاءَكِ وَيَا سَمَاءُ أَقْلِعِي',
      meaning: '"Ey yeryüzü suyunu yut! Ey gök sen de suyunu tut! dendi. Sular çekildi ve iş bitti."'
    },
    badge: 'Azim ve Kurtuluş Rehberi'
  },
  {
    id: 'hz-yusuf',
    prophetName: 'Hz. Yusuf (a.s.)',
    title: 'Kuyudan Mısır Sarayına Sabır ve Affedicilik',
    theme: 'Kıskançlığa Karşı Sabır, İffet ve Muazzam Affedicilik',
    periodOrLocation: 'Kenan Diyarı & Mısır',
    summary: 'Kardeşleri tarafından kuyuya atılan Hz. Yusuf, sabrı, ahlakı ve rüya tabiri ilmiyle Mısır\'a vezir olmuş ve kendisine kötülük yapan kardeşlerini bağışlamıştır.',
    chapters: [
      {
        title: '1. Görülen Rüya ve Kuyu İmtihanı',
        content: 'Hz. Yusuf rüyasında on bir yıldızın, Güneş ve Ay\'ın kendisine secde ettiğini gördü. Babası Hz. Yakub ona rüyasını kardeşlerine anlatmamasını öğütledi. Ancak kardeşleri onu kıskanıp ıssız bir kuyuya attılar. Yusuf (a.s.) kuyuda Allah\'a güvendi.',
        illustrationTheme: 'yusuf_well',
        keyMoral: 'Kıskançlık kalpleri karartır; kardeşlerimize karşı daima sevgi dolu olmalıyız.'
      },
      {
        title: '2. Mısır Sarayı, Zindan ve Rüyaların Yorumu',
        content: 'Kervancılar onu bulup Mısır\'a götürdü. Sarayda dürüstlüğüyle büyüdü. İftiraya uğrayıp zindana düştüğünde bile insanlara hakkı anlattı. Kralın gördüğü yedi semiz ve yedi zayıf inek rüyasını yorumlayarak Mısır\'ı kıtlıktan kurtaracak planı hazırladı ve hazine bakanı oldu.',
        illustrationTheme: 'yusuf_palace',
        keyMoral: 'İlim, ahlak ve dürüstlük insanı en zor şartlardan en yüksek mertebelere taşır.'
      },
      {
        title: '3. Muhteşem Affedicilik ve Ailenin Kavuşması',
        content: 'Kıtlık zamanı buğday almaya gelen kardeşleri Yusuf\'u tanıyamadı. Yusuf onlara kim olduğunu açıkladığında kardeşleri çok utandı. Hz. Yusuf ise "Bugün size kınama yoktur, Allah sizi bağışlasın" diyerek onları affetti ve tüm ailesini Mısır\'da sevgiyle kucakladı.',
        illustrationTheme: 'yusuf_forgive',
        keyMoral: 'Gerçek güç intikam almakta değil, affedebilmektedir.'
      }
    ],
    lifeLessons: [
      'Kıskançlık gibi kötü duygulardan kalbimizi arındırmalıyız.',
      'Zorluklara karşı sabretmeli, kötülüğe bile iyilikle karşılık vermeliyiz.',
      'Affetmek en asil insanlık meziyetidir.'
    ],
    quranVerse: {
      surah: 'Yûsuf Suresi, 92. Ayet',
      text: 'قَالَ لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ ۖ يَغْفِرُ اللَّهُ لَكُمْ',
      meaning: '"Yusuf dedi ki: Bugün size kınama ve başa kakma yoktur. Allah sizi bağışlasın!"'
    },
    badge: 'Affedicilik ve Sabır Tacı'
  },
  {
    id: 'hz-muhammed',
    prophetName: 'Hz. Muhammed (s.a.v.)',
    title: 'Güzel Ahlakın Tamamlayıcısı ve Mescid-i Nebevi',
    theme: 'Merhamet, Çocuk Sevgisi ve Mescit Sevgisi',
    periodOrLocation: 'Mekke & Medine',
    summary: 'Alemlere rahmet olarak gönderilen Peygamberimiz, Medine\'ye hicret ettiğinde ilk iş olarak Mescid-i Nebevi\'yi inşa etmiş ve mescidi sevgi, kardeşlik ve ilim yuvası yapmıştır.',
    chapters: [
      {
        title: '1. Medine\'ye Varış ve Kuba Mescidi',
        content: 'Peygamberimiz (s.a.v.) Mekke\'den Medine\'ye hicret ederken Kuba köyünde mola verdi ve İslam\'ın ilk mescidi olan Kuba Mescidi\'ni ashabıyla birlikte kendi elleriyle taş taşıyarak inşa etti.',
        illustrationTheme: 'quba_mosque',
        keyMoral: 'Birlik ve beraberlik içinde çalışmak en büyük bereket kaynağıdır.'
      },
      {
        title: '2. Mescid-i Nebevi ve Suffe Mektebi',
        content: 'Medine\'ye ulaştığında devesi Kasva\'nın çöktüğü arsaya Mescid-i Nebevi yapıldı. Mescidin yanına "Suffe" adı verilen bir bölüm eklendi. Burada yoksul ve ilim öğrenmek isteyen gençler kalıyor, Peygamberimiz onlara ders veriyordu.',
        illustrationTheme: 'nabawi_mosque',
        keyMoral: 'Mescitlerimiz aynı zamanda birer okul, bilgi ve kültür merkezidir.'
      },
      {
        title: '3. Çocuklara ve Çevreye Olan Eşsiz Sevgisi',
        content: 'Peygamberimiz namaz kılarken torunları Hz. Hasan ve Hz. Hüseyin sırtına çıktığında secdesini uzatırdı. Sokakta gördüğü çocuklara selam verir, başlarını okşar ve onlarla şakalaşırdı. Ağaç dikmeyi teşvik eder, hayvanlara eziyet edilmesini kesinlikle yasaklardı.',
        illustrationTheme: 'prophet_children',
        keyMoral: 'Peygamberimizi örnek alarak çocuklara, büyüklere ve tüm tabiata şefkat göstermeliyiz.'
      }
    ],
    lifeLessons: [
      'Güleryüzlü, cömert ve yardımsever olmalıyız.',
      'İlim öğrenmeye ve kendimizi geliştirmeye büyük önem vermeliyiz.',
      'Camiye gittiğimizde saygılı ve edepli davranarak o güzel ortamı korumalıyız.'
    ],
    quranVerse: {
      surah: 'Kalem Suresi, 4. Ayet',
      text: 'وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ',
      meaning: '"Şüphesiz sen pek yüce bir ahlak üzerindesin."'
    },
    badge: 'Rahmet ve Ahlak Elçisi'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    category: 'prophets',
    question: 'Peygamberlerin "her zaman doğru ve dürüst olmaları, asla yalan söylememeleri" anlamına gelen sıfatı hangisidir?',
    options: ['Emanet', 'Sıdk', 'Fetanet', 'İsmet'],
    correctIndex: 1,
    explanation: 'Sıdk sıfatı doğruluk ve dürüstlük demektir.',
    hint: 'Özü sözü bir olmak ve doğrudan ayrılmamak.'
  },
  {
    id: 'q2',
    category: 'prophets',
    question: 'Peygamber Efendimiz Hz. Muhammed\'e (s.a.v.) gençliğinde güvenilir olduğu için verilen unvan aşağıdakilerden hangisidir?',
    options: ['Halilullah', 'Kelamullah', 'Muhammedü\'l-Emin', 'Zebur'],
    correctIndex: 2,
    explanation: 'Emin güvenilir demektir; Mekkeliler O\'na Muhammedü\'l-Emin derlerdi.',
    hint: 'Emanet kökünden gelen "Güvenilir" anlamında bir sıfattır.'
  },
  {
    id: 'q3',
    category: 'prophets',
    question: 'Kendisine "İncil" kitabı vahyedilen peygamber hangisidir?',
    options: ['Hz. Musa (a.s.)', 'Hz. İsa (a.s.)', 'Hz. Davud (a.s.)', 'Hz. İbrahim (a.s.)'],
    correctIndex: 1,
    explanation: 'İncil Hz. İsa (a.s.)\'a vahyedilmiştir.',
    hint: 'Hz. Meryem\'in oğludur.'
  },
  {
    id: 'q4',
    category: 'prophets',
    question: 'Kendisine 50 sayfa (suhuf) verilen peygamber kimdir?',
    options: ['Hz. Âdem', 'Hz. Şit', 'Hz. İdris', 'Hz. İbrahim'],
    correctIndex: 1,
    explanation: 'Hz. Şit (a.s.)\'a 50 sayfa suhuf verilmiştir.',
    hint: 'En çok sayfa verilen peygamberdir.'
  },
  {
    id: 'q5',
    category: 'mosques',
    question: 'Caminin kıble duvarında bulunan ve imamın cemaate namaz kıldırırken durduğu girintili bölüme ne ad verilir?',
    options: ['Minber', 'Mihrap', 'Vaaz Kürsüsü', 'Şerefe'],
    correctIndex: 1,
    explanation: 'Mihrap, kıble yönündeki oyuk alandır ve imam orada durur.',
    hint: 'Kıble istikametini gösteren oyuk yapı.'
  },
  {
    id: 'q6',
    category: 'mosques',
    question: 'Cuma ve bayram namazlarında imamın hutbe okumak için çıktığı merdivenli yüksek yer neresidir?',
    options: ['Minber', 'Şadırvan', 'Mahfil', 'Alem'],
    correctIndex: 0,
    explanation: 'Basamaklı hutbe yerine Minber denir.',
    hint: 'Basamakları tırmanılan yüksek ahşap/mermer yer.'
  },
  {
    id: 'q7',
    category: 'mosques',
    question: 'Caminin minaresinde müezzinin ezan okumak için çıktığı balkon şeklindeki etrafı parmaklıklı bölüme ne denir?',
    options: ['Kubbe', 'Şadırvan', 'Şerefe', 'Külliye'],
    correctIndex: 2,
    explanation: 'Minarenin etrafını saran balkona Şerefe denir.',
    hint: 'Minarenin balkonu.'
  },
  {
    id: 'q8',
    category: 'mosques',
    question: 'Cami avlusunda bulunan, namazdan önce insanların temizlenip abdest aldığı fıskiyeli ve kubbeli yapıya ne ad verilir?',
    options: ['Şadırvan', 'Mihrap', 'Minare', 'Vaaz Kürsüsü'],
    correctIndex: 0,
    explanation: 'Şadırvan, avludaki abdest alma yeridir.',
    hint: 'Şırıl şırıl su akan abdestlik.'
  },
  {
    id: 'q9',
    category: 'prophets',
    question: 'Büyük bir fırtınada balığın karnında kalarak "Lâ ilâhe illâ ente sübhâneke innî küntü minez-zâlimîn" duasıyla kurtulan peygamber kimdir?',
    options: ['Hz. Nuh (a.s.)', 'Hz. Yusuf (a.s.)', 'Hz. Yunus (a.s.)', 'Hz. İbrahim (a.s.)'],
    correctIndex: 2,
    explanation: 'Hz. Yunus balığın karnında samimiyetle dua ederek kurtulmuştur.',
    hint: 'Ninova halkına gönderilen ve balık kıssasıyla bilinen peygamber.'
  },
  {
    id: 'q10',
    category: 'mosques',
    question: 'Cami merkezinde kurulan ve medrese, imarethane (aşevi), darüşşifa (hastane), kütüphane gibi yapıları barındıran komplekse ne ad verilir?',
    options: ['Mihrap', 'Külliye', 'Şerefe', 'Mahfil'],
    correctIndex: 1,
    explanation: 'Külliye, toplumun tüm sosyal ihtiyaçlarını karşılayan yapılar topluluğudur.',
    hint: 'Kelime anlamı "bütün, hepsi" anlamına gelen sosyal tesisler.'
  }
];
