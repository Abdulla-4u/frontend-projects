import { AiOutlinePlus } from "react-icons/ai";
import { AccordionItem as Item } from "@szhsin/react-accordion";

type AccordionItemProps = {
  header: string;
} & Omit<React.ComponentProps<typeof Item>, "header">;

const AccordionItem = ({ header, ...rest }: AccordionItemProps) => {
  return (
    <Item
      {...rest}
      header={({ state: { isEnter } }) => (
        <div className="flex w-full items-center justify-between gap-4">
          <span>{header}</span>

          <AiOutlinePlus
            size={32}
            className={`shrink-0 transition-transform duration-300 ease-in-out ${
              isEnter ? "rotate-45" : "rotate-0"
            }`}
          />
        </div>
      )}
      className="mb-2 w-full"
      buttonProps={{
        className:
          "flex w-full cursor-pointer items-center rounded bg-[#2D2D2D] p-5 sm:p-6 text-left text-white font-netflix text-lg sm:text-2xl transition-colors duration-300 hover:bg-[#414141]",
      }}
      contentProps={{
        className:
          "bg-[#2D2D2D] border-t border-black transition-[height] duration-300 ease-in-out",
      }}
      panelProps={{
        className:
          "p-5 sm:p-6 font-netflix text-base sm:text-2xl text-white leading-relaxed",
      }}
    />
  );
};

export default AccordionItem;