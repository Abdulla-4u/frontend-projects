import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import { trendingSliderData } from "../../data/data";
import MoviePoster from "./MoviePoster";
import SliderArrow from "./SliderArrow";

const TrendingSlider = () => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const updateNavigation = (instance: SwiperType) => {
    setIsBeginning(instance.isBeginning);
    setIsEnd(instance.isEnd);
  };

  return (
    <div className="relative px-5">
      <Swiper
        onSwiper={(instance) => {
          setSwiper(instance);
          updateNavigation(instance);
        }}
        onSlideChange={updateNavigation}
        onResize={updateNavigation}
        onReachBeginning={updateNavigation}
        onReachEnd={updateNavigation}
        onFromEdge={updateNavigation}
        slidesPerView={3}
        spaceBetween={12}
        speed={500}
        watchOverflow
        breakpoints={{
          640: {
            slidesPerView: 4,
            spaceBetween: 16,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 18,
          },
          1280: {
            slidesPerView: 6,
            spaceBetween: 20,
          },
        }}
      >
        {trendingSliderData.map((item) => (
          <SwiperSlide key={item.rank}>
            <MoviePoster rank={item.rank} image={item.image} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation */}
      {!isBeginning && swiper && (
        <SliderArrow direction="left" onClick={() => swiper.slidePrev()} />
      )}

      {!isEnd && swiper && (
        <SliderArrow direction="right" onClick={() => swiper.slideNext()} />
      )}
    </div>
  );
};

export default TrendingSlider;
