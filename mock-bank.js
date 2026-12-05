// Original simulation forms adapted from the local Jalur 677 course.
const sections = [];

function formCompletions(pool, rows) {
  for (const row of rows.trim().split('\n')) {
    const [topic, level, sentence, key, d1, d2, d3, rule, reasons] = row.split('|');
    sections.push({ pool, stage: 7, subskill: topic, difficulty: Number(level), rule, reasons: reasons.split(';'), data: [sentence, key, d1, d2, d3].join('|'), kind: 'completion' });
  }
}

function formIdentifications(pool, rows) {
  for (const row of rows.trim().split('\n')) {
    const [topic, level, marked, letter, replacement, reasons] = row.split('|');
    const rule = reasons.split(';')[letter.charCodeAt(0) - 65] + '.';
    sections.push({ pool, stage: 7, subskill: topic, difficulty: Number(level), rule, data: [marked, letter, replacement, reasons].join('|'), kind: 'error' });
  }
}

formCompletions('A', `
agreement|2|The cabinet beneath the stairs ___ two shelves.|contains|contain|containing|to contain|Inti subjek cabinet berbentuk tunggal dan memerlukan verba finit contains.|Bentuk plural tidak cocok dengan cabinet;Bentuk -ing perlu auxiliary;Infinitif tidak berfungsi sebagai verba utama
word-forms|2|The technicians placed the instrument on the table ___.|gently|gentle|gentleness|gentling|Cara menempatkan alat diterangkan oleh adverb gently.|Gentle merupakan adjective;Gentleness merupakan nomina;Gentling adalah bentuk verba
clauses|3|A carpenter ___ specializes in old houses restored the porch.|who|whose|whom|which|Klausa relatif memerlukan subjek yang merujuk pada carpenter, seorang manusia.|Whose menunjukkan kepemilikan dan perlu nomina;Whom berfungsi sebagai objek;Which tidak merujuk pada orang di sini
passive|3|Before the exhibition opened, the labels ___ by two editors.|were checked|checked|was checked|were checking|Labels menerima tindakan memeriksa dan berbentuk plural. Peristiwa terjadi di masa lampau.|Bentuk ini menjadikan labels pelaku;Was tidak mengikuti subjek plural;Were checking merupakan progresif aktif
connectors|3|___ the thick insulation, the room felt cold at night.|Despite|Although|Even though|Whereas|Thick insulation merupakan frasa nomina yang dapat mengikuti despite. Makna utamanya berlawanan dengan dugaan.|Although meminta klausa;Even though meminta klausa;Whereas meminta klausa pembanding
tense|3|By the time the bus reached the terminal yesterday, the snow ___ entirely.|had stopped|has stopped|is stopping|will have stopped|Berhentinya salju terjadi sebelum bus tiba, sehingga past perfect sesuai dengan titik acuan lampau.|Has stopped bertumpu pada saat ini;Is stopping merupakan present progressive;Will have stopped membutuhkan titik acuan mendatang
noun-forms|2|The council issued ___ useful guide to starting a community garden.|a|an|several|much|Useful diawali bunyi konsonan /y/. Guide merupakan satu nomina yang dapat dihitung.|An cocok sebelum bunyi vokal;Several perlu nomina plural;Much tidak menentukan satu guide
parallelism|4|The manual explains how to set the timer, ___ the screen, and replace the battery.|clean|cleaning|cleaned|to cleaning|Clean, set, dan replace berbagi how to yang sama.|Cleaning berupa gerund;Cleaned berupa past atau past participle;To cleaning tidak cocok dengan pola infinitif
comparison|3|The handles on the new cabinets are shorter than ___ on the old cabinets.|those|that|it|what|Those berdiri untuk the handles, sebuah rujukan jamak yang dibandingkan.|That menggantikan rujukan tunggal;It berbentuk tunggal, sedangkan pembandingnya the handles yang jamak;What tidak dapat menggantikan nomina jamak tertentu di konstruksi ini
verb-patterns|3|To protect extremely fragile pages, the librarian postponed ___ the oldest ledger.|scanning|to scan|scan|scanned|Postpone diikuti bentuk gerund ketika objeknya merupakan suatu aktivitas.|Postpone tidak mengambil infinitif to scan di sini;Scan berbentuk dasar, sedangkan postpone membutuhkan bentuk -ing untuk menyebut aktivitas yang ditunda;Scanned berupa bentuk lampau atau past participle
inversion|4|Not until the spare lens arrived ___ a clear image.|could they obtain|they could obtain|could obtain they|they obtaining|Not until memicu inversi pada klausa utama. Modal could ditempatkan sebelum they.|Urutan biasa tidak cukup setelah not until di awal;Subjek tidak diletakkan setelah verba leksikal obtain;Opsi ini tidak memiliki verba finit
conditional|4|Had the seal broken during transport, the container ___ unsafe to open.|would have been|will be|had been|is being|Had the seal broken setara dengan if the seal had broken. Hasil hipotetis masa lampau memakai would have been.|Will be merujuk pada masa depan;Had been sesuai bentuk syarat, bukan hasilnya;Is being merujuk pada keadaan kini
subjunctive|4|The committee requested that the revised instructions ___ before the event.|be circulated|are circulated|were circulated|to be circulated|Request menyampaikan permintaan. That-clause menggunakan bentuk dasar be dalam bahasa Inggris Amerika formal.|Are menunjukkan present biasa;Were menunjukkan past biasa;To be tidak mengisi predikat pada that-clause ini
reduced-clauses|4|The sketches ___ from the damaged notebook became part of the exhibition.|recovered|recovering|were recovering|were recovered|Became sudah mengisi slot verba utama. Recovered memadatkan which were recovered dan bersifat pasif.|Recovering menyiratkan sketches memulihkan sesuatu;Were recovering juga aktif dan menambah verba finit;Were recovered menambah verba finit tanpa penghubung
embedded-clause|5|The staff knew where the new signs belonged but could not determine ___ the missing signs had been taken.|to which room|which room to|to what room did|what room had|Pertanyaan tersisip mengedepankan frasa to which room dan mempertahankan urutan subjek + verba pada the missing signs had been taken.|To tertinggal sebelum subjek, bukan setelah verba yang mengambil pelengkapnya;Did membawa inversi pertanyaan langsung;Had menduplikasi kata bantu yang sudah muncul
`);

