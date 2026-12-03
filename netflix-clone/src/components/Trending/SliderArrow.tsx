import { MdChevronLeft, MdChevronRight } from "react-icons/md";

type SliderArrowProps = {
  direction: "left" | "right";
  onClick: () => void;
};

const SliderArrow = ({ direction, onClick }: SliderArrowProps) => {
  const isLeft = direction === "left";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isLeft ? "Previous movies" : "Next movies"}
      className={`absolute ${
        isLeft ? "left-0" : "right-0"
      } top-1/2 z-20 -translate-y-1/2 ${
        isLeft ? "rounded-r-lg" : "rounded-l-lg"
      } flex h-10 w-8 cursor-pointer items-center justify-center rounded-lg bg-[#1A1A1A] text-white transition-colors hover:bg-[#333333] sm:h-[120px] sm:w-[28px]`}
    >
      {isLeft ? (
        <MdChevronLeft className="text-2xl sm:text-4xl" />
      ) : (
        <MdChevronRight className="text-2xl sm:text-4xl" />
      )}
    </button>
  );
};

export default SliderArrow;

{
  /* <button
      type="button"
      onClick={onClick}
      aria-label={isLeft ? "Previous movies" : "Next movies"}
      className={`absolute ${
        isLeft ? "left-0 rounded-r-md" : "right-0 rounded-l-md"
      } top-1/2 z-20 flex h-12 w-9 -translate-y-1/2 items-center justify-center bg-black/70 text-white transition-colors hover:bg-black/90 sm:h-16 sm:w-10`}
    >
      {isLeft ? (
        <MdChevronLeft className="text-3xl sm:text-4xl" />
      ) : (
        <MdChevronRight className="text-3xl sm:text-4xl" />
      )}
    </button> */
}
