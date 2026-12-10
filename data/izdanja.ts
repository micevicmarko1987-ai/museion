export interface Izdanje {
  id: string;
  naslov: string;
  opis: string;
  pdf: string;
  brojStrana?: number;
}

export const izdanja: Izdanje[] = [
  {
    id: "narodni-vez",
    naslov: "Narodni vez – tradicija kao inspiracija",
    opis:
      "Publikacija posvećena narodnom vezu u Banatu i Vojvodini. Predstavlja tehnike izrade veza, ornamente, narodne nošnje i bogato tekstilno nasleđe.",
    pdf: "/izdanja/narodni-vez-tradicija-kao-inspiracija.pdf",
    brojStrana: 120,
  },
  {
    id: "na-raskrscu",
    naslov:
      "Na raskršću – Hrišćanski sakralni predmeti iz Arheološkog odeljenja i Zbirke primenjene umetnosti Narodnog muzeja Zrenjanin",
    opis:
      "Katalog predstavlja hrišćanske sakralne predmete iz Arheološkog odeljenja i Zbirke primenjene umetnosti Narodnog muzeja Zrenjanin. Obuhvata predmete od srednjeg veka do novijeg perioda i osvetljava razvoj hrišćanske kulture, tradicije i umetnosti na prostoru Banata.",
    pdf: "/izdanja/Na-raskrscu-Hriscanski-sakralni-predmeti-iz-Arheoloskog-odeljenja-i-Zbirke-primenjene-umetnosti-Narodnog-muzeja-Zrenjanin.pdf",
    brojStrana: 75,
  },
  {
    id: "banat-u-velikom-ratu",
    naslov: "Banat u Velikom ratu",
    opis: "Digitalno izdanje Narodnog muzeja Zrenjanin.",
    pdf: "/izdanja/Banat-u-Velikom-ratu.pdf",
  },
  {
    id: "cilimi-iz-zbirke",
    naslov: "Ćilimi iz zbirke Narodnog muzeja Zrenjanin",
    opis: "Digitalno izdanje Narodnog muzeja Zrenjanin.",
    pdf: "/izdanja/Cilimi-iz-zbirke-Narodnog-muzeja-Zrenjanin.pdf",
  },
  {
    id: "crna-bara-prkos",
    naslov: "Crna Bara – Prkos",
    opis: "Digitalno izdanje Narodnog muzeja Zrenjanin.",
    pdf: "/izdanja/Crna-Bara-Prkos.pdf",
  },
  {
    id: "katalog-stalne-postavke",
    naslov: "Katalog stalne postavke",
    opis: "Digitalno izdanje Narodnog muzeja Zrenjanin.",
    pdf: "/izdanja/Katalog-stalne-postavke.pdf",
  },
  {
    id: "mlinovi-srednji-banat",
    naslov: "Mlinovi na području srednjeg Banata do 1941. godine",
    opis: "Digitalno izdanje Narodnog muzeja Zrenjanin.",
    pdf: "/izdanja/Mlinovi-na-podrucju-srednjeg-Banata-do-1941.-godine.pdf",
  },
  {
    id: "moje-telo-tvoje-delo",
    naslov: "Moje telo – tvoje delo",
    opis: "Digitalno izdanje Narodnog muzeja Zrenjanin.",
    pdf: "/izdanja/Moje-telo-tvoje-delo.pdf",
  },
  {
    id: "pazi-snima-se",
    naslov: "Pazi – snima se",
    opis: "Digitalno izdanje Narodnog muzeja Zrenjanin.",
    pdf: "/izdanja/Pazi-snima-se.pdf",
  },
  {
    id: "price-pevacice",
    naslov: "Ptice pevačice",
    opis: "Digitalno izdanje Narodnog muzeja Zrenjanin.",
    pdf: "/izdanja/Ptice-pevacice.pdf",
  },
  {
    id: "sarmatska-kultura",
    naslov: "Sarmatska kultura na tlu Banata",
    opis: "Digitalno izdanje Narodnog muzeja Zrenjanin.",
    pdf: "/izdanja/Sarmatska-kultura-na-tlu-Banata.pdf",
  },
];
