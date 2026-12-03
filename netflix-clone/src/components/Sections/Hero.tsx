import { MdKeyboardArrowRight } from "react-icons/md";

const Hero = () => {
  return (
    <section className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden sm:min-h-screen">
      {/* Full-width Background */}
      <div className="absolute inset-0 bg-[url('/images/movies/background.jpg')] bg-cover bg-center bg-no-repeat" />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content Container */}
      <div className="relative z-10 w-full">
        <div className="main-container">
          <div className="content max-w-4xl flex flex-col items-center mx-auto text-center">
            <h1 className="mb-3 max-w-3xl font-netflix text-3xl leading-tight font-bold text-white sm:text-4xl md:text-5xl xl:text-6xl">
              Unlimited movies, TV <br /> shows, and more
            </h1>

            <p className="mb-5 font-netflix font-medium text-base text-white sm:text-lg md:text-xl">
              Starts at USD 2.99. Cancel anytime.
            </p>

            <p className="mb-4 max-w-2xl font-netflix text-white sm:text-base px-7 sm:px-0">
              Ready to watch? Enter your email to create or restart your
              membership.
            </p>

            {/* Email Form */}
            <div className="flex w-full max-w-2xl flex-col items-center gap-3 sm:flex-row px-7 sm:px-0">
              <input
                type="email"
                name="email"
                placeholder="Email address"
                className="min-h-14 w-full flex-1 rounded-md border border-[#5E5E5E] bg-black/60 px-4 py-3 font-netflix text-sm text-white placeholder:text-[#B7B7B7] outline-none focus:border-white sm:text-base"
              />

              <button
                type="button"
                className="flex min-h-12 shrink-0 items-center justify-center cursor-pointer gap-1 rounded-md bg-primary px-5 py-2.5 font-netflix text-base font-bold text-white transition-colors duration-300 hover:bg-primary-dark sm:min-h-14 sm:px-6 sm:text-xl"
              >
                Get Started
                <MdKeyboardArrowRight className="text-2xl sm:text-3xl" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
