import { drillReviews } from './drill-review.js';

const topics = [
['Kelas kata','Parts of speech','Tentukan fungsi kata dari posisinya dalam kalimat. Satu keluarga kata bisa memiliki bentuk nomina, verba, adjektiva, dan adverbia.',`The inspectors questioned the ___ of the device.|reliability|reliably|reliable|rely
The council plans to ___ the old public market.|modernize|modernity|modern|modernly
The ___ of the samples took three full days.|analysis|analyze|analytical|analytically
The new database allows staff to locate documents more ___.|efficiently|efficiency|efficient|efficientest
[The museum] conducted [a thorough] [investigate] [into the theft].|C|investigation
[The sudden] [disappear] of the lake's fish [prompted] [a regional survey].|B|disappearance
[The author] [clarity] the distinction [between] the two terms [in the introduction].|B|clarifies
[The project] led to [the gradual] [expand] of the collection [over several years].|C|expansion`],
['Kata benda','Nouns','Bedakan nomina yang bisa dihitung dan yang menyatakan massa atau gagasan. Periksa penanda jumlah dan bentuk jamak tak beraturan.',`The archive acquired three handwritten ___ from the nineteenth century.|diaries|diary|diarys|diaryes
The survey team recorded several rare ___ on the island.|species|specieses|speciess|specie's
The training guide provides ___ on handling fragile objects.|useful advice|a useful advice|several advices|many advice
The clinic recorded ___ cases this year than it did last year.|fewer|less|few|little
[The researchers] gathered [many informations] [from interviews] [with local residents].|B|a great deal of information
The [two woman] [interviewed] by the reporter [had witnessed] [the entire event].|A|two women
[The shipment] contained [six box] of [ceramic tiles] [from the workshop].|B|six boxes
[The laboratory] purchased [three new equipments] [for analyzing] [soil samples].|B|three new pieces of equipment`],
['Kata ganti','Pronouns','Cari rujukan kata ganti dan periksa fungsinya sebagai subjek, objek, kepemilikan, atau penghubung klausa.',`The two volunteers introduced ___ before the orientation began.|themselves|theirselves|themself|they
The population of the coastal city exceeds ___ of the inland capital.|that|those|them|these
The curator consulted the specialist ___ had restored the painting.|who|whom|whose|where
The botanist ___ field notes were recovered later identified a new species.|whose|whom|which|who
[The director] handed the revised schedule [to] [she] [before the meeting].|C|her
[The city] upgraded [it's] flood barriers [after] the river [overflowed].|B|its
[The red folders] [on the front desk] are [our] and should [remain there].|C|ours
[Those specimen] [from the southern coast] [are stored] [in a separate cabinet].|A|Those specimens`],
['Kata kerja','Verbs','Bedakan verba utama dan kata kerja bantu. Periksa bentuk dasar, bentuk lampau, past participle, dan pelengkap yang dituntut verba.',`The experiment had already ___ by the time the observer arrived.|begun|began|begin|beginning
The missing files were ___ during a routine inspection.|found|find|finding|finds
The foundation agreed ___ the survey for another year.|to fund|funded|funds|to funding
The technician made the machine ___ at a lower speed.|operate|to operate|operates|operating
The committee [has] [wrote] a new policy [for handling] [confidential records].|B|written
[The lecture] [did not] [began] until the lights [were repaired].|C|begin
[The team] avoided [to disturb] the nesting birds [by taking] [a longer route].|B|disturbing
[A preliminary report] [was] [send] [to the director].|C|sent`],
['Tenses','Verb tenses','Tentukan waktu acuan sebelum memilih bentuk verba. Perhatikan apakah peristiwa selesai, masih berlangsung, atau mendahului peristiwa lain.',`The observatory ___ nightly in summer when conditions permit.|opens|has opened yesterday|opening|open
In 2014, the institute ___ a center for climate research.|established|has established|establishing|establish
Since the restoration began, volunteers ___ more than two thousand pages.|have scanned|scan yesterday|had scan|scanning
By next April, the survey team ___ every bridge in the province.|will have inspected|inspected|has inspected|will have inspect
When the power failed, [the engineers] [was testing] the alarm system [in] [the main building].|B|were testing
Before the first visitors arrived, [the staff] had already [putting] [all the maps] [on the walls].|B|put
[At the moment], an intern [is organize] the survey files [into] [separate folders].|B|is organizing
Tomorrow [the museum] [will extends] [its opening hours] [for a special lecture].|B|will extend`],
['Kata sifat','Adjectives','Periksa kata yang diterangkan. Adjektiva dapat mendahului nomina atau melengkapi linking verb seperti seem dan remain.',`The revised map is ___ than the one issued last year.|more accurate|most accurate|more accurately|accuracy
Of all the proposed routes through the valley, the first was the ___.|shortest|shorter|most short|shortness
The results seemed ___ given the small number of observations.|unreliable|unreliably|unreliability|unrely
The archive occupies a ___ building near the river.|three-story|three-stories|three story's|third-stories
[The specimens] remained [remarkably] [stability] [throughout the experiment].|C|stable
[The students] were [interesting] in [the details] [of the design].|B|interested
[The report] contains [several] [usefully] examples [of native plants].|C|useful
[This material] [is] [more lighter] [than the original].|C|lighter`],
['Kata keterangan','Adverbs','Cari apa yang diterangkan oleh adverbia. Letaknya bergantung pada fungsi, misalnya frekuensi, cara, derajat, tempat, atau waktu.',`The new instrument measures rainfall ___ than its predecessor does.|more precisely|more precise|precisest|precision
The consultant ___ reviews the records before meeting the client.|usually|usual|usualness|more usual
The delay was ___ unexpected because the forecast had been clear.|completely|complete|completion|completed
The equipment arrived ___ enough for the morning session.|early|earliness|earliest|more early
[The assistant] recorded the readings [accurate] [before] [leaving the room].|B|accurately
[The samples] were [extreme] cold when they [arrived] [at the laboratory].|B|extremely
The new pump [operates] [more efficient] than [the old one] [under pressure].|B|more efficiently
[The guide] spoke [quiet] [so as not to disturb] [the nesting birds].|B|quietly`],
['Preposisi','Prepositions','Periksa objek preposisi, waktu, tempat, dan pasangan kata tetap seperti responsible for atau depend on.',`The transfer of the specimens depends ___ the approval of the curator.|on|at|by|with
___ the first week of April, the team worked from a temporary office.|During|At|Since|On
Samples must be submitted ___ noon on Friday at the latest.|by|since|from|of
The crew succeeded ___ repairing the bridge before the storm.|in|on|at|to
[The results] [differ] [with] those reported [in the earlier study].|C|from
[The lab] is responsible [of] [storing] the samples [at a constant temperature].|B|for
Between [2012] [to] 2016, [the population] [doubled].|B|and
[The technician] divided the mixture [into] four portions and [distributed] them [between of] the volunteers.|D|among`],
['Kata hubung','Conjunctions','Periksa apakah bagian setelah penghubung adalah klausa atau frasa. Cocokkan hubungan makna dan pasangan seperti either … or.',`___ the storm had damaged the road, the researchers reached the site on foot.|Although|Despite|During|In spite of
The board will either approve the proposal ___ return it for revision.|or|nor|and|but also
The survey was repeated ___ several responses were incomplete.|because|because of|due to|despite
The harbor remained closed ___ engineers could finish examining the seawall.|until|during|by|throughout
Although [the task] [was difficult], [but the team] [finished on time].|C|the team
[The project] will [require] both additional funding [as well as] [a larger team].|C|and
The tour [was canceled] [because] a [power] failure [in the exhibition hall].|B|because of
Neither [the advance copies] [or] the digital files [were ready] [before noon].|B|nor`],
['Kata sandang','Articles','A dan an mengikuti bunyi awal kata berikutnya. Gunakan the saat rujukan bisa dikenali. Noun jamak atau tak terhitung yang bersifat umum sering tanpa artikel.',`The research group borrowed ___ ultrasonic device from a neighboring laboratory.|an|a|much|many
The workshop is run by ___ university that specializes in conservation.|a|an|many|several
The village has two wells. ___ older well is still in use.|The|Much|Those|A few
In general, ___ is essential for the survival of most plants.|water|a water|waters|many water
[The chair] called [a emergency meeting] [just after] [the announcement].|B|an emergency meeting
[The students] waited for [a hour] [outside] [the lecture hall].|B|an hour
[The telescope] was adjusted to [capture] an image of [a Moon], Earth's sole natural satellite, [after sunset].|C|the Moon
[The analyst] found [an useful reference] [in a handbook] [on regional geology].|B|a useful reference`],
['Modals','Modal verbs','Setelah modal seperti can, should, atau must, gunakan verba dasar. Untuk dugaan masa lampau, periksa pola modal + have + past participle.',`The new insulation can ___ heat loss during the winter.|reduce|reduces|reduced|to reduce
The committee might ___ the deadline if the repairs take longer than expected.|extend|extends|extended|to extend
The missing manuscript may have ___ in transit.|been damaged|be damaged|being damaged|damaging
To enter the clean room, all visitors ___ wear protective clothing under the safety rules.|must|might possibly|do|are
[The warden] said that visitors [could] [entered] [through the rear gate].|C|enter
[The batteries] should [have arrive] [before the team] [left].|B|have arrived
[The museum] ought [replace] [the damaged signs] [before reopening].|B|to replace
[Under the regulations], participants [must not] [to share] [their access codes].|C|share`],
['Aturan grammar umum','General grammar','Cari inti subjek dan verba utama, lalu periksa bentuk be, do-support, negasi, paralelisme, dan tanda baca.',`The list of recommended books ___ on the department website.|appears|appear|appearing|to appear
___ the new lift stop on every floor?|Does|Do|Is|Has
The assistants ___ allowed to handle the original photographs.|are not|do not|does not|is not
The software sorts the records, checks for duplicates, and ___ a summary.|creates|creating|to create|create
[The findings] from the recent surveys [indicates] that visitor numbers [are increasing] [each year].|B|indicate
[The coordinator] [does not] [reviews] the applications [on Fridays].|C|review
[Until next week], I [is] responsible for [checking] the display [each morning].|B|am
[The samples,] [were labeled] [by the assistant] [before storage].|A|The samples`],
];