formIdentifications('A', `
be-do|2|Those red markers [is] [in the tray] [beside] [the map].|A|are|Is tidak sejalan dengan subjek plural;In the tray menyatakan lokasi;Beside memperjelas posisi relatif;The map menjadi objek preposisi
noun-forms|2|[Each of] [the four windows] [has] [two handle].|D|two handles|Each of memilih satu dari kelompok;The four windows adalah nomina plural setelah of;Has cocok dengan inti each;Two memerlukan nomina plural handles
word-forms|2|[The runner] [stopped] [abrupt] [at the corner].|C|abruptly|The runner menjadi subjek;Stopped berperan sebagai verba lampau;Cara berhenti membutuhkan adverb abruptly;At the corner menandai lokasi
agreement|3|[A collection] of [early recordings] [are kept] [at the library].|C|is kept|A collection merupakan inti subjek tunggal;Early recordings menjadi pelengkap of;Auxiliary pasif harus mengikuti collection;At the library menandai lokasi penyimpanan
tense|2|[Yesterday] [a guide] [greets] [our group] at the aquarium.|C|greeted|Yesterday menetapkan waktu lampau;A guide merupakan subjek;Penanda yesterday meminta simple past;Our group adalah objek greet
connectors|3|[Despite] [the trail was muddy], the race [finished] [on schedule].|A|Although|Despite tidak mengambil klausa dengan subjek dan verba;The trail was muddy sudah membentuk klausa;Finished merupakan verba lampau;On schedule menerangkan ketepatan waktu
clauses|3|The volunteers [which] [collected] [the broken tiles] [wore thick gloves].|A|who|Which tidak merujuk pada volunteers yang merupakan orang;Collected mengisi predikat relatif;The broken tiles menjadi objek collected;Wore thick gloves adalah predikat utama
passive|3|The clock [was repair] [by a jeweler] [after the shop closed] [on Thursday].|A|was repaired|Pasif memakai be dan past participle repaired;By a jeweler mengungkap pelaku;After the shop closed adalah klausa waktu;On Thursday menentukan hari
comparison|3|The lakes [north of town] are [deeper] [than] [that in the valley].|D|those in the valley|North of town menerangkan lakes;Deeper merupakan bentuk komparatif;Than mengawali pembanding;Lakes jamak sehingga rujukannya those
verb-patterns|3|[During the tour], visitors [avoided] [to touch] [the freshly painted doors].|C|touching|During the tour merupakan frasa waktu;Avoided mengisi posisi verba utama;Avoid menerima gerund untuk aktivitas;The freshly painted doors menjadi objek
parallelism|4|The guide spent [the morning] [answering questions], [checking tickets], and [to lead a tour].|D|leading a tour|The morning adalah rentang waktu sesudah spent;Answering memulai deret gerund;Checking sejajar dengan answering;Unsur terakhir harus berupa gerund berbentuk leading
prepositions|3|The receptionist [apologized] [for the delay] and [offered] a voucher [at each visitor].|D|to each visitor|Apologized mengungkap tindakan pertama;For the delay menerangkan alasan permintaan maaf;Offered mengungkap tindakan kedua;Penerima tawaran mengikuti to
articles|2|[She found] [an handwritten note] [inside] [the wooden box].|B|a handwritten note|She found membentuk klausa utama;Handwritten diawali bunyi konsonan /h/;Inside menandai posisi dalam;The wooden box merupakan lokasi spesifik
reduced-clauses|4|The tablets [using in the demonstration] [belonged] [to the class] [next door].|A|used in the demonstration|Tablets digunakan oleh orang, sehingga reduksi relatif bersifat pasif;Belonged merupakan verba utama;To the class cocok dengan belong to;Next door menerangkan lokasi kelas
inversion|4|[Only then] [the librarian realized] [that a second copy] [was missing].|B|did the librarian realize|Only then memicu inversi pada klausa utama;Tempatkan did sebelum the librarian dan gunakan realize;That membuka klausa isi;Was missing merupakan predikat klausa isi
conditional|4|If the clerk [had read] the notice, she [will have known] [about the closure] [before leaving].|B|would have known|Had read membentuk syarat tidak nyata di masa lalu;Hasil yang tidak terjadi memakai would have known;About the closure menerangkan hal yang diketahui;Before leaving memberikan urutan
subjunctive|4|The manager [asked] that each driver [reports] to the [main office] [by noon].|B|report|Asked menyatakan permintaan;That-clause permintaan memakai dasar report dalam bahasa formal Amerika;Main office merupakan nomina lokasi;By noon memberi tenggat
embedded-clause|4|The survey [asked] [how long had the families lived] [near the new park] [before the road opened].|B|how long the families had lived|Asked memperkenalkan pertanyaan tersisip;Pertanyaan tersisip memakai urutan subjek diikuti verba;Near the new park memberi lokasi;Before the road opened menetapkan acuan lampau
modifiers|4|[Fitted with two brass locks], [the museum visitors] [were visible] [from the ticket desk].|B|the front doors|Fitted with two brass locks menerangkan benda yang dipasangi kunci;Posisi subjek harus ditempati benda yang dipasangi kunci;Were visible mengikuti subjek jamak;From the ticket desk memberi sudut pandang
word-forms|3|The garden [looked] [surprisingly] [healthily] after [a dry summer].|C|healthy|Looked berfungsi sebagai linking verb;Surprisingly menerangkan adjective healthy;Sesudah linking verb diperlukan adjective yang menggambarkan garden;A dry summer menunjukkan keadaan musim
agreement|5|The [total number] of [late deliveries], [together with the reasons recorded], [were displayed] on one page.|D|was displayed|The total number adalah inti subjek tunggal;Late deliveries bagian dari pelengkap of;Together with tidak mengubah inti subjek;Auxiliary pasif harus singular
pronouns|3|Although [my two bicycles] [look new], [its rear wheels] [need oil].|C|their rear wheels|My two bicycles menyatakan rujukan plural;Look cocok dengan bicycles;Kepemilikan plural memakai their;Need cocok dengan wheels
parallelism|5|[After the conservator reviews the notes], she [chooses the pigments], [mixes a sample], and [will recording the result].|D|records the result|Klausa waktu menerangkan urutan;Chooses memulai deret verba finit;Mixes sejajar dengan chooses;Setelah and diperlukan records, verba finit sejajar
clauses|5|[The donors], several of [who] [had never met] the staff, [joined the tour].|B|whom|The donors adalah rujukan klausa relatif;Setelah of diperlukan bentuk objek whom;Had never met mendahului joined secara waktu;Joined the tour merupakan predikat utama
connectors|5|[Neither the heat] [or] [the dust] [damaged] the film during storage.|B|nor|Neither membuka pasangan konjungsi korelatif;Nor melengkapi pola neither … nor;The dust merupakan unsur kedua yang sejajar;Damaged mempunyai fungsi verba finit
`);

