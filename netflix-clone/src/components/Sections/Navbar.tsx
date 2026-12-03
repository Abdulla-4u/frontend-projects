import { NetflixLogo } from "../../constant/icons";

const Navbar = () => {
  return (
    <div className="max-w-6xl mx-auto absolute top-0 right-0 left-0 w-full z-10 flex items-center justify-between sm:py-9 py-6 sm:px-5 px-6">
      <div className="sm:w-36 w-24 cursor-pointer">
        <NetflixLogo />
      </div>
      <button
        className={`sm:px-5 px-4 py-1.5 rounded-md text-base font-netflix font-medium cursor-pointer text-white bg-primary hover:bg-primary-dark transition-colors ease-in-out duration-300`}
      >
        Sign in
      </button>
    </div>
  );
};

export default Navbar;
