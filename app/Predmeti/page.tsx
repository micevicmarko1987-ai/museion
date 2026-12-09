
export default function Predmeti() {
  return (
    <main className="flex min-h-screen flex-col bg-[#f5f1e9] text-[#172b38]">
      <header className="border-b border-white/10 bg-[#101e28] text-white">
        <div className="mx-auto flex max-w-[1450px] items-center justify-between gap-6 px-6 py-5">
          <a href="/" className="flex items-center gap-4">
            <div className="text-4xl text-[#d5ad69]">♜</div>
            <div>
              <h1 className="font-serif text-3xl tracking-[0.16em]">MUSEION</h1>
              <p className="text-[10px] tracking-[0.3em] text-[#d5ad69]">DIGITALNE IZLOŽBE</p>
              <p className="mt-1 text-[9px] tracking-[0.18em] text-gray-400">
                NARODNI MUZEJ ZRENJANIN
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-9 text-sm lg:flex">
            <a href="/" className="text-gray-300 hover:text-white">Početna</a>
            <a href="/#izlozbe" className="text-gray-300 hover:text-white">Izložbe</a>
            <a href="/Predmeti" className="border-b border-[#d5ad69] pb-2">Predmeti iz depoa</a>
            <a href="/Onama" className="text-gray-300 hover:text-white">O muzeju</a>
          </nav>

          <span className="rounded-lg border border-[#b99356] px-5 py-3 text-sm">🇷🇸 SRP</span>
        </div>
      </header>

      <section className="flex flex-1 items-center justify-center px-6 py-24 text-center">
        <div className="max-w-2xl">
          <div className="mb-8 text-6xl text-[#b58b4d]">✧</div>

          <p className="text-xs font-semibold tracking-[0.3em] text-[#a77c3e]">
            MUSEION · NARODNI MUZEJ ZRENJANIN
          </p>

          <h2 className="mt-6 font-serif text-4xl md:text-6xl">
            Predmeti iz depoa
          </h2>

          <div className="mx-auto my-8 h-px w-24 bg-[#c49a54]"></div>

          <p className="text-xl leading-9 text-gray-600">
            Ova sekcija je trenutno u pripremi.
          </p>

          <p className="mt-4 text-base leading-8 text-gray-500">
            Uskoro ćete imati priliku da kroz MUSEION otkrijete odabrane
            muzejske predmete koji nisu deo stalne postavke i upoznate
            njihove priče, istoriju i značaj.
          </p>

          <a
            href="/"
            className="mt-10 inline-block border border-[#b58b4d] px-8 py-4 text-sm tracking-widest text-[#172b38] transition hover:bg-[#172b38] hover:text-white"
          >
            POVRATAK NA POČETNU
          </a>
        </div>
      </section>

      <footer className="bg-[#101e28] px-6 py-10 text-center text-white">
        <h2 className="font-serif text-2xl tracking-[0.2em]">MUSEION</h2>
        <p className="mt-3 text-xs tracking-widest text-[#c5a36b]">
          NARODNI MUZEJ ZRENJANIN
        </p>
        <p className="mt-6 text-xs text-gray-500">
          Digitalne izložbe · Sva prava zadržana
        </p>
      </footer>
    </main>
  );
}
