import { IoMdArrowDropdown } from "react-icons/io";
import { MdKeyboardArrowRight } from "react-icons/md";
import { footerLinks } from "../../data/data";

const Footer = () => {

  return (
    <section className="w-full bg-black px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        {/* Email CTA */}
        <div className="pb-10 sm:pb-14 sm:text-center">
          <p className="font-netflix text-base font-medium text-white">
            Ready to watch? Enter your email to create or restart your membership.
          </p>

          <div className="mx-auto mt-5 flex w-full max-w-2xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full flex-1 rounded-md border border-[#4B4B4B] bg-[#333] p-4 font-netflix text-white placeholder:text-[#B7B7B7] focus:outline-none focus:ring-2 focus:ring-white sm:w-auto"
            />

            <button className="flex w-fit max-w-fit items-center justify-center gap-1 whitespace-nowrap rounded-md bg-red-600 px-5 py-3 font-netflix text-lg font-bold text-white transition-colors duration-300 hover:bg-red-700 sm:text-2xl">
              Get Started
              <MdKeyboardArrowRight className="text-2xl sm:text-3xl" />
            </button>
          </div>
        </div>

        {/* Footer */}
        <footer className="font-netflix text-[#B3B3B3]">
          <p className="mb-8 text-sm sm:text-base">
            <span className="cursor-pointer underline">Questions? Contact us.</span>
          </p>

          {/* Links */}
          <ul className="grid grid-cols-2 gap-x-4 gap-y-4 text-xs sm:text-sm md:grid-cols-4 md:gap-y-5">
            {footerLinks.map((link, index) => (
              <li key={index}>
                <a href="#" className="underline">
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* Language Selector */}
          <div className="relative mt-8 inline-block">
            <select
              className="appearance-none rounded border border-gray-500 bg-black px-4 py-2 pr-9 font-netflix text-sm text-white focus:outline-none focus:ring-1 focus:ring-white"
              defaultValue="English"
            >
              <option>English</option>
              <option>हिन्दी</option>
            </select>

            <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-white">
              <IoMdArrowDropdown size={20} />
            </span>
          </div>

          {/* Country */}
          <p className="mt-6 text-sm">Netflix Bangladesh</p>

          {/* reCAPTCHA */}
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-[#788080] sm:text-sm">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
            <span className="cursor-pointer text-[#3E8EF4] underline">
              Learn more.
            </span>
          </p>
        </footer>
      </div>
    </section>
  );
};

export default Footer;