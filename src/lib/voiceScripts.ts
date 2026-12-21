export interface VoiceScriptEntry {
  key: string;
  group: string;
  label: string;
  text: string;
}

export const VOICE_GROUPS = [
  'Giriş ve Harita',
  'Durak 1',
  'Durak 2',
  'Durak 3',
  'Durak 4',
  'Durak 5',
  'Durak 6',
  'Durak 7',
  'Durak 8',
  'Kutlama',
] as const;

export const VOICE_SCRIPTS: VoiceScriptEntry[] = [
  // Giriş ve Harita
  {
    key: 'giris_hosgeldin',
    group: 'Giriş ve Harita',
    label: 'Giriş Karşılama',
    text: 'Merhaba minik kaşif! Ben İzci Pati. Dijital Ayak İzi Ormanına hoş geldin! Benimle oynayıp internette nasıl güvenli iz bırakacağını keşfetmeye hazır mısın? Haydi Oyuna Başla düğmesine dokun!',
  },
  {
    key: 'harita_ilk',
    group: 'Giriş ve Harita',
    label: 'Harita (İlk Açılış)',
    text: 'Orman yoluna hoş geldin! Birinci duraktan başlayalım.',
  },
  {
    key: 'harita_devam',
    group: 'Giriş ve Harita',
    label: 'Harita (Devam)',
    text: 'Orman yoluna hoş geldin! Sıradaki durağa dokunup maceraya devam edebilirsin.',
  },
  {
    key: 'harita_rehber',
    group: 'Giriş ve Harita',
    label: 'Harita Dinle Düğmesi',
    text: 'Hangi durağa gidelim? İstediğin durağa dokunabilir ya da Sıradaki Durağa Git düğmesine basabilirsin.',
  },
  {
    key: 'harita_bitti',
    group: 'Giriş ve Harita',
    label: 'Harita (Tümü Bitti)',
    text: 'Bütün durakları bitirdin! İstersen rozetine bakabilir ya da istediğin durağı tekrar oynayabilirsin.',
  },
  {
    key: 'ses_test',
    group: 'Giriş ve Harita',
    label: 'Ses Testi',
    text: 'Merhaba! Ben Rehber Pati. Ses ayarların çok güzel çalışıyor!',
  },

  // Durak 1: Kumsal ve Tablet İzi
  { key: 'd1_baslik', group: 'Durak 1', label: 'Durak Adı', text: '1. durak: Kumsal ve Tablet İzi' },
  {
    key: 'kumsal-izi_soru',
    group: 'Durak 1',
    label: 'Ana Soru',
    text: 'Merhaba minik izci! Kumsaldaki ayak izini deniz dalgası hemen silebilir. Peki ya internete koyduğumuz bir resim? Önce kumsaldaki dalgaya, sonra tablete dokunup görelim!',
  },
  {
    key: 'd1_kum_silindi',
    group: 'Durak 1',
    label: 'Kum Silindi',
    text: 'Fışşş! Gördün mü? Deniz dalgası kumsaldaki ayak izlerini kolayca sildi!',
  },
  {
    key: 'd1_kum_tekrar',
    group: 'Durak 1',
    label: 'Kum Tekrar',
    text: 'İzler kumsalda tekrar göründü. İstersen dalgayı yeniden gönderebilirsin!',
  },
  {
    key: 'd1_tablet_silinmedi',
    group: 'Durak 1',
    label: 'Tablet Silinmedi',
    text: 'Hop! İnternetteki dijital ayak izi silinmedi! Dalga geri döndü. Çünkü internetteki izler çok uzun süre kalır.',
  },
  {
    key: 'd1_devam_soru',
    group: 'Durak 1',
    label: 'Alt Soru',
    text: 'Peki şimdi söyle bakalım. İnternetteki ayak izleri uzun süre kalır mı, yoksa hemen yok olur mu?',
  },
  { key: 'kumsal-izi_opt_stays', group: 'Durak 1', label: 'Seçenek 1', text: 'İnternetteki izler uzun süre kalır.' },
  { key: 'kumsal-izi_fb_stays', group: 'Durak 1', label: 'Seçenek 1 Dönüt', text: 'Doğru bildin! Dijital ayak izleri kum gibi hemen silinmez.' },
  { key: 'kumsal-izi_opt_washes', group: 'Durak 1', label: 'Seçenek 2', text: 'İnternetteki izler hemen yok olur.' },
  { key: 'kumsal-izi_fb_washes', group: 'Durak 1', label: 'Seçenek 2 Dönüt', text: 'Hadi tekrar bakalım. Dalga tablete çarptığında resim silinmedi, değil mi?' },
  {
    key: 'kumsal-izi_basari',
    group: 'Durak 1',
    label: 'Başarı Mesajı',
    text: 'Harikasın! Kumsaldaki izi dalga sildi ama internetteki dijital ayak izleri çok uzun süre kalır. Bu yüzden paylaşmadan önce düşünürüz.',
  },

  // Durak 2: Parkta Fotoğraf
  { key: 'd2_baslik', group: 'Durak 2', label: 'Durak Adı', text: '2. durak: Parkta Fotoğraf' },
  {
    key: 'park-fotografi_soru',
    group: 'Durak 2',
    label: 'Ana Soru',
    text: 'Pati parkta çok neşeli bir fotoğraf çekti! Bu fotoğrafı internete koymadan önce sence ne yapmalı?',
  },
  { key: 'park-fotografi_opt_ask-parent', group: 'Durak 2', label: 'Seçenek 1', text: 'Anneme, babama ya da öğretmenime sorarım.' },
  { key: 'park-fotografi_fb_ask-parent', group: 'Durak 2', label: 'Seçenek 1 Dönüt', text: 'Aferin! Paylaşmadan önce izin almak en güvenli yoldur.' },
  { key: 'park-fotografi_opt_post-immediately', group: 'Durak 2', label: 'Seçenek 2', text: 'Kimseye sormadan hemen herkese gönderirim.' },
  { key: 'park-fotografi_fb_post-immediately', group: 'Durak 2', label: 'Seçenek 2 Dönüt', text: 'Biraz daha düşünelim. Başka insanların görmesi için önce büyüğümüz bilmeli!' },
  {
    key: 'park-fotografi_basari',
    group: 'Durak 2',
    label: 'Başarı Mesajı',
    text: 'Çok akıllıca! Bir fotoğrafı internette paylaşmadan önce mutlaka annemize, babamıza ya da büyüğümüze sorarız.',
  },

  // Durak 3: Sır Sandığı
  { key: 'd3_baslik', group: 'Durak 3', label: 'Durak Adı', text: '3. durak: Sır Sandığı' },
  {
    key: 'sir-sandigi_soru',
    group: 'Durak 3',
    label: 'Ana Soru',
    text: 'Şimdi bir yerleştirme oyunu oynayalım! Her resme dokunup dinle. Paylaşabileceğimiz güvenli şeyleri yeşil çantaya, kimsenin bilmemesi gereken sırları ise kilitli sandığa koy!',
  },
  {
    key: 'd3_canta_bilgi',
    group: 'Durak 3',
    label: 'Yeşil Çanta Açıklama',
    text: 'Yeşil Çanta: En sevdiğimiz renk veya çizdiğimiz resim gibi güvenli şeyleri buraya koyarız.',
  },
  {
    key: 'd3_sandik_bilgi',
    group: 'Durak 3',
    label: 'Kilitli Sandık Açıklama',
    text: 'Kilitli Sandık: Ev adresimiz ve telefon numaramız gibi gizli sırları buraya saklarız.',
  },
  { key: 'sort_home-address', group: 'Durak 3', label: 'Kart: Ev Adresim', text: 'Ev adresim' },
  { key: 'sort_ok_home-address', group: 'Durak 3', label: 'Ev Adresim (Doğru)', text: 'Ev adresimiz gizli bir sırdır, kilitli sandığa gider!' },
  { key: 'sort_retry_home-address', group: 'Durak 3', label: 'Ev Adresim (Tekrar)', text: 'Ev Adresim bir sırdır. Hadi onu kilitli sandığa koyalım!' },
  { key: 'sort_fav-color', group: 'Durak 3', label: 'Kart: En Sevdiğim Renk', text: 'En sevdiğim renk' },
  { key: 'sort_ok_fav-color', group: 'Durak 3', label: 'En Sevdiğim Renk (Doğru)', text: 'En sevdiğin rengi söylemek güvenlidir, yeşil çantaya gider!' },
  { key: 'sort_retry_fav-color', group: 'Durak 3', label: 'En Sevdiğim Renk (Tekrar)', text: 'En Sevdiğim Renk güvenli bir bilgidir. Onu yeşil çantaya koyalım!' },
  { key: 'sort_phone-number', group: 'Durak 3', label: 'Kart: Telefon Numaram', text: 'Telefon numaram' },
  { key: 'sort_ok_phone-number', group: 'Durak 3', label: 'Telefon Numaram (Doğru)', text: 'Telefon numaramız gizli kalmalıdır, kilitli sandığa gider!' },
  { key: 'sort_retry_phone-number', group: 'Durak 3', label: 'Telefon Numaram (Tekrar)', text: 'Telefon Numaram bir sırdır. Hadi onu kilitli sandığa koyalım!' },
  { key: 'sort_sun-drawing', group: 'Durak 3', label: 'Kart: Güneş Resmim', text: 'Çizdiğim güneş resmi' },
  { key: 'sort_ok_sun-drawing', group: 'Durak 3', label: 'Güneş Resmim (Doğru)', text: 'Çizdiğin güneş resmi harika ve güvenlidir, yeşil çantaya gider!' },
  { key: 'sort_retry_sun-drawing', group: 'Durak 3', label: 'Güneş Resmim (Tekrar)', text: 'Güneş Resmim güvenli bir bilgidir. Onu yeşil çantaya koyalım!' },
  {
    key: 'sir-sandigi_basari',
    group: 'Durak 3',
    label: 'Başarı Mesajı',
    text: 'Süpersin! Ev adresimizi ve telefon numaramızı gizli tutarız. En sevdiğimiz rengi ya da çizdiğimiz güneş resmini ise paylaşabiliriz.',
  },

  // Durak 4: Gelen Mesaj
  { key: 'd4_baslik', group: 'Durak 4', label: 'Durak Adı', text: '4. durak: Gelen Mesaj' },
  {
    key: 'yabanci-mesaj_soru',
    group: 'Durak 4',
    label: 'Ana Soru',
    text: 'Pati evinde tablet ile oynarken tanımadığı biri mesaj attı. Adın ne, hangi okula gidiyorsun diye sordu. Pati ne yapmalı?',
  },
  { key: 'yabanci-mesaj_opt_tell-parent', group: 'Durak 4', label: 'Seçenek 1', text: 'Cevap vermem ve hemen büyüğüme söylerim.' },
  { key: 'yabanci-mesaj_fb_tell-parent', group: 'Durak 4', label: 'Seçenek 1 Dönüt', text: 'İşte bu! Güvenli izciler hep büyüklerinden yardım ister.' },
  { key: 'yabanci-mesaj_opt_share-name', group: 'Durak 4', label: 'Seçenek 2', text: 'Adımı ve okulumu ona yazarım.' },
  { key: 'yabanci-mesaj_fb_share-name', group: 'Durak 4', label: 'Seçenek 2 Dönüt', text: 'Aman dikkat! Tanımadığımız kişilere adımızı ve okulumuzu söylemeyiz.' },
  {
    key: 'yabanci-mesaj_basari',
    group: 'Durak 4',
    label: 'Başarı Mesajı',
    text: 'Harika karar! Tanımadığımız biri mesaj attığında cevap vermeyiz, hemen yanımızdaki büyüğümüze haber veririz.',
  },

  // Durak 5: Arkadaşımın Resmi
  { key: 'd5_baslik', group: 'Durak 5', label: 'Durak Adı', text: '5. durak: Arkadaşımın Resmi' },
  {
    key: 'arkadas-fotografi_soru',
    group: 'Durak 5',
    label: 'Ana Soru',
    text: 'Parkta arkadaşın yere düştü ve biraz komik göründü. Onun iznini almadan fotoğrafını çekip internete koymak doğru mu?',
  },
  { key: 'arkadas-fotografi_opt_no-share', group: 'Durak 5', label: 'Seçenek 1', text: 'Hayır, arkadaşım üzülür. İzinsiz paylaşmam.' },
  { key: 'arkadas-fotografi_fb_no-share', group: 'Durak 5', label: 'Seçenek 1 Dönüt', text: 'Aferin! İyi bir arkadaş hem yardım eder hem izin alır.' },
  { key: 'arkadas-fotografi_opt_yes-share', group: 'Durak 5', label: 'Seçenek 2', text: 'Evet, çok komik olduğu için hemen paylaşırım.' },
  { key: 'arkadas-fotografi_fb_yes-share', group: 'Durak 5', label: 'Seçenek 2 Dönüt', text: 'Dur bakalım. Senin komik bir fotoğrafın izinsiz paylaşılsa üzülür müydün?' },
  {
    key: 'arkadas-fotografi_basari',
    group: 'Durak 5',
    label: 'Başarı Mesajı',
    text: 'Çok naziksin! Arkadaşımız üzülebilir. Başkalarının fotoğrafını izin almadan asla paylaşmayız.',
  },

  // Durak 6: Sihirli Şifre
  { key: 'd6_baslik', group: 'Durak 6', label: 'Durak Adı', text: '6. durak: Sihirli Şifre' },
  {
    key: 'guclu-sifre_soru',
    group: 'Durak 6',
    label: 'Ana Soru',
    text: 'Pati tabletini korumak için sihirli bir şifre arıyor. Sence üç anahtardan hangisini tahmin etmek en zordur?',
  },
  { key: 'guclu-sifre_opt_pin-1234', group: 'Durak 6', label: 'Seçenek 1', text: 'Bir, iki, üç, dört.' },
  { key: 'guclu-sifre_fb_pin-1234', group: 'Durak 6', label: 'Seçenek 1 Dönüt', text: 'Bir iki üç dört çok kolay tahmin edilir. Başka bir anahtar deneyelim!' },
  { key: 'guclu-sifre_opt_pin-name', group: 'Durak 6', label: 'Seçenek 2', text: 'Sadece Pati’nin adı.' },
  { key: 'guclu-sifre_fb_pin-name', group: 'Durak 6', label: 'Seçenek 2 Dönüt', text: 'Herkes Pati’nin adını biliyor! Daha gizli bir anahtar bulalım.' },
  { key: 'guclu-sifre_opt_pin-secret', group: 'Durak 6', label: 'Seçenek 3', text: 'Büyüğümün seçtiği gizli ve karışık şifre.' },
  { key: 'guclu-sifre_fb_pin-secret', group: 'Durak 6', label: 'Seçenek 3 Dönüt', text: 'Bravo! Bu şifreyi kimse tahmin edemez!' },
  {
    key: 'guclu-sifre_basari',
    group: 'Durak 6',
    label: 'Başarı Mesajı',
    text: 'Tık diye kasa açıldı! Bir iki üç dört ya da kendi adımız çok kolay bulunur. Büyüğümüzün seçtiği gizli şifre en doğrusudur!',
  },

  // Durak 7: Nazik Sözcükler
  { key: 'd7_baslik', group: 'Durak 7', label: 'Durak Adı', text: '7. durak: Nazik Sözcükler' },
  {
    key: 'nazik-iz_soru',
    group: 'Durak 7',
    label: 'Ana Soru',
    text: 'Tavşan arkadaşın çok renkli bir gökkuşağı çizmiş! Resmin altına nasıl bir yorum bırakırsak güzel bir dijital ayak izi olur?',
  },
  { key: 'nazik-iz_opt_kind-comment', group: 'Durak 7', label: 'Seçenek 1', text: 'Çok güzel çizmişsin, ellerine sağlık!' },
  { key: 'nazik-iz_fb_kind-comment', group: 'Durak 7', label: 'Seçenek 1 Dönüt', text: 'Ne güzel bir sözcük! Bu iz herkesi gülümsetir.' },
  { key: 'nazik-iz_opt_mean-comment', group: 'Durak 7', label: 'Seçenek 2', text: 'Hiç güzel olmamış!' },
  { key: 'nazik-iz_fb_mean-comment', group: 'Durak 7', label: 'Seçenek 2 Dönüt', text: 'Bu sözcük arkadaşımızı üzer. Hadi nazik olanı seçelim!' },
  {
    key: 'nazik-iz_basari',
    group: 'Durak 7',
    label: 'Başarı Mesajı',
    text: 'Harika! Çok güzel çizmişsin demek arkadaşımızı mutlu eder ve internette pırıl pırıl güzel bir iz bırakır.',
  },

  // Durak 8: İz Dedektifi Avı
  { key: 'd8_baslik', group: 'Durak 8', label: 'Durak Adı', text: '8. durak: İz Dedektifi Avı' },
  {
    key: 'iz-dedektifi_soru',
    group: 'Durak 8',
    label: 'Ana Soru',
    text: 'Son durağa geldik minik dedektif! Resimdeki üç gizli dijital ayak izini bulalım. Parlayan noktalara tek tek dokun ve hangi izlerin kaldığını dinle!',
  },
  {
    key: 'clue_clue-photo',
    group: 'Durak 8',
    label: 'İpucu 1 (Fotoğraf)',
    text: 'Birinci izi buldun! Paylaştığımız her fotoğraf internette küçük bir ayak izi bırakır.',
  },
  {
    key: 'clue_clue-video',
    group: 'Durak 8',
    label: 'İpucu 2 (Video)',
    text: 'İkinci izi buldun! İzlediğimiz videolar ve tıkladığımız oyunlar da iz bırakır.',
  },
  {
    key: 'clue_clue-comment',
    group: 'Durak 8',
    label: 'İpucu 3 (Yorum)',
    text: 'Üçüncü izi buldun! Yazdığımız her mesaj ve yorum da hep güzel olmalı.',
  },
  {
    key: 'iz-dedektifi_basari',
    group: 'Durak 8',
    label: 'Başarı Mesajı',
    text: 'Tebrikler minik dedektif! Üç gizli dijital izi de buldun! Artık altın pati rozetini kazandın!',
  },

  // Kutlama
  {
    key: 'kutlama',
    group: 'Kutlama',
    label: 'Tebrik Mesajı',
    text: 'Tebrikler minik izci! Bütün durakları başarıyla tamamladın ve Altın Pati Dedektif Rozetini kazandın! Artık internette nasıl güvenli ve nazik ayak izleri bırakacağını çok iyi biliyorsun.',
  },
  {
    key: 'kurallar_ozet',
    group: 'Kutlama',
    label: 'Tüm Altın Kurallar',
    text: 'İşte öğrendiğimiz dijital ayak izi kuralları: 1. İnternetteki izler kolay kolay silinmez. 2. Paylaşmadan önce büyüğüme sorarım. 3. Adres ve telefon numaramız gizli kalır. 4. Tanımadıklarıma özel bilgi vermem. 5. Arkadaşlarımdan izin almadan fotoğraf paylaşmam. 6. Tahmin edilmesi zor gizli şifre kullanırım. 7. İnternette de kibar ve nazik olurum. 8. Her paylaşım, video ve yorum bir iz bırakır.',
  },
];
