// Anamnez sorularının Almancası (#/anamnez, "DE" düğmesi ve Almanca vizite kipi). Sıra data/anamnez.js BOLUM > grup > s ile birebir aynıdır (test denetler).
// Kayıt: "Almanca cümle|kelime = Türkçesi". Kelime notunda "Fach:" hekim dilindeki karşılıktır (hasta diliyle sor, hekim diliyle sun).
// Hitap hep "Sie". Çeviriler genel klinik Almancadır; HEKİM / DİL KONTROLÜ BEKLİYOR.
const HAM={
basvuru:[[
 'Was führt Sie heute zu uns?|die Beschwerde = şikâyet (Fach: das Leitsymptom)',
 'Seit wann haben Sie diese Beschwerden?|seit wann = ne zamandan beri',
 'Welche Beschwerde stört Sie am meisten?|stören = rahatsız etmek',
 'Haben Sie darüber hinaus noch andere Beschwerden?|darüber hinaus = bunun dışında']],
socrates:[[
 'Wo genau haben Sie die Schmerzen? Können Sie mit einem Finger darauf zeigen?|zeigen auf = göstermek (Fach: die Lokalisation)',
 'Haben die Schmerzen plötzlich oder schleichend begonnen? Gab es einen Unfall oder eine Verletzung?|schleichend = yavaş yavaş, sinsi',
 'Sind die Schmerzen brennend, stechend, dumpf, elektrisierend oder pochend?|stechend = batıcı · dumpf = künt · pochend = zonklayıcı',
 'Strahlen die Schmerzen in eine andere Region aus? Bis wohin?|ausstrahlen = yayılmak (Fach: die Ausstrahlung)',
 'Haben Sie Taubheitsgefühle, eine Schwellung, eine Schwäche oder eine Steifigkeit?|das Taubheitsgefühl = uyuşma (Fach: die Hypästhesie)',
 'Sind die Schmerzen dauerhaft oder treten sie zeitweise auf? Sind sie morgens oder abends stärker?|dauerhaft = sürekli · zeitweise = aralıklı',
 'Welche Bewegung oder Haltung verstärkt die Schmerzen? Wodurch werden sie besser?|verstärken = artırmak · lindern = hafifletmek',
 'Wie stark sind Ihre Schmerzen auf einer Skala von 0 bis 10?|die Schmerzskala = ağrı ölçeği']],
mekanizma:[[
 'Nehmen die Schmerzen bei Bewegung zu?|zunehmen = artmak (Fach: der Belastungsschmerz)',
 'Werden die Schmerzen in Ruhe besser?|in Ruhe = istirahatte',
 'Fühlen Sie sich morgens nach dem Aufstehen steif?|die Morgensteifigkeit = sabah tutukluğu',
 'Wie viele Minuten hält die Morgensteifigkeit an?|anhalten = sürmek',
 'Wird es besser, wenn Sie sich bewegen?|die Besserung bei Bewegung = hareketle açılma',
 'Wachen Sie in der zweiten Nachthälfte wegen der Schmerzen auf?|die zweite Nachthälfte = gecenin ikinci yarısı',
 'Haben Sie ein elektrisierendes Gefühl, ein Brennen oder ein Kribbeln?|das Kribbeln = karıncalanma (Fach: die Parästhesie)',
 'Löst schon eine leichte Berührung Schmerzen aus?|die Berührung = dokunma (Fach: die Allodynie)']],
lokomotor:[[
 'Schwellen Ihre Gelenke an?|die Gelenkschwellung = eklem şişliği',
 'Kommt es zu einer Rötung oder Überwärmung?|die Überwärmung = sıcaklık artışı',
 'Sind Ihre Bewegungen eingeschränkt?|die Bewegungseinschränkung = hareket kısıtlılığı',
 'Bleibt Ihr Gelenk hängen oder blockiert es?|die Gelenkblockade = kilitlenme',
 'Haben Sie das Gefühl, dass das Gelenk nachgibt?|nachgeben = boşalmak (Fach: die Instabilität)',
 'Hören Sie bei der Bewegung Geräusche im Gelenk?|das Geräusch = ses (Fach: die Krepitation)',
 'Haben Sie Muskelkrämpfe oder unwillkürliche Muskelzuckungen?|der Krampf = kramp · unwillkürlich = istemsiz',
 'Haben Sie auch in anderen Gelenken Beschwerden?|das Gelenk, die Gelenke = eklem']],
noro:[[
 'Haben Sie Taubheitsgefühle oder ein Kribbeln?|taub = uyuşuk',
 'In welchem Bereich genau spüren Sie das?|spüren = hissetmek',
 'Haben Sie einen Kraftverlust im Arm oder im Bein?|der Kraftverlust = güç kaybı (Fach: die Parese)',
 'Fallen Ihnen Gegenstände aus der Hand?|der Gegenstand = eşya',
 'Bleiben Sie beim Gehen mit dem Fuß hängen?|hängen bleiben = takılmak',
 'Haben Sie Gleichgewichtsstörungen oder stürzen Sie?|das Gleichgewicht = denge · der Sturz = düşme',
 'Nehmen Ihre Beschwerden stetig zu?|fortschreitend = ilerleyici (Fach: progredient)'],[
 'Ich bleibe mit der Fußspitze am Boden hängen.|die Fußspitze = ayak ucu (Fach: die Fußheberschwäche)',
 'Ich kann nicht auf den Zehenspitzen gehen.|der Zehenspitzengang = parmak ucunda yürüme',
 'Ich kann meine Knöpfe nicht mehr zumachen.|der Knopf = düğme (Fach: die Feinmotorik)',
 'Ich komme die Treppe nicht mehr hoch.|die Treppe = merdiven',
 'Ich kann die Hand nicht über den Kopf heben.|heben = kaldırmak']],
bayrak:[[
 'Haben Sie ungewollt an Gewicht verloren?|der Gewichtsverlust = kilo kaybı',
 'Haben Sie Fieber oder Nachtschweiß?|der Nachtschweiß = gece terlemesi',
 'Hatten Sie schon einmal eine Krebserkrankung?|die Krebserkrankung = kanser (Fach: das Malignom)',
 'Hatten Sie vor Kurzem eine Infektion oder einen Eingriff?|der Eingriff = girişim',
 'Haben Sie zunehmende Schmerzen, die auch nachts und in Ruhe nicht nachlassen?|nachlassen = azalmak · der Ruheschmerz = istirahat ağrısı',
 'Ist Ihr Gelenk plötzlich heiß, geschwollen und schmerzhaft geworden?|geschwollen = şiş'],[
 'Sind Sie gestürzt oder hatten Sie einen Unfall?|der Unfall = kaza (Fach: das Trauma)',
 'Leiden Sie an Knochenschwund?|der Knochenschwund = kemik erimesi (Fach: die Osteoporose)',
 'Haben Sie über längere Zeit Kortison eingenommen?|einnehmen = (ilaç) kullanmak'],[
 'Können Sie seit Kurzem kein Wasser mehr lassen, oder verlieren Sie ungewollt Urin?|Wasser lassen = idrar yapmak (Fach: der Harnverhalt, die Inkontinenz)',
 'Hat sich bei der Kontrolle über den Stuhlgang etwas verändert?|der Stuhlgang = dışkılama',
 'Haben Sie ein Taubheitsgefühl am Gesäß oder im Genitalbereich?|das Gesäß = makat (Fach: die Reithosenanästhesie)',
 'Hat sich in letzter Zeit etwas an Ihrer Sexualfunktion verändert?|in letzter Zeit = son zamanlarda'],[
 'Haben Sie einen neu aufgetretenen oder zunehmenden Kraftverlust?|neu aufgetreten = yeni başlayan',
 'Hat sich Ihr Gang in letzter Zeit verschlechtert?|der Gang = yürüyüş (Fach: die Gangstörung)']],
romato:[[
 'Sind Ihre Hände morgens lange steif?|steif = tutuk',
 'Haben Sie Schuppenflechte?|die Schuppenflechte = sedef (Fach: die Psoriasis)',
 'Schwillt bei Ihnen ein ganzer Finger an?|der Wurstfinger = sosis parmak (Fach: die Daktylitis)',
 'Haben Sie Schmerzen an der Ferse?|die Ferse = topuk',
 'Hatten Sie ein schmerzhaft gerötetes Auge oder waren Sie lichtempfindlich?|lichtempfindlich = ışığa hassas (Fach: die Photophobie)',
 'Haben Sie lang anhaltenden Durchfall oder Blut im Stuhl?|der Durchfall = ishal (Fach: die Diarrhö)',
 'Haben Sie einen trockenen Mund und trockene Augen?|die Mundtrockenheit = ağız kuruluğu (Fach: die Sicca-Symptomatik)',
 'Werden Ihre Finger in der Kälte weiß und dann bläulich?|die Kälte = soğuk',
 'Haben Sie immer wieder wunde Stellen im Mund oder im Genitalbereich?|die wunde Stelle = yara (Fach: die Aphthe)',
 'Sind Sie sonnenempfindlich oder haben Sie einen Hautausschlag?|der Hautausschlag = döküntü (Fach: das Exanthem)',
 'Fällt es Ihnen schwer, sich die Haare zu kämmen oder von einem Stuhl aufzustehen?|schwerfallen = zor gelmek']],
bolge:[[
 'Strahlen die Schmerzen in den Arm oder in die Finger aus?|der Arm = kol',
 'Werden die Schmerzen stärker, wenn Sie den Nacken bewegen?|der Nacken = ense, boyun',
 'Haben Ihre Fingerfertigkeit oder Ihr Gleichgewicht nachgelassen?|die Fingerfertigkeit = el becerisi',
 'Spüren Sie ein elektrisierendes Gefühl, wenn Sie den Kopf nach vorn beugen?|beugen = eğmek (Fach: das Lhermitte-Zeichen)'],[
 'Haben Sie Schmerzen beim Haarekämmen?|kämmen = taramak',
 'Tut es weh, wenn Sie den Arm nach oben heben?|wehtun = ağrımak',
 'Können Sie die Hand auf den Rücken führen?|der Rücken = sırt (Fach: der Schürzengriff)',
 'Können Sie auf der schmerzhaften Schulter liegen?|die Schulter = omuz',
 'Haben Sie das Gefühl, dass die Schulter herausspringen könnte?|herausspringen = yerinden çıkmak (Fach: die Luxation)'],[
 'Tut es weh, wenn Sie etwas greifen oder tragen?|greifen = kavramak',
 'Fällt es Ihnen schwer, ein Schraubglas zu öffnen?|das Schraubglas = kapaklı kavanoz',
 'Haben Sie ein Taubheitsgefühl im Ringfinger und im kleinen Finger?|der Ringfinger = yüzük parmağı'],[
 'Schlafen Ihre Hände nachts ein?|einschlafen = (el, ayak) uyuşmak',
 'Wird es besser, wenn Sie die Hand ausschütteln?|ausschütteln = silkelemek',
 'Welche Finger werden taub?|der Daumen = başparmak · der Zeigefinger = işaret parmağı',
 'Fällt es Ihnen schwer, Gegenstände zu greifen?|der Faustschluss = yumruk yapma',
 'Bleibt ein Finger beim Beugen hängen?|der schnellende Finger = tetik parmak'],[
 'Strahlen die Schmerzen bis unter das Knie aus?|das Knie = diz',
 'Werden die Schmerzen beim Husten oder Niesen stärker?|husten = öksürmek · niesen = hapşırmak',
 'Werden die Schmerzen eher im Sitzen oder im Stehen stärker?|im Sitzen = otururken · im Stehen = ayakta',
 'Wird es besser, wenn Sie sich nach vorn beugen?|sich nach vorn beugen = öne eğilmek',
 'Wie weit können Sie gehen?|die Gehstrecke = yürüme mesafesi'],[
 'Sitzt der Schmerz in der Leiste, seitlich an der Hüfte oder hinten?|die Leiste = kasık',
 'Fällt es Ihnen schwer, Socken und Schuhe anzuziehen?|anziehen = giymek',
 'Können Sie auf der schmerzhaften Seite liegen?|die Seite = taraf',
 'Haben Sie Schmerzen beim Ein- und Aussteigen aus dem Auto?|einsteigen = binmek · aussteigen = inmek',
 'Spüren Sie in der Hüfte ein Hängenbleiben oder ein Klicken?|die Hüfte = kalça'],[
 'Haben Sie Schmerzen beim Treppensteigen, hinauf oder hinunter?|das Treppensteigen = merdiven çıkma',
 'Fällt es Ihnen schwer, in die Hocke zu gehen?|die Hocke = çömelme',
 'Blockiert Ihr Knie manchmal?|blockieren = kilitlenmek',
 'Haben Sie das Gefühl, dass das Knie nachgibt?|das Wegknicken = dizin boşalması',
 'Wann tritt die Schwellung auf?|auftreten = ortaya çıkmak (Fach: der Gelenkerguss)'],[
 'Haben Sie morgens bei den ersten Schritten Schmerzen?|der Anlaufschmerz = ilk adım ağrısı',
 'Werden die Schmerzen stärker, wenn Sie sich auf die Zehenspitzen stellen?|die Zehenspitze = ayak parmak ucu',
 'Knicken Sie häufig mit dem Fuß um?|umknicken = burkmak (Fach: das Supinationstrauma)',
 'Nehmen Ihre Beschwerden zu, wenn Sie lange stehen?|lange stehen = uzun süre ayakta durmak']],
islev:[[
 'Wie weit können Sie gehen?|die Gehstrecke = yürüme mesafesi',
 'Können Sie Treppen steigen?|Treppen steigen = merdiven çıkmak',
 'Benutzen Sie einen Gehstock oder einen Rollator?|der Gehstock = baston · der Rollator = yürüteç',
 'Können Sie allein von einem Stuhl aufstehen?|aufstehen = kalkmak'],[
 'Können Sie sich selbst anziehen?|sich anziehen = giyinmek',
 'Können Sie sich selbst waschen oder duschen?|die Körperpflege = öz bakım',
 'Können Sie selbstständig zur Toilette gehen?|selbstständig = bağımsız',
 'Können Sie selbstständig essen?|die Nahrungsaufnahme = yemek yeme'],[
 'Was sind Sie von Beruf?|der Beruf = meslek',
 'Können Sie weiterhin arbeiten?|arbeitsunfähig = çalışamaz durumda (AU)',
 'Müssen Sie schwer heben?|schwer heben = ağır kaldırmak',
 'Welche Bewegungen bei der Arbeit verstärken Ihre Beschwerden?|die Arbeit = iş'],[
 'Können Sie Ihren Haushalt selbst führen?|der Haushalt = ev işleri',
 'Können Sie Sport treiben oder Übungen machen?|die Übung = egzersiz',
 'Können Sie Ihren Hobbys weiter nachgehen?|nachgehen (+ Dativ) = sürdürmek',
 'Sind Sie auf die Hilfe anderer angewiesen?|angewiesen sein auf = muhtaç olmak'],[
 'der Transfer|das Umsetzen = yer değiştirme (yataktan sandalyeye)',
 'die Mobilität im Bett|sich umdrehen = dönmek',
 'die Spastik|die Spastik = spastisite',
 'die Blasen- und Darmfunktion|die Blase = mesane · der Darm = bağırsak',
 'das Schlucken|die Schluckstörung = yutma güçlüğü (Fach: die Dysphagie)',
 'das Sprechen|die Sprachstörung = konuşma bozukluğu (Fach: die Aphasie, die Dysarthrie)',
 'der kognitive Zustand|das Gedächtnis = bellek',
 'der Hautzustand|das Druckgeschwür = bası yarası (Fach: der Dekubitus)',
 'die Unterstützung durch Angehörige|die Angehörigen = yakınlar, bakım verenler']],
gecmis:[[
 'Welche chronischen Erkrankungen sind bei Ihnen bekannt?|die Vorerkrankung = bilinen hastalık',
 'Wurden Sie schon einmal operiert oder hatten Sie einen Unfall?|operiert werden = ameliyat olmak',
 'Haben Sie eine rheumatische oder neurologische Erkrankung?|die Erkrankung = hastalık',
 'Welche Medikamente nehmen Sie regelmäßig ein?|regelmäßig = düzenli (Fach: die Dauermedikation)',
 'Nehmen Sie Kortison oder Blutverdünner ein?|der Blutverdünner = kan sulandırıcı (Fach: das Antikoagulans)',
 'Haben Sie eine Medikamentenallergie?|die Unverträglichkeit = tahammülsüzlük'],[
 'Gibt es in Ihrer Familie rheumatische oder neuromuskuläre Erkrankungen?|die Familienanamnese = soygeçmiş',
 'Rauchen Sie oder trinken Sie Alkohol?|rauchen = sigara içmek (Fach: der Nikotinabusus)',
 'Mit wem leben Sie zusammen?|zusammenleben = birlikte yaşamak (Fach: die Sozialanamnese)',
 'Gibt es bei Ihnen zu Hause Treppen oder Probleme mit dem Zugang?|barrierefrei = engelsiz'],[
 'Waren Sie wegen dieser Beschwerden schon einmal beim Arzt?|beim Arzt sein = doktora gitmek',
 'Welche Untersuchungen wurden durchgeführt?|die Untersuchung = tetkik, muayene',
 'Hatten Sie Physiotherapie, Spritzen oder eine Operation?|die Spritze = iğne (Fach: die Injektion)',
 'Welche Behandlung hat Ihnen wie gut geholfen?|die Behandlung = tedavi',
 'Konnten Sie die verordneten Übungen regelmäßig durchführen?|verordnen = (hekimin) yazması, önermesi']]};

/** Soru anahtarı ("bolum.grup.sıra") → {de, soz}; karşılığı yoksa null. */
export const de=k=>{const[b,g,i]=String(k).split('.'),r=HAM[b]?.[g]?.[i];if(!r)return null;const[d,s='']=r.split('|');return{de:d,soz:s}};
export const DE_HAM=HAM,DE_SAY=Object.values(HAM).flat(2).length;
/** SOCRATES harflerinin Almanca adı (data/anamnez.js HARF sırası). */
export const HARF_DE=['Lokalisation','Beginn','Charakter','Ausstrahlung','Begleitsymptome','Zeitlicher Verlauf','Verstärkende / lindernde Faktoren','Stärke'];
