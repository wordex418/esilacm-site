ESILACM BLUE SITE - ONLINE VERSION

Bu sürüm, giriş bilgilerini tarayıcıya göndermemek için sunucu tarafında kontrol eder.

DOSYALAR
- server.js: sunucu ve giriş kontrolü
- package.json: Node.js bağımlılıkları ve başlatma komutu
- public/index.html: sayfa
- public/style.css: tasarım
- public/script.js: sayfa etkileşimleri
- .env.example: Render ortam değişkenleri örneği

LOCAL TEST
1. Bilgisayarında Node.js kurulu olmalı.
2. Bu klasörde terminal aç.
3. npm install
4. Windows PowerShell'de geçici test için:
   $env:SITE_USERNAME="esilaatasözü"
   $env:SITE_PASSWORD="yapmacam"
   $env:SESSION_SECRET="uzun-rastgele-test-anahtari-123456789"
   npm start
5. Tarayıcıda http://localhost:3000 aç.

RENDER DEPLOY
- GitHub'a bu klasörün içindeki dosyaları yükle.
- Render'da New > Web Service ile GitHub deposunu bağla.
- Build Command: npm install
- Start Command: npm start
- Environment Variables bölümüne SITE_USERNAME, SITE_PASSWORD ve SESSION_SECRET ekle.
- SITE_USERNAME için: esilaatasözü
- SITE_PASSWORD için: yapmacam (istersen yayınlamadan önce daha güçlü bir şifre seç)
- SESSION_SECRET için uzun, rastgele ve başka yerde kullanmadığın bir değer üret.
- Bu değerleri GitHub'a veya herkese açık mesajlara yazma.

NOT
Render'ın ücretsiz/ephemeral dosya sistemi nedeniyle bu uygulamanın varsayılan oturum deposu yeniden başlatmalarda oturumları sıfırlayabilir. Site yeniden açıldığında tekrar giriş yapılması gerekebilir. Bu küçük özel site için başlangıç sürümüdür.
