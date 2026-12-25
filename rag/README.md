# FTR Studio — Dinamik RAG

Üst klinik arama paletinden (Ctrl/Cmd+K veya /) açılan kişisel tıbbi eğitim asistanı. Üç adım: İngilizce bilimsel arama ifadesi oluşturma, soruyla ilişkili açık erişimli Europe PMC özetlerini canlı alma, yalnız bu özetlere dayalı kaynak numaralı eğitim cevabı. FTR Online akademik/seminer/tanı katalogları da izin veren robots kuralları varsa canlı okunur; sadece ilgili başlık ve bağlantılar gösterilir. FTR Online'da tüm haklar saklıdır ve bazı belgeler üyelik/indirme kısıtlamasına tabidir; hiçbir PDF, sunum, kısıtlı sayfa veya tam metin kopyalanmaz. FTR başlıkları tıbbi kanıt olarak LLM'e gönderilmez. Yetkili erişim veya lisans olmadan tam belge indekslemesi yapılmaz.

## Mevcut EVA Studio NVIDIA anahtarını güvenli kullanma (Node.js 22+)

EVA Studio ve FTR Studio aynı bilgisayardaysa, güncel FTR Studio depo kökünden:

```sh
node rag/start-from-eva.mjs
```

Başlatıcı önce mevcut `NVIDIA_API_KEY` ortam değişkenini, yoksa bilinen EVA Studio proje dizinlerindeki `.env.local` ve `.env` dosyalarını okur (Windows kullanıcı klasöründeki `eva projects/eva-studio` ve `Documents/Codex/EVA-Studio-Voice/eva-studio`). Başka bir konumdaysa dosyanın yolunu parametre olarak ver:

```powershell
node rag/start-from-eva.mjs "C:\Users\hpala\eva projects\eva-studio\.env.local"
```

Anahtar değeri terminalde gösterilmez, FTR dosyasına yazılmaz, GitHub'a gönderilmez. Yalnız NVIDIA API'ye yetkilendirme için gönderilir ve bu çalıştırmanın işlem ortamında tutulur. Başlatıcı Groq/OpenRouter yedeklerini kapatır, gerçek NVIDIA bağlantısını küçük bir test sorusuyla sınar, yerel sunucuyu açar ve örnek genel eğitim sorusundan kaynaklı NVIDIA cevabı almayı dener. FTR Online katalog erişiminin durumu ayrıca raporlanır. Test başarılıysa http://127.0.0.1:8787 üzerinden çalışır; Ctrl+C ile durdur. Bunlar gerçek API çağrısıdır ve hesap kotasını kullanabilir. Telefon/iPad için aşağıdaki HTTPS sunucu yapılandırması ayrıca gerekir.

## NVIDIA ile kişisel yerel çalıştırma (Node.js 22+)

1. NVIDIA Build üzerinden Nemotron 3.5 Lightning modelinin ücretsiz geliştirme uç noktası için kendi API anahtarını oluştur: https://build.nvidia.com/nvidia/nemotron-3.5-lightning-30b-a3b
2. `rag/.env.example` dosyasını `rag/.env` olarak kopyala, `NVIDIA_API_KEY` değerini orada ayarla. NVIDIA tek başına çalışır. İsteğe bağlı Groq ve OpenRouter yedekleri, ancak ilgili anahtarlar tanımlanırsa denenir. NVIDIA, Groq, OpenRouter sırasıyla denenir. Anahtarları hiçbir zaman GitHub'a veya tarayıcıya koyma. Varsayılan NVIDIA modeli `nvidia/nemotron-3.5-lightning-30b-a3b`; resmî API adresi `https://integrate.api.nvidia.com/v1/chat/completions`. Kısa eğitim cevapları ve arama ifadesi için modelin düşünme modu kapalıdır.
3. Depo kökünden çalıştır:

```sh
node --env-file=rag/.env rag/server.mjs
```

4. http://127.0.0.1:8787 adresinden FTR Studio'yu aç, AI Asistan menüsünde soru sor. Sunucu mevcut statik uygulamayı ve API'yi birlikte sunar; yalnız kaynak araması LLM anahtarı olmadan da çalışabilir. Mevcut statik/offline ders işlevleri kalır; dinamik kaynak araması internet gerektirir.

## Telefon/iPad ve GitHub Pages

GitHub Pages sadece statik dosyaları barındırır; LLM anahtarları burada saklanamaz. Aynı Node sunucusunu güvendiğin bir HTTPS Node barındırma ortamına, kendi bilgisayarında güvenli HTTPS reverse proxy ile veya kişisel sunucuya kur. Bu depo kendiliğinden uzak sunucu oluşturmaz.

- RAG_HOST=0.0.0.0
- PORT=barındırmanın verdiği port
- NVIDIA_API_KEY=kişisel NVIDIA geliştirme API anahtarı
- RAG_ACCESS_TOKEN=en az 24 karakter rastgele, kişisel erişim anahtarı
- RAG_ALLOWED_ORIGINS=https://hknplslnkplnhp-ux.github.io (tam origin; path ekleme. Sunucu kendi origininden de kullanılacaksa onu da virgülle ekle.)
- HTTPS sonlandırması barındırma/reverse proxy tarafından yapılmalı.