const letters = 'ABCD';

export const curriculum = topics.map(([title, english, rule, bank], topicIndex) => ({
  id: topicIndex + 1, title, english, rule,
  items: bank.split('\n').map((row, i) => {
    const [prompt, ...fields] = row.split('|');
    const id = `drill-${topicIndex + 1}-${i + 1}`;
    const { analysis, reasons } = drillReviews[topicIndex][i];
    if (i < 4) {
      const [key, ...options] = fields;
      const [keyReason, ...rationales] = reasons;
      const answer = (topicIndex + i * 3) % 4;
      options.splice(answer, 0, key);
      rationales.splice(answer, 0, keyReason);
      return { id, type: 'completion', prompt, options, answer, correction: prompt.replace('___', key), analysis, rationales };
    }
    const [letter, replacement] = fields;
    const options = [...prompt.matchAll(/\[([^\]]+)\]/g)].map(match => match[1]);
    const sentenceParts = prompt.split(/\[[^\]]+\]/);
    const answer = letters.indexOf(letter);
    const correction = sentenceParts.reduce((line, part, index) =>
      line + part + ((index === answer ? replacement : options[index]) ?? ''), '');
    return { id, type: 'error', options, sentenceParts, answer, correction, analysis, rationales: reasons };
  }),
}));
