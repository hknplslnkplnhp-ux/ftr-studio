# Consensus | FTR Studio (taslak entegrasyon)

## Durum ve kapsam

Bu geliştirme dalı, mevcut Ctrl+K Klinik Arama paneline **Consensus** seçeneğini, sunucu tarafında kullanılacak bir API adaptörünü ve otomatik testleri ekler. NVIDIA, FTR Online ve Europe PMC akışları değişmez. GitHub Pages'in canlı dalı ve mevcut Cloudflare Worker değiştirilmez.

**Önemli:** GitHub deposu statik PWA çıktısıdır. Orijinal yerel sunucu ve Cloudflare Worker kaynak kodu bu depoda yoktur. Adaptörün mevcut RAG router'ına monte edilmesi ve kişisel Free API anahtarının secret olarak tanımlanması gerekir. Mount ve gerçek hesapla test yapılana kadar UI, bağlantının etkin olmadığını bildirir. Bu dalı tek başına yayınlamak API bağlantısını tamamlamaz.

## API

- Resmi doküman: https://docs.consensus.app/api-reference/search
- Mevcut RAG sunucusu uç noktası: POST /api/rag/consensus
- Sunucu → GET https://api.consensus.app/v1/search
- Parametreler: query, medical_mode=true, exclude_preprints=true, page_size=5, page=0, include_full_text_chunks=false.
- Başarı yanıtı: provider=Consensus, sources (başlık, yıl, dergi, çalışma türü, DOI veya izinli kaynak bağlantısı, çalışma bulgusu/özet kesiti), retrievedAt ve klinik doğrulama uyarısı.
- Tek sorgu, tek istek: otomatik tamamlamada istek yok, tekrar deneme veya ücretli endpoint yok. Free kota web/API/MCP arasında ortaktır. Kota bitince 429 hata gösterilir; plan yükseltme işlemi otomatik yapılmaz.

## Mevcut sunucuya ekleme (yerel full proje)

1. Bu daldaki rag/consensus.mjs dosyasını asıl FTR Studio projesinin rag/ dizinine kopyalayın.
2. Yerel RAG router ve rag/worker.mjs içinde **mevcut CORS / origin doğrulaması, mevcut kimlik doğrulaması ve hız sınırlaması** tamamlandıktan sonra, yalnız /api/rag/consensus POST isteğini handleConsensus fonksiyonuna yönlendirin. Mevcut /health, /quick ve /ask dallarına dokunmayın.
3. Router, mevcut yetki ve rate-limit denetimlerinin gerçek sonucunu authorized ve rateAllowed seçeneklerine iletmelidir; bunlar varsayılan olarak false. Bu kontrolleri atlayarak true göndermek güvenli değildir. Yerel sunucuda sadece loopback ya da yetkilendirilmiş istemci kabul edilmelidir. Mevcut CORS başlıklarını dönen Response'a uygulayın.
4. Consensus hesabında profil > API & MCP Dashboard > API Keys > New key üzerinden kişisel anahtar oluşturun.
5. Anahtarı yalnızca yerel sunucu işleminin CONSENSUS_API_KEY ortam değişkenine (gitignore edilmiş yerel .env/secret dosyası) ve gerekiyorsa Cloudflare Worker secret'ına girin. Tarayıcıya, GitHub'a, sohbet mesajına, ekran görüntüsüne veya uygulama kaynaklarına yazmayın. Cloudflare CLI örneği: npx wrangler secret put CONSENSUS_API_KEY (yetkili proje dizininde, kullanıcı onayı ile). Canlı Worker dağıtımı bu taslağa dahil değildir.
6. Mevcut uygulamayı yerelde açın, Ctrl+K > Consensus seçin; genel bir araştırma sorusu girin, kimliksizleştirme uyarısını onaylayın. Örnek: What is the diagnostic accuracy of the slump test for lumbar radiculopathy?
7. Tek başarılı Free API çağrısı ile doğrulayın; /quick, /ask ve /health mevcut davranışının regresyon testlerini de çalıştırın. Gerçek API anahtarı olmadan canlı sağlayıcı testi mümkün değildir. Kullanıcının açık onayı olmadan main'e merge/publish veya Worker deploy yapmayın.

## Test

Node 24+ ile statik depo kökünde:

    node --test rag/consensus.test.mjs

Testler gerçek anahtar veya hasta verisi kullanmaz; mock upstream ile medikal arama parametreleri, Free-plan uyumu, kaynak dönüşümü, yetkisiz ve aşırı kullanım, gizlilik, hatalar ve mevcut arama seçenekleri kontrol edilir.

## Gizlilik ve bilimsel sınırlar

Yalnız kullanıcının yazdığı ve genel araştırma sorusu olduğunu onayladığı metin API'ye gider. Hasta kartı, yerel bağlam, model geçmişi, epikriz ve benzeri alanlar otomatik eklenmez. Sunucu kimlik numarası, e-posta, telefon, doğum tarihi ve bilinen kimlik belirteçlerini engeller; her serbest biçimli adın otomatik olarak saptanması garanti edilemez. Gerçek hasta bilgileri hiçbir zaman gönderilmemelidir. Sunucu istek gövdesi ve API anahtarı kayda geçirilmemeli; cevaplar önbelleğe alınmamalıdır. Consensus bulguları kaynak makale ve kılavuzla doğrulanmalıdır.