Web uygulamasında Üst Klinik arama > NVIDIA bağlantı ayarları: kişisel HTTPS sunucu adresini ve RAG erişim anahtarını gir. Bu anahtar NVIDIA veya diğer LLM sağlayıcılarının API anahtarı değildir. Sunucu adresi cihazda, RAG erişim anahtarı yalnız tarayıcı oturumunda tutulur; sağlayıcı anahtarları sunucuda kalır. Sunucu ayrı sağlayıcıya konuşur; kişisel bilgileri loglamaz. Uygulama NVIDIA Build geliştirme uç noktasını kullanır, ücretli partner uç noktalarına otomatik geçmez. Ücretsiz erişim, kullanım koşulları ve kota hesabınıza bağlıdır; sınırsız ücretsiz erişim garanti edilmez. İsteğe bağlı Groq yedeği için hesabınızın ücretsiz plan/billing koşullarını doğrulayın. OpenRouter yedeği yalnız openrouter/free kullanır.

## API
POST /api/rag/ask — JSON `{"question":"Wegener nörolojik tutulum","mode":"diagnosis","onlySearch":false}`.
GET /api/rag/health — yapılandırma durumu (anahtar döndürmez).
mode: quick, diagnosis, treatment, case.
Cevap: answer, sources (numaralı bilimsel özet künyeleri), ftr (okuma bağlantıları), sourceStatus, retrievedAt, warning, provider/model. Kanıt yoksa veya kaynak numarası geçersizse yanıt gösterilmez. LLM'nin kaynak numarası vermesi klinik doğruluğu garanti etmez.

## Sınırlar ve güvenlik
- Sadece eğitim; hasta kimliği, epikriz ve tanımlayıcı sağlık verisi göndermeyin. Basit kimlik kontrolü anonimleştirme garantisi değildir.
- FTR Online robots okunamazsa veya izin vermezse otomatik sorgu yapılmaz; kullanıcı linki kendisi açabilir.
- Europe PMC sorgusu OPEN_ACCESS:Y ile sınırlandırılır, yalnız özet kullanılır; tam metin arşivi oluşturulmaz. Özetlerin ve kılavuzların güncelliği klinisyen tarafından kontrol edilir.
- İstek sınırı: dakikada 10 istek, aynı anda 2 işlem. Uzak bağlantıda token ve CORS origin listesi gereklidir. Sağlayıcı hata verdiğinde yalnız anahtarı açıkça yapılandırılmış yedekler denenir. Sadece NVIDIA kullanmak için diğer anahtarları boş bırakın.
- Model cevapları veya kaynak metinleri kalıcı dizine kaydedilmez; yanıt ekranda düz metin olarak gösterilir.
- Tıbbi gerçeklik değerlendirmesi ve uçtan uca canlı API testi, gerçek anahtar ve çalışan ağ ile ayrıca yapılmalıdır.

## Test
```sh
node --test rag/*.test.mjs
```
Testler taklit edilmiş ağ yanıtı kullanır; API anahtarı veya ücretli çağrı gerektirmez.

## Mobil ve masaüstü kullanım
Üst arama klinik kaynak paletidir; sol arama yalnız yerel FTR Studio içeriğidir. Kaynak kütüphanesi ve yerel hızlı rehber sonuçları sunucu olmadan çalışır. Sunucu tanımlanmamışsa bilimsel makale araması, tarayıcı izin veriyorsa doğrudan Europe PMC açık erişimli bibliyografik API'yi kullanır. FTR Online dinamik kataloğu ve NVIDIA yanıtı kişisel RAG sunucusu gerektirir.

### HTTPS dağıtımına hazır API konteyneri
Kendi izinli sunucunuzda veya seçtiğiniz HTTPS barındırma hizmetinde `rag/Dockerfile` dosyası ile API konteyneri oluşturabilirsiniz. Docker build context: `rag`. Örneğin `docker build -t ftr-rag rag`. Sağlayıcının gizli ortam değişkenleri bölümüne NVIDIA_API_KEY, en az 24 karakter RAG_ACCESS_TOKEN, RAG_ALLOWED_ORIGINS=https://hknplslnkplnhp-ux.github.io tanımlayın. PORT ve HTTPS reverse proxy barındırma sağlayıcısına göre ayarlanır. Dockerfile anahtar veya kişisel dosya kopyalamaz; dağıtım için gerçekten bir bilgisayar veya barındırma hesabı gerekir. Sunucu alan adını uygulamaya girip Bağlantıyı test et seçin, sonra gerçek kaynaklı bir eğitim sorusu sorun. Sağlık kontrolü yalnız sunucu/konfigürasyon durumunu gösterir; NVIDIA'nın gerçekten yanıt verdiğini kaynaklı bir soru doğrular.

NVIDIA anahtarı olmayan bu GitHub Pages yayını canlı model sunucusu değildir. LLM API anahtarını GitHub deposuna, tarayıcıya veya arama alanına asla koymayın.
