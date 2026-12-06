import photo1 from "@/assets/images/carousel-01.webp";
import photo2 from "@/assets/images/carousel-02.webp";
import photo3 from "@/assets/images/carousel-03.webp";
import photo4 from "@/assets/images/carousel-04.webp";
import photo5 from "@/assets/images/carousel-05.webp";

export type CarouselPhoto = {
  src: string;
  /** PROVISIONAL alt text describing the photo. Owner to confirm. */
  alt: string;
  /** CSS object-position: the focal point kept in view when cropped. */
  position: string;
};

/** Carousel photos in the agreed order (setup.md §6.3). */
export const carouselPhotos: readonly CarouselPhoto[] = [
  {
    src: photo1,
    alt: "The couple in a close portrait: the bride in a birdcage veil and pearls, smiling beside the groom in a grey suit",
    position: "50% 30%",
  },
  {
    src: photo2,
    alt: "The groom in a black tuxedo embracing the bride in a black dress, her eyes closed",
    position: "50% 25%",
  },
  {
    src: photo3,
    alt: "The couple seated together and smiling, the bride in a brown dress and the groom in a rust shirt",
    position: "50% 35%",
  },
  {
    src: photo4,
    alt: "The couple in legal wigs and court attire",
    position: "50% 25%",
  },
  {
    src: photo5,
    alt: "The couple in traditional blue attire and matching headwear, smiling at each other",
    position: "50% 25%",
  },
];

/** Milliseconds each photo stays before crossfading to the next. */
export const CAROUSEL_INTERVAL = 6000;
