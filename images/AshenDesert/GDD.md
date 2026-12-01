**ProjectAshenDesert - Game Design Document (v0.1)**

**1. Vizyon ve Kimlik**

- **Tür:** 2D Aksiyon Platformer / Micro-Vania

- **Görsel Stil:** Pixel Art

- **Tasarım Direkleri:**

  1.  **Yüksek Risk, Yüksek Çeviklik:** Düşmanlar affetmez, ancak karakterin kontrolleri kusursuzdur. Ölüm her zaman oyuncunun hatasıdır.

  2.  **Hissedilebilir Gelişim:** Sıkıcı "statü" (can/hasar) artışları yerine, oynanışı kökten değiştiren özellikler ve yetenekler kazanılır.

  3.  **Taktiksel Adaptasyon:** Düşmanlar "grind" (seviye kasma) ile değil, doğru tılsım (charm) dizilimi ve oyuncunun refleksleriyle alt edilir.

**2. Karakter ve Kontroller (3C's)**

- **Hareket Fiziği:** İvmelenme (acceleration) ve kayma (friction) yoktur. Yön tuşuna basıldığı an maksimum hıza ulaşılır, bırakıldığı an anında durulur.

- **Zıplama Fiziği:** Basılı tutma süresine göre değişen zıplama yüksekliği (Variable jump). Zıplama toleransları (Coyote Time ve Jump Buffer) zorunludur.

- **Dash (Atılma):** Dash süresi boyunca karakter yerçekiminden etkilenmez, havada düz bir çizgi çizer.

- **Parry (Savuşturma):** Blasphemous tarzıdır. Parry yapıldığı an karakter yere kilitlenir (rootlanır), hareket edemez. Başarılı olursa düşmanı sersemletir (stun), ıskalanırsa karakter darbeyi çaresizce alır.

**3. Savaş Sistemi**

- **Faz 1 (Akıcı Savaş):** Temel silahla karakter hareket halindeyken, hızını kesmeden saldırabilir. Vuruş hissiyatı mini geri tepme ve hit-stop (anlık donma) ile verilir.

- **Faz 2 (Ağır Duruşlar):** İleride eklenecek ağır silahlarla karakter saldırdığında yere kilitlenecek ve daha taktiksel bir savaş döngüsü yaratacaktır.

**4. Modüler Yetenek (Charm) Sistemi**

- **Kapasite:** Başlangıçta sadece 1 slot bulunur. (1 Tılsım = 1 Slot).

- **Gelişim (Progression):** Slot kapasitesi maksimum 4'tür. Kapasite artışları XP ile değil; gizli alanları keşfetmek, zorlu parkurları geçmek veya yan boss'ları alt etmek gibi başarılarla açılır.

**5. İlk Düşman (Öğretici Mob)**

- **Davranış:** Oyuncuya ağır bir darbe indirmeden önce silahını yavaşça havaya kaldırarak çok net bir görsel/işitsel telegraf verir. Oyuncuyu Dash veya Parry mekaniklerini kullanmaya zorlar.

**6. Kararlar (2026-11-25)**

- **Referans oyunlar:** Hollow Knight ve Blasphemous.

- **Ana karakter görünüşü:** Kapalı miğferli, koyu çelik zırhlı şövalye; kırmızı pelerin, tek elli kılıç. Referans: `Docs/Reference/Karakter_Referans.png` (64x64 tuval, karakter yaklaşık 34x38 px, sağa bakıyor). Adı ve kimliği henüz belli değil.

- **Karakter paleti (referanstan):**
  - Kontur: `#11101d`
  - Çelik koyu: `#2b2c35`, `#323742`, `#3e424d`
  - Çelik orta: `#49515d`, `#666e7f`
  - Çelik açık: `#747d8d`, `#8c929d`
  - Parlama / kılıç ağzı: `#cdd0db`
  - Pelerin: `#4f1028` (gölge), `#852a33` (ana), `#a8434a` (kıvrım ışığı)

- **Can, iyileşme, ölüm cezası:** Hollow Knight modeli örnek alınır. Ayrıntılar (birim adları, sayılar, para birimi) netleşince bu bölüme yazılacak.

- **Yetenek kilitleri:**
  - Parry, prolog boss'u yenildikten sonra açılır.
  - Dash oyunun ilerleyen bir bölümünde açılır (yeri henüz belli değil).
  - Başlangıçta oyuncunun elinde koşma, zıplama ve saldırı vardır.

- **Karakter boyu:** Referans boyunda, yaklaşık 38 px (2.4 karo).

- **İlk düşman (öğretici mob) yeri:** Prolog boss'undan sonra, parry açıldıktan hemen sonra çıkar ve parry'yi öğretir. Prologda daha basit düşmanlar kullanılır.

- **Bölge listesi:** Henüz belli değil; birlikte tartışılarak karar verilecek.

- **Görsel üretimi:** Görseller Aseprite (1.3.4) Lua betikleriyle komut satırından üretilir. Kaynak `.aseprite` dosyaları `Assets/_Project/Art/` altında tutulur ve 2D Aseprite Importer ile doğrudan Unity'ye alınır (animasyonlar Aseprite etiketlerinden).

**7. Hareket Ölçüleri (2026-11-25)**

TestRoom'da `PlayerTuning` varsayılanlarıyla ölçüldü (1 birim = 1 karo = 16 px). Değerler değişirse bu tablo yeniden ölçülmeli.

| Ölçü | Değer |
|---|---|
| Koşma hızı | 8 karo/sn, anında başlar ve durur |
| Tam zıplama yüksekliği | ~4.6 karo (74 px) |
| Kısa zıplama (tuşa dokunup bırakma) | ~1.85 karo (30 px) |
| Koşarak tam zıplama menzili (düz zemin) | ~6.2 karo, havada ~0.77 sn (düşüşte yerçekimi x1.4) |
| Dash mesafesi | ~3.5 karo (56 px), yükseklik değişmez |
| En yüksek düşüş hızı | 20 karo/sn |
| Coyote time / jump buffer | 0.1 sn / 0.1 sn |
| Oyuncu çarpışma kutusu | 14x36 px (0.875 x 2.25 karo) |

**Level tasarımı için kurallar (bu ölçülerden):**

- Zıplanarak çıkılacak basamak en fazla 4 karo yüksekliğinde olmalı.
- Koşarak atlanacak boşluk en fazla 5 karo olmalı (6 karo sınırda, hata payı yok).
- Dash'li geçişler (dash açıldıktan sonra): zıplama + tepede dash ile yaklaşık 9 karo.
- Oyuncunun geçeceği koridorlar en az 3 karo yüksekliğinde olmalı.
- Dash havada bir kez kullanılabilir, yere değince yenilenir; bekleme süresi 0.4 sn.

**8. Savaş Kararları — Faz 1 (2026-11-25)**

- **Saldırı yönleri:** Yan ve yukarı. Yukarı yön tuşu basılıyken saldırı yukarı vurur. Aşağı saldırı ve pogo (vuruşla yukarı sekme) yok.
- **Geri tepme:** İsabet eden yan saldırıda düşman vuruş yönünde itilir, oyuncu da ters yöne kısa bir an geri kayar. Yukarı saldırıda oyuncu kaymaz.
- **Hareket:** Saldırı hareketi kesmez; koşarken ve havadayken vurulabilir. Dash sırasında saldırı yapılamaz.
- **Hit-stop:** Yalnızca isabet olduğunda oyun çok kısa bir an durur.
- **Ayarlar:** Hasar, aktif vuruş süresi, bekleme süresi, vuruş kutuları, hit-stop ve geri tepme `PlayerTuning`'de.

**9. Can, İyileşme ve Ölüm — Hollow Knight modeli (2026-11-25)**

- **Can:** Başlangıçta 5 can birimi (HK'deki maske). Her isabet 1 birim götürür.
- **En yüksek can artışı:** HK gibi keşifte bulunan parçalarla artabilir (parça toplama sistemi keşif/toplanabilirlerle birlikte yapılacak).
- **İyileşme kaynağı:** Düşmana yapılan her isabet kaynağı doldurur (11 birim, en fazla 99). İyileşme 33 birim harcar ve 1 can verir.
- **İyileşme:** İyileşme tuşu basılı tutulur; oyuncu yerde ve hareketsiz kalır, ~0.9 sn sonra 1 can dolar. Tuş bırakılırsa, oyuncu havaya çıkarsa veya hasar alırsa iyileşme iptal olur ve kaynak harcanmaz.
- **Hasar alma:** Oyuncu kaynağın tersine itilir, kısa süre kontrol kaybeder, oyun kısa bir an durur. Ardından ~1.3 sn dokunulmazdır (karakter yanıp söner).
- **Tehlikeler (diken vb.):** 1 can götürür ve oyuncuyu iki ayağıyla sağlam zemine bastığı son konuma ışınlar (kenarda yarı boşlukta durulan anlar ve düşman üstü sayılmaz).
- **Ölüm:** Şimdilik oyuncu kısa bir beklemeden sonra odanın başlangıç noktasında tam canla, boş kaynakla doğar. HK'deki ölüm cezası (para düşürme, ölüm yerinde kalan gölge) para birimi ve kayıt noktalarıyla birlikte eklenecek.
- **İsimler:** Can birimi, kaynak, para birimi ve gölge için oyun içi isimler henüz belli değil (lore'a uygun isimler birlikte seçilecek).

**10. İlk Düşman: Kül Cellatı (2026-11-25)**

- **Kimlik:** Ölemediği için çürüyen, kambur, çuval kukuletalı bir cellat. Paslı, hilal ağızlı dev bir balta taşır. Prolog boss'undan sonra çıkar ve parry'yi öğretir.
- **Görünüş ve palet:** Kül grisi çıplak gövde (`#5d5a61` / `#837e84` / `#aaa3a3`), çuval kukuleta (`#4a3826` / `#6e5538` / `#8f7250`), deri önlük, pas kahvesi balta (`#4a2a1f` / `#7a3e28` / `#a85a32`), keskin ağız `#cdd0db`. Gözler köz renginde (`#e07a3a`), uyarı sırasında parlar (`#ffcf7a`), sersemleyince söner. Kontur oyuncuyla aynı (`#11101d`).
- **Boyut:** Yaklaşık 46 px (oyuncudan biraz uzun). Tuval 96x80, pivot ayakların altı.
- **Animasyonlar:** Idle (döngü), Walk (döngü), Windup (uyarı: balta başın üstüne ~1.3 sn'de yavaşça kalkar, en tepede gözler parlar), Strike (hızlı iniş, ağız yere gömülür), Recover, Stunned (döngü; parry sonrası balta yerde, baş sallanır), Hurt, Death (dizlerin üstüne çöker, öne katlanır, kül yığınına dönüşür; balta yerde kalır).
- **Kaynak:** `ArtSource/Lua/ash_executioner.lua` betiği `Assets/_Project/Art/Enemies/AshExecutioner.aseprite` dosyasını üretir. Önizleme: `ArtSource/Previews/AshExecutioner_preview.png`.

**11. Parry ve Kül Cellatı Davranışı (2026-11-25)**

- **Parry:** Yalnızca yerdeyken. Basıldığı an oyuncu yere kilitlenir; ilk 0.2 sn yansıtma penceresi, ardından 0.3 sn savunmasız toparlanma. Pencere içinde, oyuncunun yüzü saldırana dönükken gelen parry'lenebilir darbe hasar vermez, saldırgan sersemler ve oyun 0.12 sn durur. Erken/geç basılırsa veya arkası dönükse darbe tam hasarla isabet eder. Tuşlar: klavyede L, gamepad'de LT. Parry prolog boss'undan sonra açılır (TestRoom'da test için açık).
- **Parry'lenebilen saldırılar:** Sadece ağır, uyarılı saldırılar. Temas hasarı parry'lenemez.
- **Kül Cellatı davranışı:** 9 birim içinde oyuncuyu fark eder ve yürüyerek yaklaşır. 3 birime girince ~1.3 sn'lik uyarıyı başlatır, sonra ağır darbe (2 can). Darbeden sonra toparlanır ve 0.8 sn bekler. Vuruşlar onu itmez ve uyarısını kesmez. Parry'lenince 2 sn sersemler (bu sırada temas hasarı vermez). 35 can (oyuncu vuruşuyla 7 isabet). Değince 1 can götürür.
- **Ayarlar:** `Assets/_Project/Data/AshExecutionerTuning.asset` ve `PlayerTuning` (Parry bölümü).

**12. Demo (2026-11-25)**

- **Akış:** Başlık ekranı → 4 oda → demo sonu ekranı. Oyuncu parry açık başlar (demo prolog sonrasında geçer), dash Oda 3'teki sunaktan alınır.
- **Odalar:** (1) hareket ve 5 karoluk dikenli çukur, (2) eğitim kuklası ve ilk Kül Cellatı, (3) dash sunağı ve 8 karoluk çukur, (4) iki cellatlı arena ve demo sonu sunağı. Odaları alçak (2 karo) duvarlar ayırır; cellatlar bu duvarları geçemez.
- **Dash çukuru genişliği:** 8 karo. Dash'siz koşarak zıplama ~6.2 karo gider (geçilemez); zıplama + tepede dash ~9.4 karo (geçilir). 9 karo denendi, piksel hassasiyeti istediği için daraltıldı.
- **Kontroller:** Klavye A/D veya oklar, Space, J (W+J yukarı), K dash, L parry, U iyileş, Esc duraklat, R yeniden başla. Gamepad: sol çubuk, A, X, RT, LT, B, Start, Select.

**13. Oyun Hissi (2026-11-25)**

GDD'nin hareket kuralları korunur (anında hız, ivme ve kayma yok); his görsel geri bildirim ve zıplama eğrisiyle güçlendirilir.

- **Zıplama eğrisi:** Düşerken yerçekimi 1.4 kat. Yükseliş aynı (~4.6 karo), iniş daha çabuk; havada süzülme hissi azalır.
- **Toz:** Zıplama, iniş, yerde yön değiştirme ve dash başlangıcında kül tozu.
- **Dash izi:** Dash boyunca arkada solan mavimsi kopyalar.
- **İsabet:** Vurulan noktada kıvılcım ve hafif kamera sarsıntısı. Hasar alınca ve başarılı parry'de daha güçlü sarsıntı.
- **Kamera:** Hareket yönüne doğru önden bakış (~0.3 sn), daha yumuşak takip.
- **Arka plan katmanları:** Kamerayla aynı karede ve alt piksel hassasiyetinde kayar (piksele yuvarlanınca kameraya göre titriyordu).
- **Oda geçişi (Hollow Knight gibi):** Oyuncu kapıdan yürümeye devam ederken ekran yumuşakça kararır (0.3 sn). Yeni oda ekran siyahken yüklenir ve kamera oda sınırına oturur. Yan kapılardan gelince oyuncu 0.3 sn kendiliğinden yürüyerek girer, ekran 0.45 sn'de açılır, kontrol açılınca geri gelir. Ayar: `Data/RoomTransitionTuning.asset`.
- **HUD:** Can birimleri kapalı miğfer simgeleri, kaynak mühür taçlı demir bir kap (`ArtSource/Lua/hud.lua`).
- **Ayarlar:** `PlayerTuning` → Gravity ve Feel bölümleri.

**14. Dünya Yapısı (2026-11-25)** — ayrıntılar `Docs/Dunya_Tasarimi.md`

- **Lore yorumu:** Lord, gücünü kaybetmiş Fetih'i onun kendi silahıyla öldürdü. Geriye kalan Düzen, Bilgelik ve Özgürlük yozlaşmış boss'lardır.
- **Yapı:** Kül Çölü merkezde; çevresinde Mühürlü Şehir (Düzen), Batık Arşiv (Bilgelik), Kopuk Gökler (Özgürlük), Sonsuz Savaş Meydanı (Fetih'in mezarlığı, prolog); finalde Lord'un Et Kulesi. Gizli alanlar: Kurumuş Deniz, Ay Kraterleri.
- **Açılış:** Prologdan sonra oyuncu Kül Çölü'ne çıkar. Birden fazla yol görünür ama başta yalnızca Mühürlü Şehir açıktır; diğerleri yetenek (dash, duvara tutunma, çift zıplama) veya güç eksikliğiyle kapalıdır.
- **Yetenek sırası:** Parry (prolog boss'u) → Dash (Mühürlü Şehir'in ara boss'u Baş Cellat; Düzen mührünün parçası) → Duvara tutunma (Bilgelik) → Çift zıplama/süzülme (Özgürlük); Faz 2'de ağır silah (Fetih'in mirası). Düzen boss'unun kendi ödülü sonra belirlenecek.

**15. Mühürlü Şehir Girişi (2026-11-25)**

- **Can parçası:** Hollow Knight modeli, 4 parça = +1 can (yeni can dolu gelir). Toplanan parçalar HUD'da maskelerin altında dolan bir halka olarak görünür; halka boşken gizlidir. Demoda 1 parça var (M3'te gizli duvarın arkasında). Ayar: `PlayerTuning` → `shardsPerHealthUnit`.
- **Gizli duvar:** Duvarla neredeyse aynı görünür, üzerinde hafif çatlaklar vardır. 4 vuruşta yıkılır ve oyun boyunca yıkık kalır.
- **Giyotin:** Tavandan zincirle asılı bıçak ritimle düşer. Sırasıyla: yukarıda bekleme 1 sn, uyarı 0.45 sn (bıçak hafif kalkar ve titrer), düşüş 0.08 sn, yerde 0.35 sn, yukarı çıkış 0.6 sn. Yalnızca düşüş ve yerde kalma anında can götürür (1 can, geri itme). Düşmanlara da vurur. Haritadaki 1-4 rakamı ritimdeki sırayı verir (çeyrek tur arayla); arka arkaya dizilince dalga gibi düşerler. Ayar: `Data/GuillotineTuning.asset`.
- **Baş Cellat (ara boss):** 80 can, Kül Cellatı'nın 1.3 katı boyunda, demir maskeli, mühür kırmızısı cüppeli, dev baltalı. Arenaya girince parmaklıklar kapanır, kükreyerek uyanır (isim yazısı çıkar).
  - **Tepeden balta:** Yavaş, okunur kaldırış (0.95 sn), 2 can. Parry'lenir → 2.2 sn sersemler.
  - **Yatay savuruş:** Baltayı arkaya ve aşağı çeker (farklı siluet, 0.65 sn), bacak hizasında geniş vuruş, 1 can. Parry'lenmez, üstünden zıplanır.
  - **Hamle:** Oyuncu 7 birimden uzaktaysa çömelir (0.55 sn) ve arenayı boydan boya koşar, 2 can. Kenara kaçılır.
  - **Sıra:** Yakında tepeden balta, tepeden balta, savuruş; uzakta hamle.
  - **2. faz (canı yarıya inince):** Kükrer; 1.35 kat hızlanır (yürüyüş, uyarılar, toparlanma); tepeden baltanın ardından hemen savuruş gelir.
  - **Ödül:** Ölünce parmaklıklar açılır, yerinde Düzen mührünün parçası kalır; dokununca dash açılır. Yenilgisi oyun boyunca hatırlanır.
  - **Ayar:** `Data/HeadExecutionerTuning.asset`.
- **Kestirme:** M4'te arenanın arkasındaki şaft yukarı, K3'e çıkar. Bu yoldan geçilince K3'teki mühürlü demir kapak açılır ve iki oda arasında iki yönlü kısa yol olur.
- **Odalar:** M1 Kapı Avlusu (Kül Cellatı, parry ipucu) → M2 Giyotin Geçidi (7 giyotin) → M3 Dikey Kuyu (aşağı inilen zikzak platformlar, gizli duvar ve can parçası, boss öncesi kayıt sunağı) → M4 Mahkeme Kapısı (Baş Cellat arenası ve kestirme şaftı). Giriş K5'in sağ kapısından.

**16. Ses (2026-11-25)**

- **Şimdilik geçici sesler:** 17 efekt kodla sentezlenir (`Tools/AshenDesert/Sesleri Kur`, `Assets/_Project/Audio/Sfx/`). Gerçek sesler aynı dosya adıyla konunca onların yerini alır; kurulum var olan WAV'ların üzerine yazmaz.
- **İşitsel uyarı:** Kül Cellatı balta kaldırırken sürtünme ve hırıltı sesi yükselir, en tepede kısa bir parıltı sesi gelir. Baş Cellat'ın her saldırısından önce benzer, daha kalın bir uyarı vardır.
- **Uzaklık:** Sesler kameraya 14 birime kadar tam, 26 birimde sıfır duyulur; yatayda sağa/sola kayar. Ayar: `Data/SoundChannel.asset`; her sesin yüksekliği ve perde oynaması `Data/Sounds/*.asset`.
- **Müzik:** Henüz yok; Ableton ile yapılacak (karar aşaması, madde 13).

**17. Açılış Mağarası ve Işık (2026-11-25)**

- **K1 artık bir mağara:** Hollow Knight'ın açılışı gibi dar ve karanlık. Oyuncu mühürlü ağır kapının önündeki küçük odada başlar, basamaklarla aşağı inen alçak tavanlı tünelden geçer, 5 karoluk dikenli çukuru atlar, iki Çürümüş'ün olduğu oyuktan geçer ve ışığa doğru tırmanıp mağara ağzından K3 çölüne çıkar. Diken çukurunun üstünde tavan yüksektir, zıplarken baş çarpmaz.
- **Görünüm:** Kaya kütlesi neredeyse siyah; zeminlerde kül ve kum kabuğu, tavan ve duvarlarda pürüzlü, damlayan kenarlar (`ArtSource/Lua/cave_tiles.lua`). Arkada koyu kaya duvarı ve sarkıt/dikit silüetleri (`cave_background.lua`).
- **Işık:** Her oda temasının bir ışık profili var (`Data/Lighting/Cave|Desert|City.asset`): ortam ışığının rengi ve gücü, oyuncunun etrafındaki yumuşak ışık. Mağarada ortam loş ve soğuk; tavan çatlaklarından gün batımı hüzmeleri düşer, mağara ağzında sıcak bir parıltı var. Çöl ve şehir şimdilik eskisi gibi (Faz C'de ayarlanacak).
- **Haritada:** `@theme cave`, `L` tavan çatlağından ışık hüzmesi, `O` mağara ağzı ışığı.
- **Hacimsel ışık (2026-11-30):** Hüzmeler pikselli bir resim değil, havada görünen yumuşak 2D ışık konileri (Octopath'taki tanrı ışınları gibi): tavandaki çatlaktan zemine kadar iner ve orada söner, kenarları yumuşaktır, çok yavaş dalgalanır (`Data/Lighting/ShaftShimmer.asset`), içinde piksel boyutunda toz zerreleri süzülür. Mağara ağzından içeri yumuşak, sıcak bir gün ışığı dolar. Değerler `AtmosphereSetup`'ta (`ShaftBeam*`, `MouthDaylight*`).
- **Kaya gölgesi:** Zemin karoları gölge düşürür (birleşik çarpıştırıcının şekli, 4 piksel içeri kırpılmış, kendine de gölge). Mağara huzmeleri ve ağız ışığı kayada kesilir: huzme çukur duvarında durur, gün ışığı tünel tavanını geçmez; açıktaki yüzey kabuğu aydınlanır, arkasındaki kaya karanlık kalır. Mum, sunak, gökyüzü ve oyuncu ışığı gölgesizdir.

**18. Atmosfer ve Işık — Octopath Traveler örneği (2026-11-25)**

Hedef: piksel art çizimler, ama gerçekçi ışık altında (Octopath Traveler'ın "HD-2D" hissi).

- **Boyalı arka planlar ışıktan etkilenmez** (gökyüzü, uzak ve orta katmanlar kendi ışıklarıyla çizildi). Ön plan (zemin, karakterler, dekor) ve en yakın arka plan katmanı yerin ışığını alır. Böylece parlak gökyüzünün önünde ön plan daha koyu ve derinlikli durur.
- **Işık profili** (tema başına, `Data/Lighting/<Tema>.asset`): ortam ışığı rengi ve gücü, kameranın batı-üstünde duran geniş "gökyüzü ışığı" (alçak güneş), oyuncu ışığı ve post-processing profili.
- **Post-processing** (`Data/Lighting/<Tema>Post.asset`): bloom (ay, mumlar, ışık hüzmeleri parlar), nötr ton eşleme, kontrast ve renk filtresi, vinyet.
- **HDR ışık:** 2D renderer ışıkların sprite'ı çizildiğinin 2 katına kadar aydınlatmasına izin verir.
- **Sis bantları:** Arka plan katmanlarının arasında temaya göre renklenen sis (çölde pembe, şehirde gri-lila); uzak katmanlar havaya karışır.
- **Derinlik gölgesi:** Zeminde, açık havaya uzaklaştıkça kaya adım adım koyulaşır (yüzey satırı gölgesiz).
- **Yerel ışıklar:** Mumlar ve dinlenme sunağı titreşen sıcak ışık verir (`Data/Lighting/CandleFlicker.asset`); mühürlü kapının mührü kırmızı, Arşiv kemeri mavi parlar.
- **Zemin rengi:** Çöl taşları gün batımı paletinde (morumsu taş, güneş vuran sıcak kum kabuğu), arka planla uyumlu.
- **Günün saati ve hava:** Kül Çölü ve Mühürlü Şehir gün batımında; hava düşen kül ve sis. Kül fırtınası (görüşü azaltan bölge mekaniği) henüz yok.
- **Normal map (otomatik):** Ön plan sprite'ları (zemin karoları, oyuncu, düşmanlar, dekor) `AshenDesert/Sprite-Lit-AutoNormal` shader'ını kullanır. Normal map resmi çizilmez: her pikselin yüksekliği, silüetin kenarından birkaç piksel içeri yükselen bir "yastık" ve renk parlaklığından hesaplanır. Böylece 2D ışıklar sprite'ı piksel piksel ve yönlü gölgeler; ışığa bakan taraf parlar, öbür yan gölgede kalır. Sola dönen (flipX) karakterlerde normal de çevrilir. Ayar: `Art/Shaders/ForegroundLit.mat` (Normal Strength, Brightness Height). Işıklarda normal map açıktır; gökyüzü ışığının yüksekliği 3, yerel ışıklarınki 2,5 (düşük = daha yalayıcı ışık).
- **Vuruş efektleri (pixelfx):** Kılıç izi ve isabet kıvılcımı [pixelfx](https://github.com/patch-gg/pixelfx) ile üretildi (MIT; ayrıntı `ArtSource/pixelfx/README.md`). İz şövalyenin çelik paletine boyandı, 10 kare (30 fps, yaklaşık 0,33 sn) ve yayın merkezi yan ya da yukarı isabet kutusunun ortasına oturur; hit-stop sırasında o da donar. Kıvılcım vuruş yönüne bakar. Dash başlarken kalkış noktasında hava patlaması, geriye akan hız çizgileri ve toz kalır (pixelfx ile bizim yazdığımız `dash-burst`); başarılı parry'de kılıçların çarpıştığı noktada altın bir yıldız, kırılan halka ve kıvılcımlar çıkar. Hepsi ışıksız çizilir (karanlık odada sönükleşmez) ve bloom ile parlar. Ayar: `PlayerTuning` → `slashFramesPerSecond`, `fxFramesPerSecond`.