formCompletions('B', `
noun-forms|2|The volunteers took only ___ photographs before the battery failed.|a few|a little|much|less|Photographs berbentuk plural terhitung dan only a few menunjukkan jumlah kecil.|A little dipakai dengan nomina tak terhitung;Much juga mengukur jumlah tak terhitung;Less tidak sesuai penentu untuk plural photographs
agreement|2|One of the bicycles beside the stairs ___ a loose chain.|has|have|having|to have|One adalah inti tunggal dan has menjadi verba utama.|Have tidak mengikuti inti singular orang ketiga;Having memerlukan rangka predikat tambahan;To have tidak mengisi verba finit
word-forms|2|The new assistant gave a surprisingly ___ explanation of the procedure.|clear|clearly|clarity|clarify|Explanation perlu adjective. Surprisingly dapat menerangkan adjective clear.|Clearly adalah adverbia yang dapat menerangkan tindakan, tetapi di sini yang dijelaskan ialah nomina explanation;Clarity menamai kejelasan dan tidak membentuk frasa a surprisingly clarity explanation;Clarify adalah verba, sementara predikat kalimat sudah diisi gave
tense|3|By the time the instructor returned, the students ___ their materials away.|had put|have put|are putting|will put|Tindakan put mendahului titik acuan lampau returned.|Have put membutuhkan acuan kini;Are putting menunjukkan proses kini;Will put mengarah ke masa depan
clauses|3|The woman from ___ we rented the room supplied clean towels.|whom|who|whose|where|Sesudah preposisi from gunakan bentuk objek whom untuk orang.|Who lazim sebagai subjek dan preposisi formal sudah diletakkan di depan;Whose menyatakan kepemilikan tanpa nomina di sini;Where tidak mewakili orang sebagai objek from
connectors|3|___ the path was steep, the group was able to complete the walk.|Although|Despite|Because of|In spite of|The path was steep merupakan klausa dan hasilnya melawan dugaan.|Despite meminta frasa seperti despite the steep path, sedangkan the path was steep sudah berupa klausa;Because of meminta frasa dan memberi sebab;In spite of juga meminta frasa
passive|3|Every form that arrives this month ___ by two members of staff before a decision is made.|is reviewed|are reviewed|reviews|reviewing|Intinya every form, satu formulir setiap kali. Form menerima tindakan review.|Are tidak sesuai singular;Reviews menjadikan form pelaku;Reviewing bukan verba finit
comparison|3|The population of the coastal district is smaller than ___ of the northern district.|that|those|they|what|That mewakili satu population dan memberi perbandingan setara.|Those mewakili rujukan plural;They berbentuk subjek plural;What tidak menggantikan nomina definit tunggal di konstruksi ini
verb-patterns|3|The carpenter volunteered ___ the loose panel after class.|to fix|fixing|fixed|fix|Volunteer memakai to + kata kerja dasar untuk kegiatan yang ditawarkan.|Fixing tidak menjadi pelengkap verba volunteer di sini;Fixed berupa bentuk lampau atau participle;Fix kehilangan penanda to
parallelism|4|The guidelines ask visitors to switch off their phones, ___ their voices, and leave food outside.|lower|lowering|lowered|to lowering|Switch, lower, dan leave berbagi to yang sama sebagai daftar kegiatan.|Lowering memutus rangka infinitif;Lowered bukan bentuk dasar;To lowering bukan bentuk infinitif
reduced-clauses|4|The buses ___ by a transit dispatcher during the festival followed a shortened route.|rerouted|rerouting|were rerouted|were rerouting|Followed merupakan verba utama. Rerouted mereduksi klausa pasif yang menjelaskan buses.|Rerouting menyiratkan buses mengalihkan sesuatu;Were rerouted menghasilkan predikat finit kedua;Were rerouting menambah predikat aktif kedua
inversion|4|At no point in the meeting ___ to postpone the vote.|did the members agree|the members agreed|did the members agreed|did agree the members|At no point di depan memicu auxiliary did sebelum subjek, lalu bentuk dasar agree.|Urutan biasa tidak sesuai pembatas awal;Did diikuti agree, bukan agreed;Subjek ditempatkan sebelum verba leksikal agree
conditional|4|If the greenhouse roof had blocked more sunlight, the seedlings ___ more slowly during the trial.|would have grown|will be grown|had grown|were growing|Kondisi tidak nyata lampau memakai had blocked. Hasilnya memakai would have grown.|Will be grown berupa pasif mendatang;Had grown cocok pada bagian syarat;Were growing adalah deskripsi proses lampau biasa
subjunctive|4|The technician advised that no photographs ___ until the ink had dried.|be taken|were take|are taking|to be taken|Setelah permintaan formal advised, gunakan bentuk dasar be. Photographs menerima tindakan dari fotografer.|Were take memakai bentuk dasar setelah were, padahal bentuk pasif memerlukan past participle;Are taking menyatakan progresif aktif;To be taken tidak mengisi predikat that-clause
embedded-clause|5|The form asks for the name of the colleague ___ the lender plans to contact if the application is delayed.|whom|whose|where|which|The lender menjadi subjek plans. Posisi kosong setelah contact membutuhkan objek manusia, sehingga whom tepat.|Whose membutuhkan nomina berikut sebagai penanda kepemilikan;Where menunjuk lokasi, bukan objek contact;Which tidak menunjuk orang dalam klausa ini
`);

