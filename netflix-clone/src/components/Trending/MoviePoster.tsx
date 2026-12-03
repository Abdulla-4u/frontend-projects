type MoviePosterProps = {
  rank: number;
  image: string;
};

const MoviePoster = ({ rank, image }: MoviePosterProps) => {
  return (
    <div className="relative py-3 cursor-pointer">
      <div className="relative aspect-[2/3] w-full">
        <div className="absolute inset-0 overflow-hidden rounded-lg">
          <img
            src={image}
            alt={`Trending movie ${rank}`}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Ranking Number */}
        <span
          className="absolute -bottom-1 -left-2 z-10 font-netflix text-5xl font-extrabold leading-none text-black sm:text-6xl md:text-7xl lg:text-8xl [-webkit-text-stroke:2px_white]"
          aria-label={`Rank ${rank}`}
        >
          {rank}
        </span>
      </div>
    </div>
  );
};

export default MoviePoster;