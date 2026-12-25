# FTR Studio — Dinamik RAG

Konu çalışma, klinik günlük ve ana menüden açılan kişisel tıbbi eğitim asistanı. Üç adım: İngilizce bilimsel arama ifadesi oluşturma, soruyla ilişkili açık erişimli Europe PMC özetlerini canlı alma, yalnız bu özetlere dayalı kaynak numaralı eğitim cevabı. FTR Online akademik/seminer/tanı katalogları da izin veren robots kuralları varsa canlı okunur; sadece ilgili başlık ve bağlantılar gösterilir. FTR Online'da tüm haklar saklıdır ve bazı belgeler üyelik/indirme kısıtlamasına tabidir; hiçbir PDF, sunum, kısıtlı sayfa veya tam metin kopyalanmaz. FTR başlıkları tıbbi kanıt olarak LLM'e gönderilmez. Yetkili erişim veya lisans olmadan tam belge indekslemesi yapılmaz.

## Ücretsiz kişisel yerel çalıştırma (Node.js 22+)

1. Groq Console'dan kendi ücretsiz plan API anahtarını oluştur: https://console.groq.com/keys
2. `rag/.env.example` dosyasını `rag/.env` olarak kopyala, GROQ_API_KEY değerini orada ayarla. İsteğe bağlı OpenRouter API anahtarını da ekle. Anahtarları hiçbir zaman GitHub'a veya tarayıcıya koyma.
3. Depo kökünden çalıştır:

```sh
node --env-file=rag/.env rag/server.mjs
```

4. http://127.0.0.1:8787 adresinden FTR Studio'yu aç, AI Asistan menüsünde soru sor. Sunucu mevcut statik uygulamayı ve API'yi birlikte sunar; yalnız kaynak araması LLM anahtarı olmadan da çalışabilir. Mevcut statik/offline ders işlevleri kalır; dinamik kaynak araması internet gerektirir.

## Telefon/iPad ve GitHub Pages

GitHub Pages sadece statik dosyaları barındırır; LLM anahtarları burada saklanamaz. Aynı Node sunucusunu güvendiğin bir HTTPS Node barındırma ortamına, kendi bilgisayarında güvenli HTTPS reverse proxy ile veya kişisel sunucuya kur. Bu depo kendiliğinden uzak sunucu oluşturmaz.

- RAG_HOST=0.0.0.0
- PORT=barındırmanın verdiği port
- GROQ_API_KEY=kişisel ücretsiz plan anahtarı
- RAG_ACCESS_TOKEN=en az 24 karakter rastgele, kişisel erişim anahtarı
- RAG_ALLOWED_ORIGINS=https://hknplslnkplnhp-ux.github.io (tam origin; path ekleme. Sunucu kendi origininden de kullanılacaksa onu da virgülle ekle.)
- HTTPS sonlandırması barındırma/reverse proxy tarafından yapılmalı.

Web uygulamasında AI Asistan > Bağlantı ayarları: kişisel HTTPS sunucu adresini ve RAG erişim anahtarını gir. Bu anahtar Groq anahtarı değildir. Ayarlar yalnız tarayıcı oturumunda tutulur; sağlayıcı anahtarları sunucuda kalır. Sunucu ayrı sağlayıcıya konuşur; kişisel bilgileri loglamaz. Uygulama ücreti olan modele otomatik geçmez; Groq hesabının ücretsiz plan/billing koşullarını ve değişken kotasını doğrulayın. OpenRouter yedeği yalnız openrouter/free kullanır.

## API
POST /api/rag/ask — JSON `{"question":"Wegener nörolojik tutulum","mode":"diagnosis","onlySearch":false}`.
GET /api/rag/health — yapılandırma durumu (anahtar döndürmez).
mode: quick, diagnosis, treatment, case.
Cevap: answer, sources (numaralı bilimsel özet künyeleri), ftr (okuma bağlantıları), sourceStatus, retrievedAt, warning, provider/model. Kanıt yoksa veya kaynak numarası geçersizse yanıt gösterilmez. LLM'nin kaynak numarası vermesi klinik doğruluğu garanti etmez.

## Sınırlar ve güvenlik
- Sadece eğitim; hasta kimliği, epikriz ve tanımlayıcı sağlık verisi göndermeyin. Basit kimlik kontrolü anonimleştirme garantisi değildir.
- FTR Online robots okunamazsa veya izin vermezse otomatik sorgu yapılmaz; kullanıcı linki kendisi açabilir.
- Europe PMC sorgusu OPEN_ACCESS:Y ile sınırlandırılır, yalnız özet kullanılır; tam metin arşivi oluşturulmaz. Özetlerin ve kılavuzların güncelliği klinisyen tarafından kontrol edilir.
- İstek sınırı: dakikada 10 istek, aynı anda 2 işlem. Uzak bağlantıda token ve CORS origin listesi gereklidir. Sağlayıcı hata verdiğinde yalnız yapılandırılmış ücretsiz model yedeği denenir.
- Model cevapları veya kaynak metinleri kalıcı dizine kaydedilmez; yanıt ekranda düz metin olarak gösterilir.
- Tıbbi gerçeklik değerlendirmesi ve uçtan uca canlı API testi, gerçek anahtar ve çalışan ağ ile ayrıca yapılmalıdır.

## Test
```sh
node --test rag/engine.test.mjs
```
Testler taklit edilmiş ağ yanıtı kullanır; API anahtarı veya ücretli çağrı gerektirmez.
