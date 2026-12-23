import { Accordion } from "@szhsin/react-accordion";
import AccordionItem from "../Accordion/AccordionItem";
import { AccordionData } from "../../data/data";


export default function Faq() {
  return (
    <section className="w-full border-t border-white/10 bg-black px-4 pt-8 pb-16 sm:px-6 sm:pt-10 sm:pb-20 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="mb-5 font-netflix text-xl font-bold text-white sm:mb-6 sm:text-2xl">
          Frequently Asked Questions
        </h2>

        <Accordion transition transitionTimeout={200}>
          {AccordionData.map((item, index) => (
            <AccordionItem header={item.header} key={index}>
              <div className="whitespace-pre-line">{item.content}</div>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
