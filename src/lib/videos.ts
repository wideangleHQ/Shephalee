export type CraftVideo = {
  id: string;
  file: string;
  src: string;
  label: string;
  pos?: string;
};

const rawVideos: Omit<CraftVideo, "src">[] = [
  {
    id: "black-pagoda",
    file: "BLACK PAGODA — where Odisha’s heritage takes the runway. ✨A celebration of timeless handloom, ma.mp4",
    label: "Black Pagoda runway showcase",
  },
  {
    id: "land-of-temples",
    file: "Crafted with heart. Worn with pride.Shephalee Designer House from the land of Temples. #shephale.mp4",
    label: "Shephalee Designer House craftsmanship",
  },
  {
    id: "mehfil",
    file: "This Diwali, come fall in love with something truly rare.Introducing Mehfil, our festive collect.mp4",
    label: "Mehfil festive collection",
  },
  {
    id: "every-weave",
    file: "Where every weaves tells a story… and every thread carries a memory. #weave #shephalee #itisaman.mp4",
    label: "Handwoven weave and thread detail",
  },
  {
    id: "timeless-charm",
    file: "Where tradition meets timeless charm. #shephalee #handloomlove #luxuryfashion #slowfashion #made.mp4",
    label: "Handloom tradition and drape",
  },
  {
    id: "our-fabric-pride",
    file: "Our Fabric Our PrideWhat holds me is my work,what may seem easy is truly challenging. It’s my pr.mp4",
    label: "Our fabric, our pride",
  },
  {
    id: "cherished-forever",
    file: "One. Cherished. Forever.Named after my mother whose love lives on, Shephalee was born from somet.mp4",
    label: "The story of Shephalee",
  },
  {
    id: "bridal-craft",
    file: "There birth sign shaped the story, our craftsmanship shaped the couture. A Shephalee bridal mast.mp4",
    label: "Shephalee bridal couture",
  },
  {
    id: "celebration-of-colour",
    file: "Shephalee सिर्फ एक परिधान नहीं, यह रंगों का एक उत्सव है,जहाँ गहरे जामुनी से लेकर कोमल गुलाबी तक,.mp4",
    label: "Colours and silk craftsmanship",
  },
  {
    id: "atelier-moment",
    file: "It gives me immense happiness to see a new generation of young actresses choosing challenging ro.mp4",
    label: "Shephalee editorial moment",
  },
];

export const craftVideos: CraftVideo[] = rawVideos.map((v) => ({
  ...v,
  src: `/api/video/${v.id}`,
}));
