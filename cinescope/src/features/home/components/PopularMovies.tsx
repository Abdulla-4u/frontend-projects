import { useQueries } from "@tanstack/react-query";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";

import "swiper/css";

import { getMovieById } from "../../movies/api/movieApi";
import { popularMovies } from "../data/popularMovies";

import PopularMovieCard from "./PopularMovieCard";
import PopularMoviesSkeleton from "./PopularMoviesSkeleton";

export default function PopularMovies() {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const movieQueries = useQueries({
    queries: popularMovies.map((movie) => ({
      queryKey: ["movies", "details", movie.imdbID],
      queryFn: () => getMovieById(movie.imdbID),
      staleTime: 30 * 60 * 1000,
    })),
  });

  const movies = movieQueries
    .map((query) => query.data)
    .filter((movie) => movie !== undefined);

  const isLoading = movieQueries.every((query) => query.isPending);
  const hasError = movieQueries.every((query) => query.isError);

  const updateNavigation = (instance: SwiperInstance) => {
    setIsBeginning(instance.isBeginning);
    setIsEnd(instance.isEnd);
  };

  if (isLoading) {
    return <PopularMoviesSkeleton />;
  }

  if (hasError || movies.length === 0) {
    return (
      <section className="page-container pb-12">
        <h2 className="font-display text-3xl tracking-wide text-white sm:text-4xl">
          Popular Movies
        </h2>

        <p className="mt-4 text-sm text-muted">
          Unable to load movies. Please try again later.
        </p>
      </section>
    );
  }

  return (
    <section className="page-container relative z-10 pb-14 sm:pb-20">
      {/* Section heading */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Handpicked for you
          </p>

          <h2 className="font-display text-3xl tracking-wide text-white sm:text-4xl">
            Popular Movies
          </h2>
        </div>

        <span className="hidden text-xs text-white/40 sm:block">
          Explore our movie collection
        </span>
      </div>

      {/* Glass carousel container */}
      <div className="relative rounded-2xl border border-white/10 bg-white/6 p-3 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:p-5">
        <Swiper
          onSwiper={(instance) => {
            setSwiper(instance);
            updateNavigation(instance);
          }}
          onSlideChange={updateNavigation}
          onResize={updateNavigation}
          slidesPerView={2.2}
          spaceBetween={12}
          speed={500}
          watchOverflow
          breakpoints={{
            480: {
              slidesPerView: 2.8,
              spaceBetween: 14,
            },
            640: {
              slidesPerView: 3.5,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 18,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 5.5,
              spaceBetween: 22,
            },
          }}
        >
          {movies.map((movie) => (
            <SwiperSlide key={movie.imdbID} className="h-auto! py-3">
              {({ isActive }) => (
                <PopularMovieCard
                  movie={movie}
                  isActive={isActive}
                />
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Previous button */}
        {swiper && !isBeginning && (
          <button
            type="button"
            onClick={() => swiper.slidePrev()}
            aria-label="Previous movies"
            className="absolute -left-3 top-1/2 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[#18181b]/95 text-white shadow-xl transition hover:bg-brand sm:-left-5 sm:size-11"
          >
            <ChevronLeft className="size-6" />
          </button>
        )}

        {/* Next button */}
        {swiper && !isEnd && (
          <button
            type="button"
            onClick={() => swiper.slideNext()}
            aria-label="Next movies"
            className="absolute -right-3 top-1/2 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[#18181b]/95 text-white shadow-xl transition hover:bg-brand sm:-right-5 sm:size-11"
          >
            <ChevronRight className="size-6" />
          </button>
        )}
      </div>
    </section>
  );
}
