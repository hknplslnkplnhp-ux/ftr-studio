// Anatomi bölümünün ders kaydı. Yeni etkileşimli anatomi dersi = buraya bir satır + js/<modul>.js içinde `kur(el)` (temizleyici döndürür).
// konu: bu dersin bağlantı kutusunun görüneceği konu kartları (data/konu*.js kimlikleri)
// id adres olur (#/anatomi/<id>) · modul: js/ altındaki dosya · kur: o dosyanın dışa verdiği kurucu · ilgili: dersin bağlandığı sayfalar
export const ANATOMI=[
 {id:'brakiyal-pleksus',ad:'Brakiyal pleksus',en:'Brachial plexus',bolge:'Üst ekstremite · sinir',sure:'2,5 dk anlatım',modul:'pleksus.js',kur:'pleksusKur',konu:['brakiyal_pleksus'],
  ozet:'Kökten terminal dala beş basamak. Sesli anlatımla kurulan şema; parçaya dokun yolu izle, kes ve ne kaybolduğunu gör, sonra kendini sına.',
  etiket:['Sesli anlatım','Lezyon denemesi','14 soru'],ilgili:[['#/konu/brakiyal_pleksus','Konu kartı: brakiyal pleksus yaralanması'],['#/noro','Nöroloji laboratuvarı']],
  kaynak:'Şema öğretim amaçlıdır; kök değerleri kaynaklar arasında küçük farklar gösterir. Anlatım standart anatomi kitaplarındaki (Moore, Gray) düzeni izler. Ses yerel olarak üretilmiştir.'}];
export const anatomiBul=id=>ANATOMI.find(a=>a.id===id);
