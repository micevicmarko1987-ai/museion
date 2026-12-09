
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
];
