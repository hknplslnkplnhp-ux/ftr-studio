// Anamnez sorularının Almanca ALTERNATİFLERİ: her soru için, hastanın kolay anlayacağı gündelik Almancayla iki ayrı soruş.
// Sıra data/anamnez-de.js HAM (ve data/anamnez.js BOLUM > grup > s) ile birebir aynıdır (test denetler). Hitap hep "Sie".
// "Hasta böyle derse" grubunda (noro.1) alternatifler hastanın aynı şeyi söyleyebileceği başka cümlelerdir.
// Servis başlıklarında (islev.4) ana kayıt bir başlıktır; alternatifler o başlığı hastaya soran iki sorudur.
// Gündelik klinik Almancadır; HEKİM / DİL KONTROLÜ BEKLİYOR (data/anamnez-de.js ile aynı uyarı).
const ALT={
basvuru:[[
 ['Was kann ich heute für Sie tun?','Weshalb sind Sie heute hier?'],
 ['Wann hat das angefangen?','Wie lange geht das schon so?'],
 ['Was macht Ihnen am meisten zu schaffen?','Was ist für Sie im Moment das größte Problem?'],
 ['Gibt es sonst noch etwas, das Sie stört?','Ist Ihnen sonst noch etwas aufgefallen?']]],
socrates:[[
 ['Wo tut es genau weh? Können Sie mir die Stelle zeigen?','An welcher Stelle haben Sie die Schmerzen?'],
 ['Kamen die Schmerzen von einem Moment auf den anderen oder nach und nach?','Wie hat es angefangen: ganz plötzlich oder langsam? Ist vorher etwas passiert?'],
 ['Wie fühlt sich der Schmerz an: eher brennend, stechend oder dumpf?','Können Sie mir den Schmerz beschreiben? Sticht, brennt, drückt oder klopft er?'],
 ['Zieht der Schmerz irgendwohin weiter?','Bleibt der Schmerz an einer Stelle oder wandert er?'],
 ['Ist die Stelle auch taub, geschwollen, schwach oder steif?','Haben Sie außer den Schmerzen noch etwas bemerkt, zum Beispiel Taubheit, eine Schwellung oder Schwäche?'],
 ['Tut es die ganze Zeit weh oder nur ab und zu? Wann ist es am schlimmsten?','Haben Sie die Schmerzen ständig oder kommen und gehen sie? Eher morgens oder eher abends?'],
 ['Wobei wird es schlimmer, und was tut Ihnen gut?','Gibt es etwas, das die Schmerzen auslöst oder lindert?'],
 ['Wenn 0 kein Schmerz ist und 10 der stärkste, den Sie sich vorstellen können: Wo liegen Sie?','Welche Zahl von 0 bis 10 würden Sie Ihren Schmerzen geben?']]],
mekanizma:[[
 ['Wird es schlimmer, wenn Sie sich bewegen?','Tut es bei Belastung mehr weh?'],
 ['Lassen die Schmerzen nach, wenn Sie sich ausruhen?','Geht es Ihnen besser, wenn Sie sich hinsetzen oder hinlegen?'],
 ['Sind Sie morgens steif, wenn Sie aufstehen?','Brauchen Sie morgens eine Weile, bis Sie in Gang kommen?'],
 ['Wie lange dauert es morgens, bis die Steifigkeit weg ist?','Nach wie vielen Minuten können Sie sich morgens wieder normal bewegen?'],
 ['Lassen die Beschwerden nach, wenn Sie in Bewegung kommen?','Geht es Ihnen besser, sobald Sie sich etwas bewegt haben?'],
 ['Werden Sie in den frühen Morgenstunden von den Schmerzen wach?','Weckt Sie der Schmerz gegen Morgen auf?'],
 ['Fühlt es sich an wie Strom, wie Brennen oder wie Ameisenlaufen?','Brennt oder kribbelt es, oder zuckt es wie ein Stromschlag?'],
 ['Tut es schon weh, wenn man die Stelle nur leicht berührt?','Ist schon die Kleidung oder die Bettdecke auf der Haut unangenehm?']]],
lokomotor:[[
 ['Werden Ihre Gelenke dick?','Haben Sie bemerkt, dass ein Gelenk geschwollen ist?'],
 ['Wird die Stelle rot oder warm?','Ist das Gelenk gerötet oder fühlt es sich heiß an?'],
 ['Können Sie sich schlechter bewegen als früher?','Gibt es Bewegungen, die nicht mehr richtig gehen?'],
 ['Klemmt das Gelenk manchmal?','Kommt es vor, dass sich das Gelenk plötzlich nicht mehr bewegen lässt?'],
 ['Knickt das Gelenk manchmal einfach weg?','Fühlt sich das Gelenk unsicher oder wackelig an?'],
 ['Knackt oder knirscht es im Gelenk?','Macht das Gelenk Geräusche, wenn Sie es bewegen?'],
 ['Bekommen Sie Krämpfe, oder zucken Ihre Muskeln von allein?','Verkrampfen sich Ihre Muskeln manchmal, ohne dass Sie es wollen?'],
 ['Tun Ihnen noch andere Gelenke weh?','Ist nur dieses Gelenk betroffen oder auch andere?']]],
noro:[[
 ['Ist irgendwo etwas taub, oder kribbelt es?','Schlafen Ihnen Arme oder Beine ein?'],
 ['Wo genau ist das? Können Sie es mir zeigen?','An welcher Stelle merken Sie das?'],
 ['Haben Sie weniger Kraft im Arm oder im Bein als früher?','Fühlt sich ein Arm oder ein Bein schwach an?'],
 ['Lassen Sie öfter etwas fallen?','Rutschen Ihnen Dinge aus der Hand?'],
 ['Stolpern Sie häufiger?','Schleift ein Fuß beim Gehen über den Boden?'],
 ['Sind Sie unsicher auf den Beinen, oder sind Sie schon einmal gestürzt?','Schwanken Sie beim Gehen, oder sind Sie in letzter Zeit hingefallen?'],
 ['Wird es mit der Zeit schlimmer?','Haben die Beschwerden in letzter Zeit zugenommen?']],[
 ['Mein Fuß schleift beim Gehen über den Boden.','Ich stolpere ständig über meinen eigenen Fuß.'],
 ['Ich komme nicht mehr auf die Zehenspitzen.','Ich kann mich nicht mehr auf die Zehen stellen.'],
 ['Ich bekomme meine Hemdknöpfe nicht mehr zu.','Mit den Fingern bin ich ganz ungeschickt geworden.'],
 ['Treppensteigen schaffe ich nicht mehr.','Die Treppen machen mir große Mühe.'],
 ['Ich bekomme den Arm nicht mehr nach oben.','Ich komme mit der Hand nicht mehr an den Kopf.']]],
bayrak:[[
 ['Haben Sie abgenommen, ohne es zu wollen?','Sind Sie in letzter Zeit dünner geworden, obwohl Sie normal essen?'],
 ['Hatten Sie erhöhte Temperatur, oder schwitzen Sie nachts stark?','Wachen Sie nachts durchgeschwitzt auf, oder hatten Sie Fieber?'],
 ['Hatten Sie früher einmal Krebs?','Wurde bei Ihnen schon einmal ein Tumor festgestellt?'],
 ['Waren Sie in letzter Zeit krank, zum Beispiel mit einem Infekt, oder wurden Sie operiert?','Hatten Sie kürzlich eine Entzündung, eine Spritze oder eine Operation?'],
 ['Werden die Schmerzen immer stärker und hören auch nachts und im Liegen nicht auf?','Haben Sie Schmerzen, die auch in Ruhe und nachts bleiben und immer schlimmer werden?'],
 ['Ist das Gelenk von einem Tag auf den anderen dick, heiß und schmerzhaft geworden?','Hat sich das Gelenk ganz plötzlich entzündet, also heiß, dick und schmerzhaft?']],[
 ['Sind Sie hingefallen, oder haben Sie sich verletzt?','Ist etwas passiert, zum Beispiel ein Sturz oder ein Unfall?'],
 ['Haben Sie Osteoporose?','Hat man Ihnen gesagt, dass Ihre Knochen brüchig sind?'],
 ['Mussten Sie längere Zeit Kortison nehmen?','Haben Sie über Monate Kortisontabletten bekommen?']],[
 ['Haben Sie seit Kurzem Probleme beim Wasserlassen, oder geht Urin ab, ohne dass Sie es merken?','Können Sie die Blase nicht mehr richtig entleeren, oder verlieren Sie neuerdings Urin?'],
 ['Können Sie den Stuhl noch gut halten?','Haben Sie neuerdings Probleme, den Stuhlgang zu kontrollieren?'],
 ['Ist es am Po oder zwischen den Beinen taub?','Spüren Sie das Toilettenpapier beim Abwischen noch normal?'],
 ['Haben Sie in letzter Zeit Veränderungen im Sexualleben bemerkt?','Gibt es neuerdings Probleme im Intimbereich, zum Beispiel beim Geschlechtsverkehr?']],[
 ['Haben Sie seit Kurzem weniger Kraft, oder wird die Schwäche schlimmer?','Ist ein Arm oder ein Bein neuerdings schwach geworden, oder nimmt die Schwäche zu?'],
 ['Gehen Sie in letzter Zeit schlechter?','Sind Sie beim Gehen neuerdings unsicher geworden?']]],
romato:[[
 ['Dauert es morgens lange, bis Sie die Hände wieder gut bewegen können?','Können Sie morgens lange keine Faust machen?'],
 ['Haben Sie Psoriasis?','Haben Sie schuppige, rote Hautstellen, zum Beispiel an den Ellenbogen oder am Kopf?'],
 ['Wird manchmal ein ganzer Finger oder Zeh dick wie eine Wurst?','Ist bei Ihnen schon einmal ein Finger im Ganzen angeschwollen?'],
 ['Tut Ihnen die Ferse weh?','Haben Sie Schmerzen hinten oder unten an der Ferse?'],
 ['War ein Auge schon einmal rot und schmerzhaft, und hat Sie helles Licht gestört?','Hatten Sie schon einmal eine Augenentzündung mit Schmerzen und Blendempfindlichkeit?'],
 ['Haben Sie über Wochen Durchfall, oder ist Blut im Stuhl?','Haben Sie häufig dünnen Stuhl, vielleicht auch mit Blut?'],
 ['Sind Mund und Augen bei Ihnen oft trocken?','Fühlen sich Ihre Augen sandig an, oder ist Ihr Mund ständig trocken?'],
 ['Verfärben sich Ihre Finger bei Kälte, erst weiß und dann blau?','Bekommen Sie bei Kälte weiße, gefühllose Finger?'],
 ['Bekommen Sie häufig offene Stellen im Mund oder im Intimbereich?','Haben Sie immer wieder schmerzhafte Bläschen oder Geschwüre im Mund oder an den Genitalien?'],
 ['Vertragen Sie die Sonne schlecht, oder bekommen Sie Ausschlag?','Reagiert Ihre Haut auf Sonne, zum Beispiel mit roten Flecken?'],
 ['Haben Sie Mühe, die Arme zum Kämmen zu heben oder vom Stuhl hochzukommen?','Sind Ihre Oberarme und Oberschenkel schwach, zum Beispiel beim Kämmen oder Aufstehen?']]],
bolge:[[
 ['Zieht der Schmerz in den Arm oder bis in die Finger?','Geht der Schmerz vom Nacken in den Arm hinunter?'],
 ['Tut es mehr weh, wenn Sie den Kopf drehen oder neigen?','Wird es bei Kopfbewegungen schlimmer?'],
 ['Sind Ihre Hände ungeschickter geworden, oder sind Sie unsicher auf den Beinen?','Fallen Ihnen feine Arbeiten mit den Händen schwerer, oder schwanken Sie beim Gehen?'],
 ['Fährt es Ihnen wie ein Stromschlag durch den Körper, wenn Sie das Kinn zur Brust nehmen?','Kribbelt es den Rücken hinunter, wenn Sie den Kopf nach vorn neigen?']],[
 ['Tut es weh, wenn Sie sich die Haare kämmen?','Haben Sie beim Kämmen oder Haarewaschen Schmerzen in der Schulter?'],
 ['Haben Sie Schmerzen, wenn Sie den Arm heben?','Schmerzt die Schulter, wenn Sie nach oben greifen?'],
 ['Kommen Sie mit der Hand hinter den Rücken?','Können Sie zum Beispiel einen BH schließen oder in die Gesäßtasche greifen?'],
 ['Können Sie nachts auf dieser Schulter schlafen?','Geht es, wenn Sie sich auf die schmerzhafte Seite legen?'],
 ['Fühlt es sich an, als würde die Schulter auskugeln?','Haben Sie Angst, dass die Schulter aus dem Gelenk rutscht?']],[
 ['Haben Sie Schmerzen beim Zugreifen oder Tragen?','Schmerzt es, wenn Sie zum Beispiel eine Tasche tragen oder etwas festhalten?'],
 ['Haben Sie Mühe, ein Glas aufzudrehen?','Bekommen Sie Flaschen oder Gläser schlecht auf?'],
 ['Sind der kleine Finger und der Ringfinger taub?','Kribbelt es im kleinen Finger und im Finger daneben?']],[
 ['Werden Ihre Hände nachts taub?','Wachen Sie nachts auf, weil Ihre Hände kribbeln oder taub sind?'],
 ['Hilft es, wenn Sie die Hände schütteln?','Geht das Kribbeln weg, wenn Sie die Hand bewegen oder schütteln?'],
 ['Welche Finger schlafen ein?','In welchen Fingern spüren Sie die Taubheit?'],
 ['Können Sie Dinge schlecht festhalten?','Haben Sie Mühe, etwas mit der Hand zu fassen?'],
 ['Schnappt ein Finger, wenn Sie ihn beugen oder strecken?','Bleibt ein Finger manchmal krumm und springt dann plötzlich auf?']],[
 ['Zieht der Schmerz ins Bein, bis unter das Knie?','Geht der Schmerz bis in den Unterschenkel oder den Fuß?'],
 ['Tut es mehr weh, wenn Sie husten oder niesen?','Schießt der Schmerz ein, wenn Sie husten, niesen oder pressen?'],
 ['Wann ist es schlimmer: im Sitzen oder im Stehen?','Macht Ihnen eher langes Sitzen oder langes Stehen zu schaffen?'],
 ['Lassen die Schmerzen nach, wenn Sie sich vorbeugen?','Geht es Ihnen besser, wenn Sie sich nach vorn lehnen, zum Beispiel auf einen Einkaufswagen?'],
 ['Wie weit kommen Sie zu Fuß, bevor Sie stehen bleiben müssen?','Wie viele Meter schaffen Sie am Stück?']],[
 ['Wo tut es weh: in der Leiste, außen an der Hüfte oder am Gesäß?','Können Sie mir zeigen, ob der Schmerz vorn in der Leiste, an der Seite oder hinten sitzt?'],
 ['Haben Sie Mühe, sich Strümpfe und Schuhe anzuziehen?','Kommen Sie beim Anziehen noch gut an Ihre Füße?'],
 ['Können Sie auf dieser Seite schlafen?','Geht es, wenn Sie sich auf die schmerzhafte Hüfte legen?'],
 ['Tut es weh, wenn Sie ins Auto einsteigen oder aussteigen?','Macht Ihnen das Ein- und Aussteigen beim Auto Schmerzen?'],
 ['Klickt oder hakt es in der Hüfte?','Haben Sie das Gefühl, dass in der Hüfte etwas einklemmt oder schnappt?']],[
 ['Tut das Knie beim Treppensteigen weh, eher beim Hochgehen oder beim Hinuntergehen?','Haben Sie auf der Treppe Schmerzen im Knie, nach oben oder nach unten?'],
 ['Können Sie sich gut hinhocken?','Haben Sie Mühe, in die Knie zu gehen?'],
 ['Klemmt das Knie manchmal, sodass Sie es nicht mehr strecken können?','Bleibt Ihr Knie manchmal hängen?'],
 ['Knickt Ihr Knie manchmal weg?','Fühlt sich das Knie unsicher an, als würde es Sie nicht halten?'],
 ['Wann wird das Knie dick?','Nach welcher Belastung schwillt das Knie an, und wie schnell?']],[
 ['Tun die ersten Schritte am Morgen weh?','Haben Sie Schmerzen, wenn Sie morgens aus dem Bett aufstehen und loslaufen?'],
 ['Tut es mehr weh, wenn Sie auf die Zehenspitzen gehen?','Nehmen die Schmerzen zu, wenn Sie sich auf die Zehen hochdrücken?'],
 ['Vertreten Sie sich oft den Fuß?','Knickt Ihr Fuß häufig nach außen weg?'],
 ['Wird es schlimmer, wenn Sie lange auf den Beinen sind?','Haben Sie nach langem Stehen mehr Beschwerden?']]],
islev:[[
 ['Wie lange können Sie am Stück gehen?','Schaffen Sie es noch bis zum Supermarkt oder zur Bushaltestelle?'],
 ['Kommen Sie Treppen hoch?','Schaffen Sie ein Stockwerk ohne Pause?'],
 ['Brauchen Sie beim Gehen eine Hilfe, zum Beispiel einen Stock oder einen Rollator?','Gehen Sie mit Stock oder Rollator?'],
 ['Kommen Sie ohne Hilfe vom Stuhl hoch?','Müssen Sie sich beim Aufstehen abstützen, oder hilft Ihnen jemand?']],[
 ['Kommen Sie beim Anziehen allein zurecht?','Brauchen Sie Hilfe beim An- und Ausziehen?'],
 ['Kommen Sie beim Waschen und Duschen allein zurecht?','Brauchen Sie Hilfe bei der Körperpflege?'],
 ['Kommen Sie allein auf die Toilette?','Brauchen Sie Hilfe beim Toilettengang?'],
 ['Können Sie allein essen und trinken?','Brauchen Sie Hilfe beim Essen, zum Beispiel beim Schneiden?']],[
 ['Was machen Sie beruflich?','Als was arbeiten Sie?'],
 ['Gehen Sie zurzeit arbeiten?','Schaffen Sie Ihre Arbeit noch, oder sind Sie krankgeschrieben?'],
 ['Müssen Sie bei der Arbeit schwere Sachen tragen?','Heben oder tragen Sie im Alltag schwere Lasten?'],
 ['Bei welchen Tätigkeiten im Beruf wird es schlimmer?','Was genau fällt Ihnen bei der Arbeit schwer?']],[
 ['Schaffen Sie den Haushalt allein?','Kommen Sie mit Putzen, Kochen und Einkaufen zurecht?'],
 ['Können Sie sich sportlich betätigen oder Gymnastik machen?','Schaffen Sie es, Sport oder Gymnastik zu machen?'],
 ['Können Sie noch das tun, was Ihnen Freude macht?','Mussten Sie ein Hobby wegen der Beschwerden aufgeben?'],
 ['Brauchen Sie im Alltag Hilfe von anderen?','Hilft Ihnen jemand zu Hause?']],[
 ['Kommen Sie allein vom Bett in den Stuhl?','Brauchen Sie Hilfe, wenn Sie sich vom Bett in den Rollstuhl setzen?'],
 ['Können Sie sich im Bett allein umdrehen?','Können Sie sich im Bett allein aufsetzen?'],
 ['Werden Ihre Muskeln manchmal steif oder verkrampfen sich von allein?','Stören Sie die Verkrampfungen, zum Beispiel beim Anziehen oder nachts?'],
 ['Haben Sie Probleme beim Wasserlassen oder mit dem Stuhlgang?','Können Sie Urin und Stuhl gut halten?'],
 ['Verschlucken Sie sich beim Essen oder Trinken?','Müssen Sie beim Trinken oft husten?'],
 ['Fällt Ihnen das Sprechen schwer?','Finden Sie manchmal die richtigen Wörter nicht?'],
 ['Sind Sie in letzter Zeit vergesslicher geworden?','Können Sie sich gut konzentrieren?'],
 ['Haben Sie wunde oder offene Stellen an der Haut, zum Beispiel am Gesäß oder an den Fersen?','Tut Ihnen beim Liegen oder Sitzen eine Stelle weh?'],
 ['Wer hilft Ihnen zu Hause?','Haben Sie Angehörige, die Sie unterstützen können?']]],
gecmis:[[
 ['Haben Sie Krankheiten, die schon länger bekannt sind, zum Beispiel Bluthochdruck oder Zucker?','Sind Sie wegen einer anderen Erkrankung in Behandlung?'],
 ['Hatten Sie früher Operationen oder Unfälle?','Lagen Sie schon einmal im Krankenhaus, wegen einer Operation oder eines Unfalls?'],
 ['Haben Sie Rheuma oder eine Nervenkrankheit?','Wurde bei Ihnen schon einmal Rheuma oder eine Erkrankung der Nerven festgestellt?'],
 ['Welche Tabletten nehmen Sie jeden Tag?','Haben Sie Ihren Medikamentenplan dabei?'],
 ['Nehmen Sie Kortison oder Mittel zur Blutverdünnung?','Bekommen Sie Kortison oder ein Mittel, das das Blut dünner macht?'],
 ['Vertragen Sie bestimmte Medikamente nicht?','Haben Sie auf ein Medikament schon einmal allergisch reagiert?']],[
 ['Hat jemand in Ihrer Familie Rheuma oder eine Muskel- oder Nervenkrankheit?','Sind bei Ihren Eltern oder Geschwistern ähnliche Erkrankungen bekannt?'],
 ['Sind Sie Raucher, und wie ist es mit Alkohol?','Rauchen Sie? Trinken Sie regelmäßig Alkohol?'],
 ['Wohnen Sie allein oder mit jemandem zusammen?','Wer lebt mit Ihnen im Haushalt?'],
 ['Müssen Sie zu Hause Treppen steigen?','Kommen Sie gut in Ihre Wohnung, oder gibt es Stufen und keinen Aufzug?']],[
 ['Haben Sie deswegen schon einmal einen Arzt aufgesucht?','Sind Sie wegen dieser Beschwerden schon in Behandlung gewesen?'],
 ['Was wurde bisher untersucht?','Wurden schon Röntgenbilder, ein MRT oder Blutuntersuchungen gemacht?'],
 ['Haben Sie schon Krankengymnastik, Spritzen oder eine Operation bekommen?','Was wurde bisher gemacht: Krankengymnastik, Spritzen, eine Operation?'],
 ['Was hat Ihnen bisher am besten geholfen?','Welche Behandlung hat etwas gebracht, und welche nicht?'],
 ['Haben Sie die Übungen zu Hause regelmäßig gemacht?','Sind Sie mit den Übungen zurechtgekommen, die man Ihnen gezeigt hat?']]]};

/** Soru anahtarı ("bolum.grup.sıra") → [alternatif 1, alternatif 2]; yoksa null. */
export const deAlt=k=>{const[b,g,i]=String(k).split('.');return ALT[b]?.[g]?.[i]||null};
export const DE_ALT=ALT;
