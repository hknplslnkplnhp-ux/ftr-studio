// Servis odaları: yalnız fiziksel düzen (oda, yatak, yatağın hocası, odanın cinsiyeti) ve hoca kotaları. Saf veri.
// HASTA BİLGİSİ BURADA DURMAZ: uygulama herkese açık yayınlanır. Hasta baş harfleri ve tanılar yalnız cihazda (D().oda) tutulur.
// Hocalar yalnız tek harfle (çizelgede soyadıyla yazılan hoca soyadının harfiyle). Düzen, Excel çizelgesi yüklenince cihazda güncellenir.
export const HOCA=[['M','#3d6fd9'],['S','#c2478a'],['R','#d9722b'],['İ','#2f9e8f'],['Z','#7a52c7'],['P','#c9a400'],['K','#5b6770']];
export const HOCARENK=Object.fromEntries(HOCA);
// [oda kimliği, ad, tür, [yatak: hoca harfi + cinsiyet]]
export const DUZEN=[
 ['n1','Oda 1','normal',['PK','MK','İK']],['n2','Oda 2','normal',['KE','KE','İE']],['n3','Oda 3','normal',['ZE','SE','PE']],
 ['n4','Oda 4','normal',['MK','SK','SK']],['n5','Oda 5','normal',['ZK','RK','RK']],['n6','Oda 6','normal',['ZK','ZK','ZK','ZK']],
 ['o1','Özel 1','ozel',['ZE','ZK']],['o2','Özel 2','ozel',['MK','MK']],['o3','Özel 3','ozel',['PK','PK']],['o4','Özel 4','ozel',['KE','KE']],['o5','Özel 5','ozel',['RK','RK']]];
// olması gereken yatak sayısı: [özel, normal]
export const KOTA={M:[2,2],S:[2,2],R:[2,2],'İ':[0,2],Z:[2,6],P:[2,2],K:[0,2]};
// Serviste kullanılan kısa adlar → konu kimliği. Kısa olanlar (üç harf ve altı) yalnız tam sözcük olarak eşleşir.
export const TAKMA={inme:['svo','svh','hemipleji','hemiparezi','serebrovasküler','iskemik inme','kanama'],lomber_radikulopati:['ldh','disk hernisi','bel fıtığı','siyatalji','lomber disk'],
 servikal_radikulopati:['sdh','boyun fıtığı','servikal disk'],aksiyel_spa:['as','ankilozan','spondiloartrit','spa'],romatoid_artrit:['ra','romatoid'],protez_rehab:['tdp','tkp','tda','tka','diz protezi','kalça protezi','artroplasti'],
 omurilik_yaralanmasi:['sci','oy','parapleji','tetrapleji','kuadripleji','medulla spinalis','omurilik'],gonartroz:['diz oa','diz osteoartriti','gonartroz'],koksartroz:['kalça oa','kalça osteoartriti'],
 serebral_palsi:['sp','cp','serebral'],ms:['multipl skleroz'],gbs:['guillain','agbs','aidp'],kbas:['crps','sudeck','rsd'],gpa:['wegener','gpa'],parkinson:['ph','parkinson'],
 spinal_stenoz:['dar kanal','lss','stenoz'],osteoporoz:['op','osteoporoz'],vertebra_kirigi:['kompresyon kırığı','vertebra kırığı'],amputasyon:['ampute','amputasyon'],lenfodem:['lenfödem'],
 dusuk_ayak:['düşük ayak','peroneal'],brakiyal_pleksus:['pleksus','bpy'],subakromiyal:['rotator','impingement','sıkışma sendromu','sis'],adeziv_kapsulit:['donuk omuz','kapsülit'],
 karpal_tunel:['kts','karpal'],fibromiyalji:['fms','fm'],miyofasiyal_agri:['mas','miyofasiyal'],pmr:['polimiyalji'],sle:['lupus'],behcet:['behçet'],sjogren:['sjögren'],psoriatik_artrit:['psa','psoriatik'],
 bel_mekanik:['mekanik bel','bel ağrısı','lumbalji'],spastisite:['spastisite'],basi_yarasi:['bası','dekübit'],dvt:['dvt','tromboz'],norojen_mesane:['nörojen mesane'],heterotopik_ossifikasyon:['ho','heterotopik'],
 servikal_miyelopati:['miyelopati','dsm'],spondilodiskit:['diskit','spondilodiskit'],skolyoz:['skolyoz'],septik_artrit:['septik'],gut:['gut']};
