export type QuestionType = 'wave-experiment' | 'choice' | 'sort' | 'password' | 'detective';

export type GraphicId =
  | 'askParent'
  | 'sendAll'
  | 'waveErase'
  | 'staysForever'
  | 'homeAddress'
  | 'favColor'
  | 'phoneNumber'
  | 'sunDrawing'
  | 'tellParent'
  | 'tellName'
  | 'noPermission'
  | 'shareEmbarrassing'
  | 'kindStar'
  | 'meanCloud'
  | 'photoClue'
  | 'videoClue'
  | 'commentClue'
  | 'weakPin'
  | 'namePin'
  | 'secretPin';

export interface ChoiceOption {
  id: string;
  label: string;
  spokenText: string;
  graphic: GraphicId;
  isCorrect: boolean;
  feedbackText: string;
}

export interface SortItem {
  id: string;
  label: string;
  spokenText: string;
  graphic: GraphicId;
  bucket: 'share' | 'secret';
  reason: string;
}

export interface DetectiveClue {
  id: string;
  title: string;
  spokenText: string;
  explanation: string;
  graphic: GraphicId;
  xPercent: number;
  yPercent: number;
}

export interface GameQuestion {
  id: string;
  order: number;
  stationTitle: string;
  shortRule: string;
  type: QuestionType;
  promptText: string;
  spokenPrompt: string;
  imageUrl?: string;
  imageAlt?: string;
  imagePosition?: string;
  successSpoken: string;
  successText: string;
  options?: ChoiceOption[];
  sortItems?: SortItem[];
  clues?: DetectiveClue[];
}

export const HERO_IMAGE = '/src/assets/images/hero_pati_forest_1797867762893.jpg';
export const CELEBRATION_IMAGE = '/src/assets/images/pati_badge_celebration_1797867763400.jpg';

