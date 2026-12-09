
const history = [
  `Ideju za osnivanje muzeja u Zrenjaninu (nekadašnjem Velikom Bečkereku) inicirala je gradska inteligencija i predstavnici vlasti nekadašnje Torontalske županije krajem 1902. i početkom 1903. godine. Tada je na predlog Torontalskog mađarskog kulturnog udruženja doneta odluka o osnivanju županijske biblioteke i muzeja, a u tu svrhu je formiran poseban odbor na čelu sa tadašnjim velikim županom dr Lajošem Delimanićem. Građanstvu je upućen poziv da prikupljaju stare posude, oružje, oruđe, alat, nakit, stari novac, slike, arheološke predmete i drugo, a briga i staranje nad ovim predmetima povereni su Antalu Štrajtmanu, nastavniku crtanja u velikobečkerečkoj gimnaziji. Nakon par godina, županijske vlasti su tokom 1905/1906. godine u potpunosti preuzele inicijativu oko otvaranja Muzeja, da bi u trenutku kada je njegovo osnivanje trebalo konačno rešiti došlo do političkih promena koje su, uz nedostatak finansijskih sredstava i odgovarajućeg prostora za smeštaj prikupljenih predmeta, čitavu stvar odložile na još neko vreme. Muzej je konačno otvoren za publiku 1911. godine, kada je njegova zbirka smeštena u četiri prostorije Županijske palate (danas zgrada Gradske kuće). Briga o muzejskoj zbirci biva poverena Bogoljubu Aleksiću, županijskom arhivaru. Na tom mestu i pod Aleksićevim nadzorom će dočekati kraj Prvog svetskog rata i raspad Austrougarske monarhije.`,
  `Između dva rata Muzej je menjao svoje lokacije i nazive. Sve do 1924. godine je nosio ime Muzej Torontalske županije, da bi tada bio preimenovan u Gradski muzej. U međuvremenu je (1919) iz nekadašnje Županijske palate premešten u prostorije Pijarističkog samostana, zatim nakratko u dve dvorane gradske gimnazije, odakle je 1924. godine dobio nove prostorije na spratu velikobečkerečke kasine. Četiri godine kasnije (1928), ponovo je preseljen: ovoga puta u jednu skromnu zgradu iza gradskog pozorišta, gde će ostati sve do 1940. godine. U tom periodu je usled čestih seoba i nedostatka finansijskih sredstava bio zatvoren za publiku. Početkom tridesetih godina pokušana je obnova njegovog rada i to zajedničkim delovanjem istaknutih velikobečkerečkih (od 1934. petrogradskih) intelektualaca i Istorijskog društva u Novom Sadu. Nakon dugih pregovora i razmene mišljenja, Muzej je konačno proradio 1940. godine u prostorijama nekadašnjeg gradskog zabavišta, i to pod imenom Banatski muzej Dunavske banovine. Nastavio je da radi za vreme nemačke okupacije Kraljevine Jugoslavije pod nazivom Muzej okruga banatskog, ali je i tada bio zatvoren za javnost, a većina aktivnosti preusmerena je pretežno na arheološka iskopavanja. Pred sam kraj okupacije (1944) ponovo je preseljen, ovoga puta u reprezentativnu zgradu u Ulici Servo Mihalja br. 4 (tzv. Jankovićeva palata), gde će i ostati tokom naredne dve decenije.`,
  `Nedugo nakon oslobođenja, ovaj objekat će odlukom Vojne uprave za Banat postati centar za prikupljanje svog kulturnog nasleđa koje je preživelo rat, a ponajviše knjiga i vrednih starina; otuda je Muzej prvih posleratnih godina (sve do 1946) bio organizaciono spojen sa bibliotekom u jednu ustanovu, koja je nosila naziv Gradska biblioteka i muzej Petrovgrad. Jedno vreme se u Jankovićevoj palati zajedno sa njima nalazio i novoosnovani gradski arhiv (1947). Petrogradski muzej je bio prvi u Vojvodini koji je posle rata otvorio svoja vrata za posetioce (7. maja 1945) i priređivao likovne izložbe. Glavnu ulogu u oživljavanju Muzeja imali su prvi posleratni upravnik, referent za muzej Miloš Kekez i akademski slikar Vasa Pomorišac, koji je 1945/1946. bio angažovan u Muzeju na poslovima restauratora.`,
  `Prema uputstvu Odeljenja za prosvetu od 2. novembra 1946, Muzej u istraživačkom pogledu pokriva područje današnjeg srednjeg Banata. Poznati naučnik i poznavalac muzeologije, etnolog dr Milenko Filipović, zabeležio je 1949. godine: „Gradski muzej u Zrenjaninu je najveći muzej ove vrste u čitavoj NR Srbiji. On ima velike prostorije i u njima velike zbirke.“ Već u to vreme postojala su zasebna muzejska odeljenja: Arheološko, Etnološko, Umetničko i Istorijsko sa numizmatičkom zbirkom. U narednom periodu – tokom pedesetih i početkom šezdesetih godina – Muzej će dobiti školovan, stručan kadar koji će se brinuti o ovim zbirkama.`,
  `Sredinom šezdesetih godina, Muzej je iseljen iz Jankovićeve palate, budući da je ona bila predviđena za rušenje Generalnim urbanističkim planom iz 1958. godine. Nakon iseljenja (1964), Muzej je privremeno preseljen u nepodesne prostorije Tehnogume, da bi u jesen 1966. godine bio useljen u prostorije nekadašnje Finansijske palate, u samom centru grada, na današnjem Trgu slobode u Subotićevoj ulici, gde se i dan-danas nalazi. Ova zgrada je sagrađena 1893. u stilu akademizma (neorenesanse) i po zamislima uglednog peštanskog arhitekte Ištvana Kiša.`
];

