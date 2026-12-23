// Yatış kaydı: derin anlatımı yazılmış hastalıklar. Her biri kendi dosyasında (data/yatis-<id>.js), açılınca yüklenir.
// Yeni anlatım: docs/YATIS-REHBERI.md. Kimlik, Konu çalışmadaki konu kimliğiyle aynıdır.
export const VAR=['inme','spastisite','omurilik_yaralanmasi','serebral_palsi','lomber_radikulopati','protez_rehab','romatoid_artrit','aksiyel_spa','ms','parkinson','gbs','gpa'];
export const yukle=id=>VAR.includes(id)?import(`./yatis-${id}.js`).then(m=>m.ANLATIM):Promise.resolve(null);
