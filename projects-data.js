/* ═══════════════════════════════════════════════════════════
   BURAK TUFAN — Proje Verileri (Tek Veri Kaynağı)

   YENİ PROJE EKLEME:
   Aşağıdaki PROJECTS dizisine yeni bir obje eklemen yeterli.
   - featured: true  → Hem Ana Sayfada ("Öne Çıkan Projeler")
                       hem de Projeler sayfasında görünür.
   - featured: false → Yalnızca Projeler sayfasında (projects.html)
                       görünür; ana sayfa ferah kalır.
═══════════════════════════════════════════════════════════ */

const PROJECTS = [
  {
    id: 'tower-ascent',
    featured: true,
    engine: 'Unity',
    cardEngine: 'Unity · Android',
    cardGenre: '2D Dikey Platformer',
    platform: 'Android · Dikey Mobil',
    title: 'Tower Ascent',
    cardDesc:
      '35 el yapımı dikey kule, çok evreli boss karşılaşmaları, kalıcı yetenek ilerlemesi ve yükselen lavlı Sonsuz Kule moduyla mobil odaklı 2D platformer.',
    cardTags: ['Mobil', 'Pastel 2D', 'Boss Savaşları', 'Rahatlatıcı'],
    cardImage: 'images/TowerAscent/showcase/cover.png',
    cardImageAlt: 'Tower Ascent — Ana Menü, Kule Tırmanışı ve Fırtına Gözcüsü Boss',
    tagline:
      '35 el yapımı dikey kule, çok evreli boss savaşları, kalıcı yetenek ilerlemesi ve yükselen lavlı Sonsuz Kule moduyla mobil 2D platformer.',
    image: 'images/TowerAscent/showcase/cover.png',
    imageAlt: 'Tower Ascent — Ana Menü, Kule Tırmanışı ve Fırtına Gözcüsü',
    about:
      'Tower Ascent, dikey mobil ekran ve dokunmatik kontroller için sıfırdan tasarlanmış tek oyunculu bir 2D platformer projesidir. Pastel ve okunaklı görsel yönüyle 35 el yapımı kulelik kampanya boyunca hareketli, kaybolan ve zıplatıcı platformlar, anahtarlı kapılar ve yapışkan duvarlar üzerinden giderek derinleşen bir ustalık eğrisi sunar. Normal kulelerde düşmek can yerine yükseklik kaybettirirken, zirve karşılaşmalarında saldırı telegraflarını okuyarak yalnızca savunmasız anlarda bosslara hasar verilir.',
    arch: [
      {
        label: '35 El Yapımı Kule & Risk–Ödül Kurgusu',
        desc:
          'Dar dikey formatta kurgulanan 35 kulelik kampanya boyunca mekanikler oyuncuya kademeli olarak tanıtılır. Güvenli ana rotalar ile daha yüksek ustalık isteyen ancak zaman ve mesafe avantajı sağlayan isteğe bağlı kestirme yollar dengeli biçimde bir arada sunulur.'
      },
      {
        label: 'Çok Evreli Boss Karşılaşmaları',
        desc:
          'Çakıl Koruyucusu, Rüzgâr Mührü Koruyucusu, iki evreli ara boss Fırtına Gözcüsü ve final bossu Son Muhafız; okunabilir saldırı telegrafları ve yalnızca savunmasız evrede üstten basma (stomp) mekaniği üzerine tasarlanmıştır.'
      },
      {
        label: 'Kalıcı Yetenek İlerlemesi & Sonsuz Kule',
        desc:
          'Kampanya boyunca açılan Çift Zıplama ve Duvar Tutunma/Zıplama yetenekleri önceki kulelerde de kullanılabilerek tekrar oynanabilirlik sağlar. Final boss zaferi sonrasında açılan Sonsuz Kule modu ise yükselen lav baskısı altında rekor odaklı bir deneyim sunar.'
      },
      {
        label: 'Oyuncu Deneyimi & Erişilebilirlik',
        desc:
          'Dikey mobil kullanıma uygun dokunmatik kontroller, oyuncuyu bunaltmayan bağlamsal öğretici kartlar, Yardım menüsü ve kalıcı Türkçe/İngilizce dil desteğiyle akıcı bir kullanıcı deneyimi hedeflenmiştir.'
      }
    ],
    galleryMode: 'mixed',
    gallery: [
      {
        thumb: 'images/TowerAscent/4.2.png',
        full: 'images/TowerAscent/4.2.png',
        caption: 'Fırtına Gözcüsü — Boss Konsept, Evreler & Saldırı Efekt Sayfası',
        layout: 'is-sheet span-7'
      },
      {
        thumb: 'images/TowerAscent/4.1.png',
        full: 'images/TowerAscent/4.1.png',
        caption: 'Çakıl Koruyucusu — Telegraf & Stomp Hedefi',
        layout: 'is-sheet is-sheet-square span-5'
      },
      {
        thumb: 'images/TowerAscent/showcase/menu.png',
        full: 'images/TowerAscent/01-ana-menu.png',
        caption: 'Ana Menü — Pastel Minimalist Arayüz',
        layout: 'is-portrait'
      },
      {
        thumb: 'images/TowerAscent/showcase/level-select.png',
        full: 'images/TowerAscent/02-bolum-sec.png',
        caption: 'Bölüm Seçimi — Dinamik İlerleme Haritası',
        layout: 'is-portrait'
      },
      {
        thumb: 'images/TowerAscent/showcase/tower-climb.png',
        full: 'images/TowerAscent/09-kule-22-ziplatan-platform.png',
        caption: 'Kule 22 — Hareketli & Zıplatıcı Platformlar',
        layout: 'is-portrait'
      },
      {
        thumb: 'images/TowerAscent/showcase/fading-platforms.png',
        full: 'images/TowerAscent/11-kule-34-kaybolan-platformlar.png',
        caption: 'Kule 34 — Kaybolan Platformlar',
        layout: 'is-portrait'
      },
      {
        thumb: 'images/TowerAscent/showcase/boss-storm.png',
        full: 'images/TowerAscent/06-boss-firtina-gozcusu.png',
        caption: 'Fırtına Gözcüsü — Boss Arenası',
        layout: 'is-portrait'
      },
      {
        thumb: 'images/TowerAscent/showcase/boss-final.png',
        full: 'images/TowerAscent/07-final-boss-son-muhafiz.png',
        caption: 'Son Muhafız — Final Boss Fırtına Evresi',
        layout: 'is-portrait'
      }
    ],
    software: ['Unity', 'C#'],
    features: [
      '35 el yapımı dikey kampanya kulesi',
      '4 farklı boss karşılaşması ve çok evreli savaşlar',
      'Kalıcı Çift Zıplama ve Duvar Zıplaması yetenek ilerlemesi',
      'Yükselen lav mekaniğine sahip Sonsuz Kule modu',
      'Bağlamsal öğretici kartlar ve Yardım sistemi',
      'Türkçe ve İngilizce dil desteği'
    ],
    roles: ['Game Design', 'Level Design', 'Sistem Tasarımı', 'UI / UX'],
    status: 'Geliştirme Aşamasında'
  },

  {
    id: 'ashen-desert',
    featured: true,
    engine: 'Unity',
    cardEngine: 'Unity · PC',
    cardGenre: '2D Aksiyon / Micro-Vania',
    platform: 'PC · Klavye & Gamepad',
    title: 'Ashen Desert',
    cardDesc:
      'Hollow Knight ve Blasphemous esinli; yüksek riskli parry savaşları, birbirine bağlı bölgeler ve atmosferik 2D ışıklandırmayla kurgulanmış pixel art aksiyon platformer.',
    cardTags: ['Micro-Vania', 'Pixel Art', 'Savaş Sistemi', 'Keşif'],
    cardImage: 'images/AshenDesert/03_kul_colu_kirik_ay.png',
    cardImageAlt: 'Ashen Desert — Kırık Ay altında Kül Çölü ve şövalye',
    tagline:
      'Hollow Knight ve Blasphemous esinli; keskin kontroller, yüksek riskli parry savaşları ve birbirine bağlı bölgelerle kurgulanan 2D pixel art micro-vania.',
    image: 'images/AshenDesert/03_kul_colu_kirik_ay.png',
    imageAlt: 'Ashen Desert — Kırık Ay altında Kül Çölü',
    about:
      "Ashen Desert; yüksek risk–yüksek çeviklik, hissedilebilir yetenek gelişimi ve taktiksel tılsım (charm) adaptasyonu ilkeleri üzerine kurulu bir 2D aksiyon platformer / micro-vania oyunudur. Oyuncu; karanlık Açılış Mağarası'ndan çıkıp kırık ayın altındaki Kül Çölü'ne ve Mühürlü Şehir'e uzanan birbirine bağlı bölgelerde ilerlerken, yalnızca reflekslerini ve doğru zamanlamasını kullanarak zorlu düşmanların üstesinden gelir.",
    arch: [
      {
        label: 'Çekirdek Hareket & Yüksek Riskli Savaş',
        desc:
          'Anında tepki veren keskin platform kontrolleri, Coyote Time ve Jump Buffer toleranslarıyla desteklenir. Yere kilitlenen yüksek riskli Parry mekaniği, doğru zamanlamada düşmanı sersemleterek taktiksel ve ödüllendirici bir savaş ritmi oluşturur.'
      },
      {
        label: 'Micro-Vania Dünya Yapısı & Kestirmeler',
        desc:
          'Açılış Mağarası, Kül Çölü ve Mühürlü Şehir; kırılabilir gizli duvarlar, keşifle bulunan can parçaları, ritmik giyotin geçitleri ve boss sonrası açılan iki yönlü kestirme yollarla bütünleşik bir dünya oluşturur.'
      },
      {
        label: 'Düşman Tasarımı & Ara Boss: Baş Cellat',
        desc:
          'Parry mekaniğini doğal biçimde öğreten Kül Cellatı ve iki fazlı ara boss Baş Cellat, net görsel ve işitsel telegraflarla oyuncunun saldırı desenlerini okuyup tepki vermesini teşvik eder; boss zaferi Dash yeteneğini açar.'
      },
      {
        label: 'Atmosfer & Görsel Yön',
        desc:
          'El yapımı pixel art sahneler; hacimsel mağara ışık hüzmeleri, yönlü 2D gölgelendirme ve bölgelere özel gün batımı/mağara ışık profilleriyle derinlikli bir atmosfer kazanır.'
      }
    ],
    galleryMode: 'landscape',
    gallery: [
      {
        thumb: 'images/AshenDesert/02_magara_isik_huzmeleri.png',
        full: 'images/AshenDesert/02_magara_isik_huzmeleri.png',
        caption: 'Açılış Mağarası — Hacimsel Işık Hüzmeleri & Gölgeler',
        layout: 'is-landscape'
      },
      {
        thumb: 'images/AshenDesert/03_kul_colu_kirik_ay.png',
        full: 'images/AshenDesert/03_kul_colu_kirik_ay.png',
        caption: 'Kül Çölü — Kırık Ay, Harabeler ve Gün Batımı Paleti',
        layout: 'is-landscape'
      },
      {
        thumb: 'images/AshenDesert/06_muhurlu_sehir_cellat.png',
        full: 'images/AshenDesert/06_muhurlu_sehir_cellat.png',
        caption: 'Mühürlü Şehir — Kül Cellatı ile Parry Karşılaşması',
        layout: 'is-landscape'
      },
      {
        thumb: 'images/AshenDesert/07_muhurlu_sehir_giyotinler.png',
        full: 'images/AshenDesert/07_muhurlu_sehir_giyotinler.png',
        caption: 'Giyotin Geçidi — Ritmik Tuzak Tasarımı',
        layout: 'is-landscape'
      },
      {
        thumb: 'images/AshenDesert/08_bas_cellat_telegraf.png',
        full: 'images/AshenDesert/08_bas_cellat_telegraf.png',
        caption: 'Ara Boss: Baş Cellat — İki Fazlı Boss Arenası & Saldırı Telegrafı',
        layout: 'is-landscape span-full'
      }
    ],
    software: ['Unity', 'C#', 'Aseprite'],
    features: [
      'Keskin 2D platform kontrolleri (Coyote Time & Jump Buffer)',
      'Yüksek riskli Parry, Dash ve yönlü kılıç saldırıları',
      'Keşif odaklı can parçaları ve kaynakla iyileşme sistemi',
      'Birbirine bağlı bölgeler, gizli duvarlar ve kestirmeler',
      'Ritmik giyotin tuzakları ve 2 fazlı Baş Cellat boss savaşı',
      'Atmosferik 2D ışıklandırma ve el yapımı pixel art'
    ],
    roles: ['Game Design', 'Level Design', 'Savaş Tasarımı', 'Prototipleme'],
    status: 'Oynanabilir Demo'
  }
];

const projectData = Object.fromEntries(PROJECTS.map(p => [p.id, p]));