formIdentifications('B', `
noun-forms|2|Every [visitors] [received] [a map] [at the entrance].|A|visitor|Every mengharuskan nomina terhitung tunggal;Received adalah verba lampau;A map adalah objek tunggal;At the entrance menerangkan lokasi
be-do|2|[Does Maria] [works] [at the desk] [on Fridays]?|B|work|Does cocok dengan subjek Maria;Sesudah does diperlukan bentuk dasar work;At the desk memberi lokasi;On Fridays memberi jadwal berulang
tense|2|[Two months] [ago], [the park] [closes] its footbridge for repairs.|D|closed|Two months menetapkan rentang waktu;Ago menempatkan peristiwa di masa lampau;The park merupakan subjek;Verba harus memakai simple past closed
word-forms|2|[The technician] [handled] [the wet photographs] [careful].|D|carefully|The technician adalah subjek kalimat;Handled merupakan verba lampau;The wet photographs adalah objek;Cara menangani membutuhkan adverb carefully
articles|2|The assistant chose [a] [unmarked envelope] [rather than] [a padded bag].|A|an|Unmarked diawali bunyi vokal;Unmarked menerangkan envelope;Rather than mengawali alternatif;Padded diawali bunyi konsonan
agreement|3|[The cover] of [the largest notebook] [have] [an unusual texture].|C|has|Cover merupakan inti subjek tunggal;The largest notebook menerangkan cover dalam frasa of;Have harus mengikuti inti singular cover;An unusual texture menjadi objek verba
passive|3|The candles [were make] [by the students] [during] [the winter workshop].|A|were made|Bentuk pasif memerlukan past participle made;By the students menunjukkan pelaku;During mengawali kurun waktu;The winter workshop dapat menjadi keterangan waktu
clauses|3|[This morning], [the person] at [the reception desk] [whose] spoke to our group left early.|D|who|This morning memberi keterangan waktu;The person merujuk pada pelaku manusia;The reception desk adalah objek at;Klausa relatif memerlukan subjek who tanpa nomina kepemilikan
connectors|3|[Although] the delay, [the patrol] [reached] [the shelter] before sunset.|A|Despite|The delay adalah frasa nomina sehingga memakai despite;The patrol adalah subjek;Reached mengisi predikat lampau;The shelter merupakan objek reached
verb-patterns|3|[The engineer] [considered] [to replace] [the two damaged switches].|C|replacing|The engineer adalah inti subjek;Considered menjadi verba lampau;Consider membutuhkan bentuk -ing sebagai nama tindakan;The two damaged switches menjadi objek replace
comparison|3|The cost [of maintaining this lift] [is lower] than [those] [of maintaining the old one].|C|that|Frasa of menentukan biaya yang dimaksud;Is lower mengikuti cost tunggal;Cost tunggal harus digantikan dengan that;Of maintaining the old one menentukan pembanding
pronouns|3|[The twins] [completed] [the assignment] [by herself].|D|by themselves|The twins menunjuk dua orang;Completed adalah verba lampau;The assignment adalah objek langsung;Frasa by themselves mengacu kembali pada subjek plural the twins
prepositions|3|[The explanation] [on the website] [deals] [at] the effects of late planting.|D|with|The explanation menjadi subjek;On the website menjelaskan lokasi penjelasan;Deals menjadi verba utama tunggal;Untuk makna membahas, gunakan deal with
word-forms|3|[Our tutor] [gave] [a patience explanation] [of the rule].|C|a patient explanation|Our tutor menjadi subjek;Gave berfungsi sebagai predikat utama;Explanation membutuhkan adjective patient;Of the rule menerangkan isi penjelasan
reduced-clauses|4|The bicycle [repairing by the shop] [last week] [belongs] [to my neighbor].|A|repaired by the shop|Bicycle menerima tindakan repair dan membutuhkan past participle;Last week menunjukkan waktu perbaikan;Belongs cocok dengan bicycle;To my neighbor sesuai dengan belong to
parallelism|4|[The technician] spent the afternoon [checking the lights], [testing the alarm], and [to replace the lock].|D|replacing the lock|The technician adalah subjek;Checking memulai deret bentuk -ing setelah spent;Testing sejajar dengan checking;Unsur ketiga juga harus berbentuk -ing
passive|4|[The pair] of test tubes, [along with the supporting diagram], [have been moved] [to a secure cabinet].|C|has been moved|The pair adalah inti tunggal;Along with memberi keterangan tambahan;Have harus diganti dengan has untuk pair;To a secure cabinet menandai tujuan
inversion|4|[Only after the doors closed] [we noticed] [that the lights] [were still on].|B|did we notice|Pembatas waktu di depan memicu inversi pada klausa utama;Letakkan did sebelum we dan gunakan bentuk dasar notice;That membuka klausa isi;Were cocok dengan lights
conditional|4|The camera [will have survived] the fall if [its case] [had been] [on the table].|A|would have survived|Hasil pengandaian lampau memakai would have survived;Its case adalah subjek syarat;Had been sesuai dengan syarat lampau tidak nyata;On the table menyatakan lokasi
subjunctive|4|The inspector [recommended] that the owner [replaces] the [front steps] [before winter].|B|replace|Recommended menyampaikan saran formal;That-clause saran memakai bentuk dasar replace;Front steps merupakan objek replace;Before winter memberi batas waktu
embedded-clause|4|[The visitors] asked [what time did the tour begin] [after the opening talk] [ended].|B|what time the tour began|The visitors adalah subjek;Pertanyaan tersisip meniadakan did dan memakai urutan tour began;After menandai waktu lampau;Ended menyediakan predikat klausa waktu
parallelism|5|[Having checked the meter], the researcher [opened the valve], [recorded the time], and [was leave the room].|D|left the room|Having checked mengacu pada researcher dan mendahului deret utama;Opened memulai deret simple past;Recorded meneruskan deret;Unsur terakhir memerlukan left agar bentuknya sejajar
clauses|5|The notes, [some of who] [were difficult to read], [remained] [at the station].|A|some of which|Klausa relatif bukan manusia memakai which sesudah of;Were mengacu pada some of the notes;Remained adalah predikat utama;At the station memberi lokasi
agreement|5|After [the discussion] of the estimates, [the number of extra chairs] needed for the two halls [were changed] [from twelve to twenty].|C|was changed|The discussion menjadi objek after dan tidak menentukan verba utama;The number adalah inti subjek;Auxiliary mengikuti number tunggal;From twelve to twenty mengungkap perubahan angka
connectors|5|[Either the register] [and] [the backup copy] [will contain] a record of the exchange.|B|or|Either mengawali pasangan pilihan;Konjungsi yang melengkapi either ialah or;The backup copy adalah unsur kedua;Will contain menjadi verba finit
`);

