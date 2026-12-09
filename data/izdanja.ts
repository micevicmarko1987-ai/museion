
export interface Izdanje {
  id: string;
  naslov: string;
  opis: string;
  naslovna: string;
  pdf: string;
  brojStrana: number;
}

export const izdanja: Izdanje[] = [
  {
    id: "narodni-vez",
    naslov: "Narodni vez – tradicija kao inspiracija",
    opis:
      "Publikacija posvećena narodnom vezu u Banatu i Vojvodini. Predstavlja tehnike izrade veza, ornamente, narodne nošnje i bogato tekstilno nasleđe.",
    naslovna: "/izdanja/narodni-vez.jpg",
    pdf: "/izdanja/narodni-vez-tradicija-kao-inspiracija.pdf",
    brojStrana: 120,
  },
  {
    id: "na-raskrscu",
    naslov: "Na raskršću – Hrišćanski sakralni predmeti iz Arheološkog odeljenja i Zbirke primenjene umetnosti Narodnog muzeja Zrenjanin",
    opis:
      "Katalog predstavlja hrišćanske sakralne predmete iz Arheološkog odeljenja i Zbirke primenjene umetnosti Narodnog muzeja Zrenjanin. Obuhvata predmete od srednjeg veka do novijeg perioda i osvetljava razvoj hrišćanske kulture, tradicije i umetnosti na prostoru Banata.",
    naslovna: "/izdanja/na-raskrscu-naslovna.jpg",
    pdf: "/izdanja/Na-raskrscu-Hriscanski-sakralni-predmeti-iz-Arheoloskog-odeljenja-i-Zbirke-primenjene-umetnosti-Narodnog-muzeja-Zrenjanin.pdf",
    brojStrana: 75,
  },
];