export const GAME_QUESTIONS: GameQuestion[] = [
  {
    id: 'kumsal-izi',
    order: 1,
    stationTitle: 'Kumsal ve Tablet İzi',
    shortRule: 'İnternetteki izler kolay kolay silinmez.',
    type: 'wave-experiment',
    promptText: 'Kumsaldaki ayak izini dalga siler. Peki ya internete koyulan bir resim? Dalgaya dokun ve gör!',
    spokenPrompt:
      'Merhaba minik izci! Kumsaldaki ayak izini deniz dalgası hemen silebilir. Peki ya internete koyduğumuz bir resim? Önce kumsaldaki dalgaya, sonra tablete dokunup görelim!',
    imageUrl: '/src/assets/images/scene_beach_tablet_1797867762035.jpg',
    imageAlt: 'Güneşli kumsalda kum ayak izleri ve deniz dalgaları',
    successText: 'Harikasın! İnternette bıraktığımız dijital izler çok uzun süre kalır.',
    successSpoken:
      'Harikasın! Kumsaldaki izi dalga sildi ama internetteki dijital ayak izleri çok uzun süre kalır. Bu yüzden paylaşmadan önce düşünürüz.',
    options: [
      {
        id: 'stays',
        label: 'İnternette Uzun Süre Kalır',
        spokenText: 'İnternetteki izler uzun süre kalır.',
        graphic: 'staysForever',
        isCorrect: true,
        feedbackText: 'Doğru bildin! Dijital ayak izleri kum gibi hemen silinmez.',
      },
      {
        id: 'washes',
        label: 'Hemen Yok Olur',
        spokenText: 'İnternetteki izler hemen yok olur.',
        graphic: 'waveErase',
        isCorrect: false,
        feedbackText: 'Hadi tekrar bakalım. Dalga tablete çarptığında resim silinmedi, değil mi?',
      },
    ],
  },
  {
    id: 'park-fotografi',
    order: 2,
    stationTitle: 'Parkta Fotoğraf',
    shortRule: 'Paylaşmadan önce büyüğüme sorarım.',
    type: 'choice',
    promptText: 'Pati parkta çok güzel bir fotoğraf çekti. İnternette paylaşmadan önce ne yapmalı?',
    spokenPrompt:
      'Pati parkta çok neşeli bir fotoğraf çekti! Bu fotoğrafı internete koymadan önce sence ne yapmalı?',
    imageUrl: '/src/assets/images/scene_park_photo_1797867763858.jpg',
    imageAlt: 'Parkta fotoğraf makinesi tutan küçük tilki Pati ve bankta oturan büyüğü',
    successText: 'Çok akıllıca! Fotoğraf paylaşmadan önce hep büyüğümüze sorarız.',
    successSpoken:
      'Çok akıllıca! Bir fotoğrafı internette paylaşmadan önce mutlaka annemize, babamıza ya da büyüğümüze sorarız.',
    options: [
      {
        id: 'ask-parent',
        label: 'Büyüğüme Sorarım',
        spokenText: 'Anneme, babama ya da öğretmenime sorarım.',
        graphic: 'askParent',
        isCorrect: true,
        feedbackText: 'Aferin! Paylaşmadan önce izin almak en güvenli yoldur.',
      },
      {
        id: 'post-immediately',
        label: 'Hemen Herkese Gönderirim',
        spokenText: 'Kimseye sormadan hemen herkese gönderirim.',
        graphic: 'sendAll',
        isCorrect: false,
        feedbackText: 'Biraz daha düşünelim. Başka insanların görmesi için önce büyüğümüz bilmeli!',
      },
    ],
  },
  {
    id: 'sir-sandigi',
    order: 3,
    stationTitle: 'Sır Sandığı',
    shortRule: 'Adres ve telefon numaramız gizli kalır.',
    type: 'sort',
    promptText: 'Neleri paylaşabiliriz, hangileri sır kalmalı? Resimleri doğru yere koyalım!',
    spokenPrompt:
      'Şimdi bir yerleştirme oyunu oynayalım! Her resme dokunup dinle. Paylaşabileceğimiz güvenli şeyleri yeşil çantaya, kimsenin bilmemesi gereken sırları ise kilitli sandığa koy!',
    successText: 'Süpersin! Ev adresimizi ve telefon numaramızı her zaman gizli tutarız.',
    successSpoken:
      'Süpersin! Ev adresimizi ve telefon numaramızı gizli tutarız. En sevdiğimiz rengi ya da çizdiğimiz güneş resmini ise paylaşabiliriz.',
    sortItems: [
      {
        id: 'home-address',
        label: 'Ev Adresim',
        spokenText: 'Ev adresim',
        graphic: 'homeAddress',
        bucket: 'secret',
        reason: 'Ev adresimiz gizli bir sırdır, kilitli sandığa gider!',
      },
      {
        id: 'fav-color',
        label: 'En Sevdiğim Renk',
        spokenText: 'En sevdiğim renk',
        graphic: 'favColor',
        bucket: 'share',
        reason: 'En sevdiğin rengi söylemek güvenlidir, yeşil çantaya gider!',
      },
      {
        id: 'phone-number',
        label: 'Telefon Numaram',
        spokenText: 'Telefon numaram',
        graphic: 'phoneNumber',
        bucket: 'secret',
        reason: 'Telefon numaramız gizli kalmalıdır, kilitli sandığa gider!',
      },
      {
        id: 'sun-drawing',
        label: 'Güneş Resmim',
        spokenText: 'Çizdiğim güneş resmi',
        graphic: 'sunDrawing',
        bucket: 'share',
        reason: 'Çizdiğin güneş resmi harika ve güvenlidir, yeşil çantaya gider!',
      },
    ],
  },
  {
    id: 'yabanci-mesaj',
    order: 4,
    stationTitle: 'Gelen Mesaj',
    shortRule: 'Tanımadıklarıma özel bilgi vermem.',
    type: 'choice',
    promptText: 'Oyun oynarken tanımadığın biri adını ve okulunu sordu. Ne yaparsın?',
    spokenPrompt:
      'Pati evinde tablet ile oynarken tanımadığı biri mesaj attı. Adın ne, hangi okula gidiyorsun diye sordu. Pati ne yapmalı?',
    imageUrl: '/src/assets/images/scene_stranger_message_1797867763097.jpg',
    imageAlt: 'Salonda halının üzerinde tablet tutan Pati ve kitap okuyan annesi',
    successText: 'Harika karar! Tanımadığımız kişilere cevap vermeyip büyüğümüze söyleriz.',
    successSpoken:
      'Harika karar! Tanımadığımız biri mesaj attığında cevap vermeyiz, hemen yanımızdaki büyüğümüze haber veririz.',
    options: [
      {
        id: 'tell-parent',
        label: 'Büyüğüme Söylerim',
        spokenText: 'Cevap vermem ve hemen büyüğüme söylerim.',
        graphic: 'tellParent',
        isCorrect: true,
        feedbackText: 'İşte bu! Güvenli izciler hep büyüklerinden yardım ister.',
      },
      {
        id: 'share-name',
        label: 'Adımı ve Okulumu Yazarım',
        spokenText: 'Adımı ve okulumu ona yazarım.',
        graphic: 'tellName',
        isCorrect: false,
        feedbackText: 'Aman dikkat! Tanımadığımız kişilere adımızı ve okulumuzu söylemeyiz.',
      },
    ],
  },
  {
    id: 'arkadas-fotografi',
    order: 5,
    stationTitle: 'Arkadaşımın Resmi',
    shortRule: 'Arkadaşlarımdan izin almadan fotoğraf paylaşmam.',
    type: 'choice',
    promptText: 'Arkadaşın yere düştü ve komik göründü. Fotoğrafını internete koymalı mısın?',
    spokenPrompt:
      'Parkta arkadaşın yere düştü ve biraz komik göründü. Onun iznini almadan fotoğrafını çekip internete koymak doğru mu?',
    imageUrl: '/src/assets/images/scene_friend_kindness_1797867763365.jpg',
    imageAlt: 'Çayırlıkta birlikte gülen Pati ve tavşan arkadaşı',
    successText: 'Çok naziksin! Arkadaşımızı üzecek fotoğrafları asla paylaşmayız.',
    successSpoken:
      'Çok naziksin! Arkadaşımız üzülebilir. Başkalarının fotoğrafını izin almadan asla paylaşmayız.',
    options: [
      {
        id: 'no-share',
        label: 'Hayır, Paylaşmam',
        spokenText: 'Hayır, arkadaşım üzülür. İzinsiz paylaşmam.',
        graphic: 'noPermission',
        isCorrect: true,
        feedbackText: 'Aferin! İyi bir arkadaş hem yardım eder hem izin alır.',
      },
      {
        id: 'yes-share',
        label: 'Evet, Hemen Paylaşırım',
        spokenText: 'Evet, çok komik olduğu için hemen paylaşırım.',
        graphic: 'shareEmbarrassing',
        isCorrect: false,
        feedbackText: 'Dur bakalım. Senin komik bir fotoğrafın izinsiz paylaşılsa üzülür müydün?',
      },
    ],
  },
  {
    id: 'guclu-sifre',
    order: 6,
    stationTitle: 'Sihirli Şifre',
    shortRule: 'Tahmin edilmesi zor gizli şifre kullanırım.',
    type: 'password',
    promptText: 'Pati’nin tablet kasası için en güçlü şifreyi seçelim! Hangisi daha güvenli?',
    spokenPrompt:
      'Pati tabletini korumak için sihirli bir şifre arıyor. Sence üç anahtardan hangisini tahmin etmek en zordur?',
    successText: 'Tık! Kasa açıldı! Büyüğümüzün seçtiği gizli şifre hep daha güvenlidir.',
    successSpoken:
      'Tık diye kasa açıldı! Bir iki üç dört ya da kendi adımız çok kolay bulunur. Büyüğümüzün seçtiği gizli şifre en doğrusudur!',
    options: [
      {
        id: 'pin-1234',
        label: '1 - 2 - 3 - 4',
        spokenText: 'Bir, iki, üç, dört.',
        graphic: 'weakPin',
        isCorrect: false,
        feedbackText: 'Bir iki üç dört çok kolay tahmin edilir. Başka bir anahtar deneyelim!',
      },
      {
        id: 'pin-name',
        label: 'Pati’nin Adı',
        spokenText: 'Sadece Pati’nin adı.',
        graphic: 'namePin',
        isCorrect: false,
        feedbackText: 'Herkes Pati’nin adını biliyor! Daha gizli bir anahtar bulalım.',
      },
      {
        id: 'pin-secret',
        label: 'Büyüğümün Gizli Şifresi',
        spokenText: 'Büyüğümün seçtiği gizli ve karışık şifre.',
        graphic: 'secretPin',
        isCorrect: true,
        feedbackText: 'Bravo! Bu şifreyi kimse tahmin edemez!',
      },
    ],
  },
  {
    id: 'nazik-iz',
    order: 7,
    stationTitle: 'Nazik Sözcükler',
    shortRule: 'İnternette de kibar ve nazik olurum.',
    type: 'choice',
    promptText: 'Tavşan arkadaşın bir gökkuşağı çizmiş. Hangisi güzel bir dijital iz bırakır?',
    spokenPrompt:
      'Tavşan arkadaşın çok renkli bir gökkuşağı çizmiş! Resmin altına nasıl bir yorum bırakırsak güzel bir dijital ayak izi olur?',
    imageUrl: '/src/assets/images/scene_friend_kindness_1797867763365.jpg',
    imageAlt: 'Gökkuşağı ve güneş resimleri gösteren Pati ve tavşan arkadaşı',
    successText: 'Harika! Kibar sözcüklerimiz internette parlayan güzel izler bırakır.',
    successSpoken:
      'Harika! Çok güzel çizmişsin demek arkadaşımızı mutlu eder ve internette pırıl pırıl güzel bir iz bırakır.',
    options: [
      {
        id: 'kind-comment',
        label: 'Çok Güzel Çizmişsin!',
        spokenText: 'Çok güzel çizmişsin, ellerine sağlık!',
        graphic: 'kindStar',
        isCorrect: true,
        feedbackText: 'Ne güzel bir sözcük! Bu iz herkesi gülümsetir.',
      },
      {
        id: 'mean-comment',
        label: 'Hiç Güzel Değil!',
        spokenText: 'Hiç güzel olmamış!',
        graphic: 'meanCloud',
        isCorrect: false,
        feedbackText: 'Bu sözcük arkadaşımızı üzer. Hadi nazik olanı seçelim!',
      },
    ],
  },
  {
    id: 'iz-dedektifi',
    order: 8,
    stationTitle: 'İz Dedektifi Avı',
    shortRule: 'Her paylaşım, video ve yorum bir iz bırakır.',
    type: 'detective',
    promptText: 'Bahçedeki 3 gizli dijital ayak izini bul! Büyüteçle parlayan yerlere dokun.',
    spokenPrompt:
      'Son durağa geldik minik dedektif! Resimdeki üç gizli dijital ayak izini bulalım. Parlayan noktalara tek tek dokun ve hangi izlerin kaldığını dinle!',
    successText: 'Tebrikler! Artık gerçek bir Dijital Ayak İzi Dedektifisin!',
    successSpoken:
      'Tebrikler minik dedektif! Üç gizli dijital izi de buldun! Artık altın pati rozetini kazandın!',
    clues: [
      {
        id: 'clue-photo',
        title: 'Paylaşılan Fotoğraf',
        spokenText: 'Birinci izi buldun! Paylaştığımız her fotoğraf internette küçük bir ayak izi bırakır.',
        explanation: 'İnternete yüklenen fotoğraflar saklanabilir ve bir iz bırakır.',
        graphic: 'photoClue',
        xPercent: 24,
        yPercent: 42,
      },
      {
        id: 'clue-video',
        title: 'İzlenen Video',
        spokenText: 'İkinci izi buldun! İzlediğimiz videolar ve tıkladığımız oyunlar da iz bırakır.',
        explanation: 'Tablet ve telefon, neleri sevdiğimizi ve izlediğimizi hatırlar.',
        graphic: 'videoClue',
        xPercent: 54,
        yPercent: 28,
      },
      {
        id: 'clue-comment',
        title: 'Yazılan Yorum',
        spokenText: 'Üçüncü izi buldun! Yazdığımız her mesaj ve yorum da hep güzel olmalı.',
        explanation: 'Nazik sözler internette harika ve mutlu izler bırakır.',
        graphic: 'commentClue',
        xPercent: 78,
        yPercent: 60,
      },
    ],
  },
];