formCompletions('C', `
word-forms|2|The farmer ___ packed the eggs to prevent cracks during the trip.|securely|secure|security|secured|Securely adalah adverb yang menggambarkan cara menata telur.|Secure berfungsi sebagai adjective atau verba;Security adalah nomina;Secured tidak menerangkan cara packed
noun-forms|2|The architect requested ___ equipment for the new studio.|some|a few|an|many|Equipment merupakan nomina tak terhitung. Some dapat menandai jumlah yang tidak ditentukan.|A few meminta nomina plural terhitung;An meminta nomina tunggal terhitung;Many meminta nomina plural terhitung
agreement|2|The price of the two bags ___ a cleaning fee.|includes|include|including|to include|Price merupakan inti tunggal dengan verba finit includes.|Include tidak sesuai dengan inti singular;Including tidak mengisi verba utama tanpa auxiliary;To include tidak berfungsi sebagai verba utama
clauses|3|The station ___ we first met no longer serves overnight trains.|where|which|whose|whom|Where mengisi keterangan tempat pada we first met.|Which tidak mengisi keterangan tempat tanpa preposisi di pola ini;Whose menandai kepemilikan;Whom merujuk objek yang berupa orang
tense|3|Before the curator discovered the leak last week, water ___ part of the wooden floor.|had damaged|has damaging|will damage|is damaging|Kerusakan mendahului peristiwa yang sudah selesai di masa lampau. Had damaged menyatakan urutan itu.|Has harus diikuti past participle, bukan damaging;Will damage mengarah ke masa depan;Is damaging mengarah ke peristiwa yang berlangsung sekarang
connectors|3|The volunteers moved the program indoors ___ the high winds.|because of|although|because|whereas|The high winds adalah frasa nomina yang menjelaskan sebab. Gunakan because of.|Although memerlukan klausa dan hubungan kontras;Because memerlukan klausa dengan subjek dan verba;Whereas memerlukan klausa pembanding
passive|3|Before any seeds were planted, the pots ___ by a laboratory assistant.|were cleaned|cleaned|was cleaned|are cleaning|Pots jamak dan menerima tindakan. Were cleaned sesuai dengan waktu lampau dari were planted.|Cleaned tanpa be menjadikan pots pelaku;Was meminta subjek tunggal;Are cleaning adalah present progresif aktif
comparison|3|The capacity of the first reservoir is considerably lower than ___ of the second.|that|those|it is|they|That menggantikan nomina singular capacity agar kedua waduk dibandingkan menurut ukuran yang sama.|Those membutuhkan rujukan plural;It is tidak dapat langsung diikuti of the second sebagai pengganti capacity;They adalah pronomina subjek plural
verb-patterns|3|Without looking at the address, the driver agreed ___ the package before noon.|to deliver|delivering|deliver|delivered|Agree diikuti to + bentuk dasar ketika mengambil pelengkap berupa tindakan.|Delivering bukan pelengkap yang tepat sesudah agreed dalam kalimat ini;Deliver tidak membawa to;Delivered tidak menjadi pelengkap tindakan di posisi ini
parallelism|4|The report describes how to sharpen the blades, ___ the handles, and test the springs.|tighten|tightening|tightened|to tightening|Tiga bentuk dasar berbagi pengantar how to. Tighten mengikuti sharpen dan sejajar dengan test.|Tightening merusak rangka infinitif;Tightened merupakan bentuk lampau atau participle;To tightening bukan infinitif
reduced-clauses|4|The tile fragments ___ beneath the doorway were taken to a laboratory.|found|finding|were found|were finding|Were taken sudah menjadi verba utama. Found memadatkan which were found dan menunjukkan tindakan yang dialami fragments.|Finding memberi fragments peran aktif;Were found menjadi predikat finit kedua tanpa penghubung;Were finding membentuk klausa aktif tambahan
inversion|4|Only after the river level fell ___ the true extent of the damage.|could the team assess|the team could assess|could assess the team|the team assessing|Pembatas awal memicu inversi pada klausa utama, dengan could sebelum subjek.|Urutan biasa tidak memenuhi inversi;Assess tidak boleh mendahului subjek dalam posisi ini;Assessing dalam bentuk -ing tidak mengisi predikat finit
conditional|4|Had the archive digitized those records earlier, the students ___ the originals during their visit last year.|would not have needed|had not needed|will not need|do not need|Had the archive digitized menyatakan kondisi lampau tidak nyata. Hasilnya berbentuk would have + past participle.|Had not needed sesuai pola syarat, bukan hasil pengandaian;Will not need mengarah ke masa depan;Do not need merupakan present
subjunctive|4|The policy stipulates that every temporary employee ___ a safety card before entering the laboratory.|receive|received|receiving|to receive|Stipulates menetapkan persyaratan. Dalam konstruksi that yang formal ini, pilihan yang dimaksud adalah bentuk dasar receive.|Received mengubah isi persyaratan menjadi pernyataan lampau;Receiving tidak mengisi verba finit;To receive bukan bentuk yang dipakai setelah subjek pada that-clause ini
embedded-clause|5|No one on the panel could explain ___ the proposed entrance had been placed, because that detail was missing from the map.|at which point|at whose point did|which point to|at which point had|Pertanyaan tersisip menempatkan at which point di awal dan mempertahankan susunan the proposed entrance had been placed.|Did memberi inversi pertanyaan langsung dan whose menambah relasi kepemilikan;To tertinggal pada posisi yang tidak tepat;Had muncul dua kali jika disisipkan di depan
`);

