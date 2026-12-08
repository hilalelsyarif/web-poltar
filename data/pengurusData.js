/**
 * Data Pengurus Korps Polisi Taruna (POLTAR) SMKN 2 Depok
 * Struktur Resmi:
 * 1) Pimpinan Komando: Wadanpol 1, Danpol, Wadanpol 2
 * 2) Penegak Kedisiplinan Taruna (PKT): 1 Ketua PKT + 3 Anggota PKT (Total 4 slot)
 * 3) Sekretaris & Bendahara: 2 Sekretaris, 2 Bendahara
 * 4) Divisi Operasional: TIK (2 slot), Jasmani (2 slot), Humas (2 slot)
 * 5) Anggota: 1 slot (Masayu Queensha)
 */

export const pengurusData = {
  "22": {
    pimpinan: [
      {
        id: "gen-22-wadanpol1",
        name: "Rasya Walisyani",
        position: "Wadanpol 1",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
      {
        id: "gen-22-danpol",
        name: "M. Bagas Alghifari",
        position: "Danpol",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
      {
        id: "gen-22-wadanpol2",
        name: "Nurul Hafidz",
        position: "Wadanpol 2",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
    ],
    pkt: [
      {
        id: "gen-22-ketua-pkt",
        name: "Hilal El Syarif",
        position: "Ketua PKT",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
      {
        id: "gen-22-pkt-1",
        name: "Arifianto Ilham",
        position: "PKT",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
      {
        id: "gen-22-pkt-2",
        name: "Ramadhan Jothi",
        position: "PKT",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
      {
        id: "gen-22-pkt-3",
        name: "Abqary Muhammad",
        position: "PKT",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
    ],
    sekretarisBendahara: [
      {
        id: "gen-22-sekretaris-1",
        name: "Syafa Annafi",
        position: "Sekretaris",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
      {
        id: "gen-22-sekretaris-2",
        name: "Keysha Adinda N",
        position: "Sekretaris",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
      {
        id: "gen-22-bendahara-1",
        name: "Aryabima Suyatna",
        position: "Bendahara",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
      {
        id: "gen-22-bendahara-2",
        name: "Djessica Putri",
        position: "Bendahara",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
    ],
    divisiOperasional: [
      {
        id: "gen-22-tik-1",
        name: "Rendy Arifianto",
        position: "TIK",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
      {
        id: "gen-22-tik-2",
        name: "Jasmine Malika",
        position: "TIK",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
      {
        id: "gen-22-jasmani-1",
        name: "Jonathan Febrian",
        position: "Jasmani",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
      {
        id: "gen-22-jasmani-2",
        name: "Dimas Akbar",
        position: "Jasmani",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
      {
        id: "gen-22-humas-1",
        name: "Babyna Syasyabila",
        position: "Humas",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
      {
        id: "gen-22-humas-2",
        name: "Kayla Satira",
        position: "Humas",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
    ],
    anggota: [
      {
        id: "gen-22-anggota-1",
        name: "Masayu Queensha",
        position: "Anggota",
        generation: "22",
        image: "/images/placeholder.jpg",
      },
    ],
  },
};

export const generations = ["22"];

export function getDefaultPengurusFlatList() {
  const list = [];
  generations.forEach((gen) => {
    const d = pengurusData[gen];
    if (!d) return;
    const combined = [
      ...(d.pimpinan || []),
      ...(d.pkt || []),
      ...(d.sekretarisBendahara || []),
      ...(d.divisiOperasional || []),
      ...(d.anggota || []),
    ];
    combined.forEach((item, index) => {
      list.push({
        id: item.id || `default-${gen}-${index}`,
        name: item.name || "Nama Personel",
        position: item.position || "",
        generation: parseInt(gen, 10),
        image_path: "",
        image_url: item.image || "/images/placeholder.jpg",
        is_default: true,
      });
    });
  });
  return list;
}

export default pengurusData;
