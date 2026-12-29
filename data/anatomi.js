// Anatomi bölümünün ders kaydı. Dört pleksus dersi aynı motoru (js/pleksus.js) kullanır; mini: liste kartındaki küçük çizim (js/anatomi.js MINILER).
// Anatomi bölümünün ders kaydı. Yeni etkileşimli anatomi dersi = buraya bir satır + js/<modul>.js içinde `kur(el)` (temizleyici döndürür).
// konu: bu dersin bağlantı kutusunun görüneceği konu kartları (data/konu*.js kimlikleri)
// id adres olur (#/anatomi/<id>) · modul: js/ altındaki dosya · kur: o dosyanın dışa verdiği kurucu · ilgili: dersin bağlandığı sayfalar
const KAYNAK='Şema öğretim amaçlıdır; kök değerleri kaynaklar arasında küçük farklar gösterir. Anlatım standart anatomi kitaplarındaki (Moore, Gray) düzeni izler. Ses yerel olarak üretilmiştir.';
export const ANATOMI=[
 {id:'brakiyal-pleksus',ad:'Brakiyal pleksus',en:'Brachial plexus',bolge:'Üst ekstremite · sinir',sure:'2,5 dk anlatım',modul:'pleksus.js',kur:'pleksusKur',konu:['brakiyal_pleksus'],
  ozet:'Kökten terminal dala beş basamak. Sesli anlatımla kurulan şema; parçaya dokun yolu izle, kes ve ne kaybolduğunu gör, sonra kendini sına.',
  etiket:['Sesli anlatım','Lezyon denemesi','14 soru'],ilgili:[['#/konu/brakiyal_pleksus','Konu kartı: brakiyal pleksus yaralanması'],['#/noro','Nöroloji laboratuvarı']],
  kaynak:KAYNAK},
 {id:'servikal-pleksus',ad:'Servikal pleksus',en:'Cervical plexus',bolge:'Baş-boyun · sinir',sure:'2,5 dk anlatım',modul:'pleksus.js',kur:'servikalKur',konu:['servikal_radikulopati','omurilik_yaralanmasi'],mini:'servikal',
  ozet:'C1–C4: boynun deri dalları, ansa servikalis ve diyaframın siniri. Sesli anlatımla kurulan şema; dokun yolu izle, kes ve ne kaybolduğunu gör, kendini sına.',
  etiket:['Sesli anlatım','9 sinir dosyası','Lezyon denemesi'],ilgili:[['#/anatomi/brakiyal-pleksus','Brakiyal pleksus dersi'],['#/noro','Nöroloji laboratuvarı']],kaynak:KAYNAK},
 {id:'lomber-pleksus',ad:'Lomber pleksus',en:'Lumbar plexus',bolge:'Alt ekstremite · sinir',sure:'2,5 dk anlatım',modul:'pleksus.js',kur:'lomberKur',konu:['lomber_radikulopati','protez_rehab'],mini:'lomber',
  ozet:'T12–L4: femoral ve obturator sinir, kasığın ve uyluğun deri sinirleri. Sesli anlatımla kurulan şema; dokun yolu izle, kes ve ne kaybolduğunu gör, kendini sına.',
  etiket:['Sesli anlatım','8 sinir dosyası','Lezyon denemesi'],ilgili:[['#/anatomi/sakral-pleksus','Sakral pleksus dersi'],['#/noro','Nöroloji laboratuvarı']],kaynak:KAYNAK},
 {id:'sakral-pleksus',ad:'Sakral pleksus',en:'Sacral plexus',bolge:'Alt ekstremite · sinir',sure:'3 dk anlatım',modul:'pleksus.js',kur:'sakralKur',konu:['dusuk_ayak','kauda_ekuina','norojen_mesane','lomber_radikulopati'],mini:'sakral',
  ozet:'L4–S4: siyatik sinir (tibial ve peroneal), gluteal sinirler, pudendal sinir. Sesli anlatımla kurulan şema; dokun yolu izle, kes ve ne kaybolduğunu gör, kendini sına.',
  etiket:['Sesli anlatım','12 sinir dosyası','Lezyon denemesi'],ilgili:[['#/anatomi/lomber-pleksus','Lomber pleksus dersi'],['#/noro','Nöroloji laboratuvarı']],kaynak:KAYNAK}];
export const anatomiBul=id=>ANATOMI.find(a=>a.id===id);