export default function Onama() {
  return (
    <main className="min-h-screen bg-[#f5f1e9] text-[#172b38]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101e28] text-white">
        <div className="mx-auto flex max-w-[1450px] items-center justify-between gap-6 px-6 py-5">
          <a href="/" className="flex items-center gap-4">
            <div className="text-4xl text-[#d5ad69]">♜</div>
            <div>
              <h1 className="font-serif text-3xl tracking-[0.16em]">MUSEION</h1>
              <p className="text-[10px] tracking-[0.3em] text-[#d5ad69]">DIGITALNE IZLOŽBE</p>
              <p className="mt-1 text-[9px] tracking-[0.18em] text-gray-400">NARODNI MUZEJ ZRENJANIN</p>
            </div>
          </a>

          <nav className="hidden items-center gap-9 text-sm lg:flex">
            <a href="/" className="text-gray-300 hover:text-white">Početna</a>
            <a href="/#izlozbe" className="text-gray-300 hover:text-white">Izložbe</a>
            <a href="/Predmeti" className="text-gray-300 hover:text-white">Predmeti iz depoa</a>
            <a href="/Onama" className="border-b border-[#d5ad69] pb-2">O muzeju</a>
          </nav>

          <span className="rounded-lg border border-[#b99356] px-5 py-3 text-sm">🇷🇸 SRP</span>
        </div>
      </header>

      <section className="bg-[#172b38] px-6 py-20 text-center text-white">
        <p className="text-xs tracking-[0.3em] text-[#d5ad69]">NARODNI MUZEJ ZRENJANIN</p>
        <h2 className="mt-5 font-serif text-5xl md:text-7xl">O muzeju</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-300">
          Više od jednog veka očuvanja, zaštite i predstavljanja kulturnog nasleđa srednjeg Banata.
        </p>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-16">
        <div className="border-l-4 border-[#c49a54] bg-white p-8 shadow-sm md:p-12">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#a77c3e]">01 · MISIJA</p>
          <h2 className="mt-4 font-serif text-3xl md:text-4xl">Misija Narodnog muzeja Zrenjanin</h2>
          <p className="mt-7 text-lg leading-9 text-gray-700">
            Misija Narodnog muzeja Zrenjanin je očuvanje, zaštita, prezentacija i interpretacija bogatog kulturnog nasleđa srednjeg Banata iz oblasti prirode, arheologije, etnologije, umetnosti i istorije, kao i kontinuirana edukacija i rad sa publikom.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 pb-16">
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#a77c3e]">02 · ISTORIJAT</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">Više od jednog veka istorije</h2>
        </div>

        <div className="space-y-7">
          {history.map((paragraph, index) => (
            <article key={index} className="rounded-xl border border-[#e3dace] bg-white p-7 shadow-sm md:p-9">
              <p className="text-base leading-8 text-gray-700">{paragraph}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#172b38] px-6 py-16 text-white">
        <div className="mx-auto max-w-[1100px]">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#d5ad69]">03 · MUZEJSKE ZBIRKE</p>
          <h2 className="mt-4 font-serif text-4xl">Kulturno nasleđe srednjeg Banata</h2>

          <p className="mt-7 max-w-3xl text-lg leading-9 text-gray-300">
            Zrenjaninski Narodni muzej spada u kategoriju muzejskih ustanova kompleksnog tipa, zavičajnog karaktera i svojim istraživačkim radom pokriva područje srednjeg Banata. Ovakvim načinom organizacije, bogato kulturno nasleđe ovog područja iz oblasti prirode, arheologije, etnologije, umetnosti i istorije došlo je u okvire sistematske zaštite i stručne obrade specijalizovane ustanove sa stručnjacima svih potrebnih profila. Unutar mnogobrojnih muzejskih zbirki smešteno je preko 49.000 predmeta.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {[
              "Prirodnjačko odeljenje",
              "Arheološko odeljenje",
              "Istorijsko odeljenje",
              "Etnološko odeljenje",
              "Zbirka likovne umetnosti",
              "Zbirka primenjene umetnosti"
            ].map((item) => (
              <div key={item} className="border border-white/15 p-5">
                <span className="text-[#d5ad69]">✧</span>
                <h3 className="mt-2 font-serif text-xl">{item}</h3>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            <div className="border-t border-[#c49a54] pt-6">
              <p className="font-serif text-5xl text-[#d5ad69]">49.000+</p>
              <p className="mt-2 text-sm text-gray-300">Predmeta u zbirkama</p>
            </div>
            <div className="border-t border-[#c49a54] pt-6">
              <p className="font-serif text-5xl text-[#d5ad69]">1.200 m²</p>
              <p className="mt-2 text-sm text-gray-300">Prostor stalne postavke</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-16">
        <p className="text-xs font-semibold tracking-[0.25em] text-[#a77c3e]">04 · STALNA POSTAVKA</p>
        <h2 className="mt-4 font-serif text-4xl">Stalna postavka i izložbeni prostori</h2>

        <p className="mt-7 text-lg leading-9 text-gray-700">
          Prostor stalne postavke Muzeja ima površinu od 1200 m². Na prvom spratu posetioci imaju priliku da pogledaju umetnički deo stalne postavke koji obuhvata predmete iz Zbirke likovne umetnosti i Zbirke primenjene umetnosti. Deo stalne postavke na drugom spratu Narodnog muzeja obuhvata predmete iz zbirki Prirodnjačkog, Arheološkog, Istorijskog i Etnološkog odeljenja. Osim u okviru stalne postavke, prezentacija zbirki se odvija i kroz tematske izložbe.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {["Salon", "Mali salon", "Hol"].map((space) => (
            <div key={space} className="border border-[#dfd3c2] bg-white p-7 text-center">
              <span className="text-3xl text-[#b58b4d]">▣</span>
              <h3 className="mt-4 font-serif text-2xl">{space}</h3>
            </div>
          ))}
        </div>

        <p className="mt-8 text-base leading-8 text-gray-700">
          Narodni muzej Zrenjanin raspolaže i sa tri izložbena prostora u prizemlju zgrade – to su Salon, Mali salon i Hol.
        </p>
      </section>

      <footer className="bg-[#101e28] px-6 py-10 text-center text-white">
        <h2 className="font-serif text-2xl tracking-[0.2em]">MUSEION</h2>
        <p className="mt-3 text-xs tracking-widest text-[#c5a36b]">NARODNI MUZEJ ZRENJANIN</p>
        <a href="/" className="mt-6 inline-block text-sm text-gray-400 hover:text-white">
          ← Povratak na početnu
        </a>
        <p className="mt-6 text-xs text-gray-500">Digitalne izložbe · Sva prava zadržana</p>
      </footer>
    </main>
  );
}