formIdentifications('C', `
articles|2|[The guide] discovered [an] [yellowed calendar] [in the lower drawer].|B|a|The guide menjadi subjek;Yellowed diawali bunyi konsonan /y/ sehingga pakai a;Yellowed menerangkan calendar;In the lower drawer memberi lokasi
be-do|2|My two neighbors [is] [at the station] [with] [their children].|A|are|Is perlu berubah menjadi are untuk subjek jamak;At the station memberi lokasi;With mengawali keterangan tentang pihak yang ikut;Their children menjadi objek with
tense|2|Last September, the workshop [moves] [into] [a larger building] [near the harbor].|A|moved|Last September meminta simple past moved;Into menandai perpindahan masuk;A larger building adalah lokasi yang dituju;Near the harbor menerangkan lokasi
noun-forms|2|[The village] [installed] [three light] [along the trail].|C|three lights|The village menjadi subjek;Installed merupakan verba lampau;Three membutuhkan nomina jamak lights;Along the trail menerangkan lokasi
word-forms|2|The new organizers worded the announcement [clear] [so that] [everyone] [understood it].|A|clearly|Gunakan adverb clearly untuk menerangkan cara menulisnya;So that mengawali klausa tujuan;Everyone menjadi subjek klausa tujuan;Understood it merupakan predikat klausa tujuan
agreement|3|[The pages] [of the notebook] [was stained] [with blue ink].|C|were stained|The pages merupakan inti subjek plural;Of the notebook menjadi frasa penjelas;Auxiliary pasif harus mengikuti pages;With blue ink mengungkap jenis noda
connectors|3|The crew packed the tools [because] [the warning] [about] [the storm].|A|because of|The warning merupakan frasa nomina sehingga butuh because of;The warning menjadi inti alasan;About menghubungkan warning dengan topiknya;The storm merupakan objek about
passive|3|Many of the old records [were finding] [in a metal cabinet] [during] [the renovation].|A|were found|Records menerima tindakan sehingga membutuhkan were found;In a metal cabinet memberi lokasi;During memperkenalkan periode;The renovation merupakan objek during
comparison|3|[The color] of the replacement tile [is lighter] than [those] [of the original tile].|C|that|The color menunjuk satu kualitas yang dibandingkan;Is lighter cocok dengan color;Color memerlukan pengganti singular that;Of the original tile menentukan objek pembanding
verb-patterns|3|[Before the talk], they [decided] [sharing] [a shorter example].|C|to share|Before the talk menunjukkan waktu;Decided menjadi verba finit;Decide menerima to + bentuk dasar untuk suatu tindakan;A shorter example menjadi objek share
clauses|3|After [a live broadcast] [at the theater], [the actor] [where] played the doctor signed autographs.|D|who|A live broadcast menjadi objek after;At the theater menerangkan lokasi;The actor adalah nomina manusia yang diterangkan;Who menjadi subjek klausa yang bukan keterangan tempat
pronouns|3|[The teams] agreed [to bring] [its own first-aid kits] [to the match].|C|their own first-aid kits|The teams adalah rujukan plural;To bring menjadi pelengkap agreed;Kepemilikan plural memakai their;To the match memberikan tujuan
comparison|3|The road [through the park] [is more narrow than] [that through the village] and [more shorter as well].|D|shorter as well|Through the park menerangkan road;More narrow adalah bentuk komparatif yang dapat dipakai;That menggantikan road;Shorter sudah komparatif sehingga tidak memerlukan more
reduced-clauses|4|The curtain [hanging] [above the stage] [were bought] [for an earlier production].|C|was bought|Hanging menerangkan curtain yang terpasang;Above the stage memberi lokasi;Curtain merupakan subjek tunggal sehingga pasif memakai was;For an earlier production menyatakan tujuan pembelian
prepositions|3|[On Saturday] [we] [listened] [at] the guide’s instructions before the hike.|D|to|On Saturday menyatakan waktu;We adalah subjek;Listened mengisi verba utama;Objek yang disimak sebagai pesan mengikuti listen to
parallelism|4|[One goal] of the program [is] [to train new guides] and [expanding the archive].|D|to expand the archive|One goal menjadi inti singular;Is cocok dengan one goal;To train memulai pasangan yang menerangkan goal;Unsur kedua perlu infinitif sejajar
modifiers|4|[Assembled from spare lumber], [the repair workers] [stood] [beside the loading dock].|B|the wooden shelves|Assembled from spare lumber menerangkan barang yang dirakit;Subjek harus berupa benda yang dirakit, bukan orang yang merakit;Stood adalah verba finit yang dapat mengungkapkan posisi benda;Beside the loading dock menyatakan lokasi
subjunctive|4|[To keep the room safe], [the staff] [requested] that the equipment [was removed] before the next class began.|D|be removed|To keep the room safe menyatakan tujuan;The staff merupakan subjek klausa utama;Requested menyampaikan permintaan;Permintaan formal mengambil bentuk dasar pasif be removed
conditional|4|If the keys [had stayed] in the drawer, the porter [will not have needed] [a spare set] [this morning].|B|would not have needed|Had stayed menyatakan syarat lampau yang tidak terwujud;Hasil yang dibayangkan memakai would not have needed;A spare set menjadi objek needed;This morning memberi bingkai waktu
inversion|4|[Under no circumstances] [visitors should leave] [their bags] [in the emergency exit].|B|should visitors leave|Pembatas di depan memicu inversi;Modal should ditempatkan sebelum subjek visitors;Their bags menjadi objek leave;In memperkenalkan area yang dilarang
parallelism|5|[The field guide], which [contains three maps], [describes five trails], compares their lengths, and [to explain seasonal closures].|D|explains seasonal closures|The field guide adalah inti singular;Contains mengisi slot klausa relatif;Describes memulai deret verba finit;Explains melanjutkan bentuk finit singular yang sama
agreement|5|[The list of chemicals], [as well as the instructions] for the two devices, [appear] [on the first page].|C|appears|The list adalah inti singular;As well as menambah informasi tanpa mengubah inti;Present simple untuk list memakai appears;On the first page menandai lokasi
embedded-clause|4|[The head librarian] [explained] [why had the entrance been closed] [during the renovation].|C|why the entrance had been closed|The head librarian menjadi subjek;Explained meminta isi penjelasan;Klausa pertanyaan tersisip memakai urutan the entrance had been closed;During the renovation menjelaskan waktu
clauses|5|[The panels], [each of them was painted by hand], [were carried] [up the stairs].|B|each of which was painted by hand|The panels menjadi rujukan klausa tambahan;Each of which membentuk klausa relatif sehingga sambungan setelah koma benar;Were carried mengisi predikat utama pasif;Up the stairs menjelaskan arah
connectors|5|[Both the manager] [or] [the technician] [have read] the maintenance report.|B|and|Both mengawali dua unsur sejajar;Both berpasangan dengan and, bukan or;The technician merupakan unsur kedua;Have mengikuti subjek gabungan plural
`);

