
"use client";

import { useLanguage } from "../context/LanguageContext";

export default function Onama() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  const history = isEnglish
    ? [
        `The idea of establishing a museum in Zrenjanin (formerly Veliki Bečkerek) was initiated by the city's intellectual community and representatives of the authorities of the former Torontal County at the end of 1902 and the beginning of 1903. At the proposal of the Torontal Hungarian Cultural Association, a decision was made to establish a county library and museum, and a special committee was formed for this purpose, headed by the then County Prefect, Dr. Lajos Delimarić. Citizens were invited to collect old vessels, weapons, tools, jewellery, old coins, paintings, archaeological objects and other items. Responsibility for these objects was entrusted to Antal Štrajtman, a drawing teacher at the grammar school in Veliki Bečkerek. After several years, during 1905 and 1906, the county authorities took full initiative regarding the opening of the Museum. However, when its establishment was about to be finalised, political changes, a lack of financial resources and the absence of suitable premises for the collected objects postponed the project. The Museum finally opened to the public in 1911, when its collection was housed in four rooms of the County Palace (today's City Hall). Responsibility for the collection was entrusted to Bogoljub Aleksić, the county archivist. The collection remained there under his supervision until the end of the First World War and the dissolution of the Austro-Hungarian Monarchy.`,
        `Between the two world wars, the Museum changed its locations and names several times. Until 1924, it was known as the Museum of Torontal County, after which it was renamed the City Museum. In 1919, it was moved from the former County Palace to the premises of the Piarist monastery, then briefly to two halls of the city grammar school. In 1924, it moved into new premises on the upper floor of the Veliki Bečkerek Casino. Four years later, in 1928, it was relocated once again, this time to a modest building behind the city theatre, where it remained until 1940. During this period, frequent relocations and a lack of financial resources meant that the Museum was closed to the public. In the early 1930s, efforts were made to revive its activities through the joint work of prominent intellectuals from Veliki Bečkerek (renamed Petrograd in 1934) and the Historical Society in Novi Sad. After lengthy negotiations and discussions, the Museum finally resumed its work in 1940 in the premises of the former city kindergarten, under the name Museum of the Danube Banovina. It continued operating during the German occupation of the Kingdom of Yugoslavia under the name Museum of the Banat District, but remained closed to the public, with most of its activities focused primarily on archaeological excavations. Shortly before the end of the occupation in 1944, it was moved once again, this time to a representative building at 4 Servo Mihalj Street, known as the Janković Palace, where it remained for the following two decades.`,
        `Soon after liberation, this building was designated by the Military Administration for Banat as a centre for collecting cultural heritage that had survived the war, particularly books and valuable antiquities. As a result, during the first post-war years, until 1946, the Museum was organisationally combined with the library into a single institution called the Petrograd City Library and Museum. For a time, the newly established city archive, founded in 1947, was also housed in the Janković Palace. The Petrograd Museum was the first museum in Vojvodina to open its doors to visitors after the war, on 7 May 1945, and to organise art exhibitions. The key figures in the Museum's revival were its first post-war manager, museum officer Miloš Kekez, and academic painter Vasa Pomorišac, who worked at the Museum as a restorer in 1945 and 1946.`,
        `According to the instructions of the Department of Education dated 2 November 1946, the Museum's research area covered what is today Central Banat. In 1949, the renowned scholar and museum expert, ethnologist Dr. Milenko Filipović, noted: "The City Museum in Zrenjanin is the largest museum of its kind in the entire People's Republic of Serbia. It has large premises and extensive collections." At that time, the Museum already had separate departments: Archaeology, Ethnology, Art and History, the latter including a numismatic collection. During the following period, throughout the 1950s and early 1960s, the Museum acquired professionally trained staff who took care of these collections.`,
        `In the mid-1960s, the Museum was evicted from the Janković Palace, as the building had been designated for demolition under the 1958 General Urban Plan. After leaving the building in 1964, the Museum was temporarily relocated to unsuitable premises belonging to Tehnoguma. In the autumn of 1966, it moved into the former Financial Palace, located in the very centre of the city, at today's Trg slobode, in Subotićeva Street, where it remains to this day. The building was constructed in 1893 in the Academic style (Neo-Renaissance), based on the designs of the renowned Budapest architect István Kiss.`,
      ]
    : [
        `Ideju za osnivanje muzeja u Zrenjaninu (nekadašnjem Velikom Bečkereku) inicirala je gradska inteligencija i predstavnici vlasti nekadašnje Torontalske županije krajem 1902. i početkom 1903. godine. Tada je na predlog Torontalskog mađarskog kulturnog udruženja doneta odluka o osnivanju županijske biblioteke i muzeja, a u tu svrhu je formiran poseban odbor na čelu sa tadašnjim velikim županom dr Lajošem Delimanićem. Građanstvu je upućen poziv da prikupljaju stare posude, oružje, oruđe, alat, nakit, stari novac, slike, arheološke predmete i drugo, a briga i staranje nad ovim predmetima povereni su Antalu Štrajtmanu, nastavniku crtanja u velikobečkerečkoj gimnaziji. Nakon par godina, županijske vlasti su tokom 1905/1906. godine u potpunosti preuzele inicijativu oko otvaranja Muzeja, da bi u trenutku kada je njegovo osnivanje trebalo konačno rešiti došlo do političkih promena koje su, uz nedostatak finansijskih sredstava i odgovarajućeg prostora za smeštaj prikupljenih predmeta, čitavu stvar odložile na još neko vreme. Muzej je konačno otvoren za publiku 1911. godine, kada je njegova zbirka smeštena u četiri prostorije Županijske palate (danas zgrada Gradske kuće). Briga o muzejskoj zbirci biva poverena Bogoljubu Aleksiću, županijskom arhivaru. Na tom mestu i pod Aleksićevim nadzorom će dočekati kraj Prvog svetskog rata i raspad Austrougarske monarhije.`,
        `Između dva rata Muzej je menjao svoje lokacije i nazive. Sve do 1924. godine je nosio ime Muzej Torontalske županije, da bi tada bio preimenovan u Gradski muzej. U međuvremenu je (1919) iz nekadašnje Županijske palate premešten u prostorije Pijarističkog samostana, zatim nakratko u dve dvorane gradske gimnazije, odakle je 1924. godine dobio nove prostorije na spratu velikobečkerečke kasine. Četiri godine kasnije (1928), ponovo je preseljen: ovoga puta u jednu skromnu zgradu iza gradskog pozorišta, gde će ostati sve do 1940. godine. U tom periodu je usled čestih seoba i nedostatka finansijskih sredstava bio zatvoren za publiku. Početkom tridesetih godina pokušana je obnova njegovog rada i to zajedničkim delovanjem istaknutih velikobečkerečkih (od 1934. petrogradskih) intelektualaca i Istorijskog društva u Novom Sadu. Nakon dugih pregovora i razmene mišljenja, Muzej je konačno proradio 1940. godine u prostorijama nekadašnjeg gradskog zabavišta, i to pod imenom Banatski muzej Dunavske banovine. Nastavio je da radi za vreme nemačke okupacije Kraljevine Jugoslavije pod nazivom Muzej okruga banatskog, ali je i tada bio zatvoren za javnost, a većina aktivnosti preusmerena je pretežno na arheološka iskopavanja. Pred sam kraj okupacije (1944) ponovo je preseljen, ovoga puta u reprezentativnu zgradu u Ulici Servo Mihalja br. 4 (tzv. Jankovićeva palata), gde će i ostati tokom naredne dve decenije.`,
        `Nedugo nakon oslobođenja, ovaj objekat će odlukom Vojne uprave za Banat postati centar za prikupljanje svog kulturnog nasleđa koje je preživelo rat, a ponajviše knjiga i vrednih starina; otuda je Muzej prvih posleratnih godina (sve do 1946) bio organizaciono spojen sa bibliotekom u jednu ustanovu, koja je nosila naziv Gradska biblioteka i muzej Petrovgrad. Jedno vreme se u Jankovićevoj palati zajedno sa njima nalazio i novoosnovani gradski arhiv (1947). Petrogradski muzej je bio prvi u Vojvodini koji je posle rata otvorio svoja vrata za posetioce (7. maja 1945) i priređivao likovne izložbe. Glavnu ulogu u oživljavanju Muzeja imali su prvi posleratni upravnik, referent za muzej Miloš Kekez i akademski slikar Vasa Pomorišac, koji je 1945/1946. bio angažovan u Muzeju na poslovima restauratora.`,
        `Prema uputstvu Odeljenja za prosvetu od 2. novembra 1946, Muzej u istraživačkom pogledu pokriva područje današnjeg srednjeg Banata. Poznati naučnik i poznavalac muzeologije, etnolog dr Milenko Filipović, zabeležio je 1949. godine: „Gradski muzej u Zrenjaninu je najveći muzej ove vrste u čitavoj NR Srbiji. On ima velike prostorije i u njima velike zbirke.“ Već u to vreme postojala su zasebna muzejska odeljenja: Arheološko, Etnološko, Umetničko i Istorijsko sa numizmatičkom zbirkom. U narednom periodu – tokom pedesetih i početkom šezdesetih godina – Muzej će dobiti školovan, stručan kadar koji će se brinuti o ovim zbirkama.`,
        `Sredinom šezdesetih godina, Muzej je iseljen iz Jankovićeve palate, budući da je ona bila predviđena za rušenje Generalnim urbanističkim planom iz 1958. godine. Nakon iseljenja (1964), Muzej je privremeno preseljen u nepodesne prostorije Tehnogume, da bi u jesen 1966. godine bio useljen u prostorije nekadašnje Finansijske palate, u samom centru grada, na današnjem Trgu slobode u Subotićevoj ulici, gde se i dan-danas nalazi. Ova zgrada je sagrađena 1893. u stilu akademizma (neorenesanse) i po zamislima uglednog peštanskog arhitekte Ištvana Kiša.`,
      ];

  const departments = isEnglish
    ? [
        "Natural History Department",
        "Archaeology Department",
        "History Department",
        "Ethnology Department",
        "Fine Arts Collection",
        "Applied Arts Collection",
      ]
    : [
        "Prirodnjačko odeljenje",
        "Arheološko odeljenje",
        "Istorijsko odeljenje",
        "Etnološko odeljenje",
        "Zbirka likovne umetnosti",
        "Zbirka primenjene umetnosti",
      ];

  const spaces = isEnglish
    ? ["Salon", "Small Salon", "Entrance Hall"]
    : ["Salon", "Mali salon", "Hol"];

  return (
    <main className="min-h-screen bg-[#f5f1e9] text-[#172b38]">
      <section className="bg-[#172b38] px-6 py-20 text-center text-white">
        <p className="text-xs tracking-[0.3em] text-[#d5ad69]">
          {isEnglish ? "NATIONAL MUSEUM OF ZRENJANIN" : "NARODNI MUZEJ ZRENJANIN"}
        </p>

        <h2 className="mt-5 font-serif text-5xl md:text-7xl">
          {isEnglish ? "About the museum" : "O muzeju"}
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-300">
          {isEnglish
            ? "More than a century of preserving, protecting and presenting the cultural heritage of Central Banat."
            : "Više od jednog veka očuvanja, zaštite i predstavljanja kulturnog nasleđa srednjeg Banata."}
        </p>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-16">
        <div className="border-l-4 border-[#c49a54] bg-white p-8 shadow-sm md:p-12">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#a77c3e]">
            01 · {isEnglish ? "MISSION" : "MISIJA"}
          </p>

          <h2 className="mt-4 font-serif text-3xl md:text-4xl">
            {isEnglish
              ? "Mission of the National Museum of Zrenjanin"
              : "Misija Narodnog muzeja Zrenjanin"}
          </h2>

          <p className="mt-7 text-lg leading-9 text-gray-700">
            {isEnglish
              ? "The mission of the National Museum of Zrenjanin is to preserve, protect, present and interpret the rich cultural heritage of Central Banat in the fields of natural history, archaeology, ethnology, art and history, as well as to provide continuous education and engage with the public."
              : "Misija Narodnog muzeja Zrenjanin je očuvanje, zaštita, prezentacija i interpretacija bogatog kulturnog nasleđa srednjeg Banata iz oblasti prirode, arheologije, etnologije, umetnosti i istorije, kao i kontinuirana edukacija i rad sa publikom."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 pb-16">
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#a77c3e]">
            02 · {isEnglish ? "HISTORY" : "ISTORIJAT"}
          </p>

          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            {isEnglish ? "More than a century of history" : "Više od jednog veka istorije"}
          </h2>
        </div>

        <div className="space-y-7">
          {history.map((paragraph, index) => (
            <article
              key={index}
              className="rounded-xl border border-[#e3dace] bg-white p-7 shadow-sm md:p-9"
            >
              <p className="text-base leading-8 text-gray-700">{paragraph}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#172b38] px-6 py-16 text-white">
        <div className="mx-auto max-w-[1100px]">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#d5ad69]">
            03 · {isEnglish ? "MUSEUM COLLECTIONS" : "MUZEJSKE ZBIRKE"}
          </p>

          <h2 className="mt-4 font-serif text-4xl">
            {isEnglish
              ? "The cultural heritage of Central Banat"
              : "Kulturno nasleđe srednjeg Banata"}
          </h2>

          <p className="mt-7 max-w-3xl text-lg leading-9 text-gray-300">
            {isEnglish
              ? "The National Museum of Zrenjanin is a complex-type local museum institution whose research activities cover the area of Central Banat. Through this organisational structure, the rich cultural heritage of the region, including natural history, archaeology, ethnology, art and history, is subject to systematic protection and professional study by specialists in all relevant fields. The Museum's numerous collections contain more than 49,000 objects."
              : "Zrenjaninski Narodni muzej spada u kategoriju muzejskih ustanova kompleksnog tipa, zavičajnog karaktera i svojim istraživačkim radom pokriva područje srednjeg Banata. Ovakvim načinom organizacije, bogato kulturno nasleđe ovog područja iz oblasti prirode, arheologije, etnologije, umetnosti i istorije došlo je u okvire sistematske zaštite i stručne obrade specijalizovane ustanove sa stručnjacima svih potrebnih profila. Unutar mnogobrojnih muzejskih zbirki smešteno je preko 49.000 predmeta."}
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {departments.map((item) => (
              <div key={item} className="border border-white/15 p-5">
                <span className="text-[#d5ad69]">✧</span>
                <h3 className="mt-2 font-serif text-xl">{item}</h3>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            <div className="border-t border-[#c49a54] pt-6">
              <p className="font-serif text-5xl text-[#d5ad69]">49,000+</p>
              <p className="mt-2 text-sm text-gray-300">
                {isEnglish ? "Objects in the collections" : "Predmeta u zbirkama"}
              </p>
            </div>

            <div className="border-t border-[#c49a54] pt-6">
              <p className="font-serif text-5xl text-[#d5ad69]">1,200 m²</p>
              <p className="mt-2 text-sm text-gray-300">
                {isEnglish ? "Permanent exhibition space" : "Prostor stalne postavke"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-16">
        <p className="text-xs font-semibold tracking-[0.25em] text-[#a77c3e]">
          04 · {isEnglish ? "PERMANENT EXHIBITION" : "STALNA POSTAVKA"}
        </p>

        <h2 className="mt-4 font-serif text-4xl">
          {isEnglish
            ? "Permanent exhibition and exhibition spaces"
            : "Stalna postavka i izložbeni prostori"}
        </h2>

        <p className="mt-7 text-lg leading-9 text-gray-700">
          {isEnglish
            ? "The Museum's permanent exhibition covers an area of 1,200 m². On the first floor, visitors can explore the art section of the permanent exhibition, which includes objects from the Fine Arts Collection and the Applied Arts Collection. The permanent exhibition on the second floor presents objects from the Natural History, Archaeology, History and Ethnology departments. In addition to the permanent exhibition, the collections are also presented through thematic exhibitions."
            : "Prostor stalne postavke Muzeja ima površinu od 1200 m². Na prvom spratu posetioci imaju priliku da pogledaju umetnički deo stalne postavke koji obuhvata predmete iz Zbirke likovne umetnosti i Zbirke primenjene umetnosti. Deo stalne postavke na drugom spratu Narodnog muzeja obuhvata predmete iz zbirki Prirodnjačkog, Arheološkog, Istorijskog i Etnološkog odeljenja. Osim u okviru stalne postavke, prezentacija zbirki se odvija i kroz tematske izložbe."}
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {spaces.map((space) => (
            <div
              key={space}
              className="border border-[#dfd3c2] bg-white p-7 text-center"
            >
              <span className="text-3xl text-[#b58b4d]">▣</span>
              <h3 className="mt-4 font-serif text-2xl">{space}</h3>
            </div>
          ))}
        </div>

        <p className="mt-8 text-base leading-8 text-gray-700">
          {isEnglish
            ? "The National Museum of Zrenjanin also has three exhibition spaces on the ground floor of the building: the Salon, the Small Salon and the Entrance Hall."
            : "Narodni muzej Zrenjanin raspolaže i sa tri izložbena prostora u prizemlju zgrade – to su Salon, Mali salon i Hol."}
        </p>
      </section>

      <footer className="bg-[#101e28] px-6 py-10 text-center text-white">
        <h2 className="font-serif text-2xl tracking-[0.2em]">MUSEION</h2>

        <p className="mt-3 text-xs tracking-widest text-[#c5a36b]">
          {isEnglish ? "NATIONAL MUSEUM OF ZRENJANIN" : "NARODNI MUZEJ ZRENJANIN"}
        </p>

        <a
          href="/"
          className="mt-6 inline-block text-sm text-gray-400 hover:text-white"
        >
          {isEnglish ? "← Back to home" : "← Povratak na početnu"}
        </a>

        <p className="mt-6 text-xs text-gray-500">
          {isEnglish
            ? "Digital exhibitions · All rights reserved"
            : "Digitalne izložbe · Sva prava zadržana"}
        </p>
      </footer>
    </main>
  );
}
