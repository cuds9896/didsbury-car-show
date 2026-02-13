import React, { Suspense } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { EmblaOptionsType } from "embla-carousel";
import Image from "next/image";
import {
  NextButton,
  PrevButton,
  usePrevNextButtons,
} from "./EmblaCarouselArrowButtons";
import "@/css/embla.css";
import Loading from "./Loading";

type PropType = {
  options?: EmblaOptionsType;
  urls?: string[];
};

const EmblaCarousel: React.FC<PropType> = (props) => {
  const { options } = props;
  const urls = props.urls;
  const [emblaRef, emblaApi] = useEmblaCarousel(options);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  return (
    <div className="embla">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container flex">
          {urls &&
            urls.map((url, index) => (
              <div className="embla__slide" key={index}>
                <Image
                  data-loaded="false"
                  key={index}
                  src={url}
                  alt={"Carousel image " + index}
                  width={1041}
                  height={585}
                  style={{ width: "100%", height: "auto" }}
                  onLoad={(e) =>
                    e.currentTarget.setAttribute("data-loaded", "true")
                  }
                  className="data-[loaded=false]:animate-pulse bg-gray-300 rounded-lg"
                ></Image>
              </div>
            ))}
        </div>
      </div>

      <div className="embla__controls">
        <div className="embla__buttons">
          <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
          <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
        </div>
      </div>
    </div>
  );
};

export default EmblaCarousel;