const labels = ['A', 'B', 'C', 'D'];
const formAnswerOrder = {
  A: [2, 0, 3, 1, 0, 2, 1, 3, 2, 1, 3, 0, 3, 0, 1],
  B: [1, 3, 2, 1, 2, 0, 3, 2, 0, 3, 1, 0, 1, 3, 2],
  C: [3, 0, 1, 2, 3, 1, 2, 0, 2, 0, 3, 1, 0, 2, 3]
};
const difficultyReasons = [
  '',
  'Satu petunjuk eksplisit pada kalimat sederhana.',
  'Satu aturan utama dengan keterangan atau pilihan bentuk yang perlu dibedakan.',
  'Bentuk pilihan berdekatan. Petunjuk struktur atau makna harus dihubungkan dengan posisi kosong.',
  'Frasa sisipan atau pola bertingkat memperjauh petunjuk dari bagian yang harus diputuskan.',
  'Dua hubungan sintaksis perlu diperiksa agar pilihan yang tampak gramatikal dapat dibedakan.'
];

function completionItem(row, base, block, index) {
  const [sentence, key, first, second, third, explanation = block.rule, ...itemReasons] = row.split('|');
  const distractors = [first, second, third];
  const order = formAnswerOrder[block.pool];
  const answer = order[index % order.length];
  const options = [...distractors];
  options.splice(answer, 0, key);
  const rawReasons = itemReasons.length ? itemReasons : block.reasons;
  const rationales = distractors.map((_, i) => rawReasons[i] ?? rawReasons.at(-1));
  const correction = sentence.replace('___', key);
  rationales.splice(answer, 0, `“${key}” menyelesaikan pola. ${explanation}`);
  return { ...base, prompt: sentence, options, answer, correction, rationales, evidence: correction, explanation };
}

