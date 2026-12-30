import type { StaticImageData } from "next/image";
import beachBuggy from "@/assets/photos/beach-buggy.jpg";
import blackChevrolet from "@/assets/photos/black-chevrolet.jpg";
import blackWhitewalls from "@/assets/photos/black-whitewalls.jpg";
import militaryVehicles from "@/assets/photos/military-vehicles.jpg";
import miniMoke from "@/assets/photos/mini-moke.jpg";
import rallyCar from "@/assets/photos/rally-car.jpg";
import redMg from "@/assets/photos/red-mg.jpg";
import redRoadster from "@/assets/photos/red-roadster.jpg";
import vwCamper from "@/assets/photos/vw-camper.jpg";
import whiteCoupe from "@/assets/photos/white-coupe.jpg";

export type Photo = { src: StaticImageData; alt: string };

export const photos = {
  beachBuggy: { src: beachBuggy, alt: "Yellow beach buggy on the grass" },
  blackChevrolet: {
    src: blackChevrolet,
    alt: "Black Chevrolet with a chrome grille",
  },
  blackWhitewalls: {
    src: blackWhitewalls,
    alt: "Black American classic with whitewall tyres",
  },
  militaryVehicles: {
    src: militaryVehicles,
    alt: "Vintage military vehicles on the show field under a Union Jack",
  },
  miniMoke: { src: miniMoke, alt: "Yellow Mini Moke" },
  rallyCar: {
    src: rallyCar,
    alt: "White and green rally car, number 100, at the head of a row",
  },
  redMg: { src: redMg, alt: "Red MG sports car with its doors raised" },
  redRoadster: {
    src: redRoadster,
    alt: "Red open-top sports car with wire wheels",
  },
  vwCamper: {
    src: vwCamper,
    alt: "Stormtroopers either side of a VW camper van",
  },
  whiteCoupe: {
    src: whiteCoupe,
    alt: "White two-seater sports car beside a blue convertible",
  },
} satisfies Record<string, Photo>;

// Slideshow order. Add, remove or reorder photos here.
export const slideshow: Photo[] = [
  photos.vwCamper,
  photos.blackWhitewalls,
  photos.beachBuggy,
  photos.redRoadster,
  photos.whiteCoupe,
  photos.miniMoke,
  photos.rallyCar,
  photos.redMg,
];
