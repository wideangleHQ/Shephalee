import type { StaticImageData } from "next/image";
import storeImg from "@/assets/Store/Store Image.webp";

// Flagship store details. Nothing here may be guessed: fill in only approved values.
// Photos live in src/assets/Store/.
export const flagship: {
  image: StaticImageData | null;
  mobileImage: StaticImageData | null; // optional portrait crop for phones
  position: string; // object-position: keep the entrance and architecture in frame
  mapUrl: string; // verified Google Maps / directions link; the button stays hidden while empty
} = {
  image: storeImg,
  mobileImage: null,
  position: "50% 55%",
  mapUrl: "https://maps.app.goo.gl/XezqHw99HkZEdSMm6",
};