function identificationItem(row, base, block) {
  const [marked, letter, replacement, reasons] = row.split('|');
  const segments = [...marked.matchAll(/\[([^\]]+)\]/g)].map(match => match[1]);
  const sentenceParts = marked.split(/\[[^\]]+\]/);
  const answer = labels.indexOf(letter);
  const rationale = reasons.split(';');
  const cleanSentence = (spans) => sentenceParts.reduce((sentence, part, i) => sentence + part + (spans[i] ?? ''), '');
  const corrected = segments.map((span, i) => i === answer ? replacement : span);
  return {
    ...base,
    prompt: cleanSentence(segments),
    segments,
    sentenceParts,
    options: segments,
    answer,
    correction: cleanSentence(corrected),
    rationales: rationale.map((reason, i) => i === answer ? `${reason}. Ganti dengan “${replacement}”.` : `${reason}. Bentuk ini dapat dipertahankan.`),
    evidence: segments[answer],
    evidenceIndex: answer,
    explanation: `${block.rule} Pada kalimat ini, ganti “${segments[answer]}” dengan “${replacement}”.`
  };
}

const pools = new Map();
export const items = sections.flatMap((block) => block.data.trim().split('\n').map((row) => {
  const counter = pools.get(block.pool) ?? 0;
  pools.set(block.pool, counter + 1);
  const base = {
    id: `s-${block.pool.toLowerCase()}-${String(counter + 1).padStart(3, '0')}`,
    skill: 'structure',
    stage: block.stage,
    topic: block.subskill,
    difficulty: block.difficulty,
    difficultyReason: difficultyReasons[block.difficulty],
    type: block.kind,
    set: block.pool
  };
  return block.kind === 'completion' ? completionItem(row, base, block, counter) : identificationItem(row, base, block);
}));
