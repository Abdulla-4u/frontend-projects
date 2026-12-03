import TrendingSlider from "./TrendingSlider";

const NewTrending = () => {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8">
      <div className="mx-auto mt-10 w-full max-w-6xl pb-12 sm:mt-14 sm:pb-16">
        <h2 className="mb-5 font-netflix text-xl font-bold text-white sm:mb-6 sm:text-2xl">
          Trending Now
        </h2>

        <TrendingSlider />
      </div>
    </section>
  );
};

export default NewTrending;