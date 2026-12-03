import { OverviewDetails } from "../../data/data";

type OverviewDetailsType = {
  title: string;
  description: string;
  icon: React.FC;
};

const Card = ({ title, description, icon: Icon }: OverviewDetailsType) => {
  return (
    <div className="flex w-full flex-col justify-between gap-8 rounded-xl bg-gradient-to-b from-[#1A2042] to-[#1F1324] p-5 sm:p-6">
      <div>
        <h3 className="mb-3 font-netflix text-xl font-bold text-white sm:text-2xl">
          {title}
        </h3>

        <p className="font-netflix text-sm leading-relaxed font-normal text-gray-300 sm:text-base">
          {description}
        </p>
      </div>

      <div className="ml-auto shrink-0">
        <Icon />
      </div>
    </div>
  );
};

const Overview = () => {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl mt-10 sm:mt-14 pb-12 sm:pb-16">
        <h2 className="mb-5 font-netflix text-xl font-bold text-white sm:mb-6 sm:text-2xl">
          More Reasons to Join
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {OverviewDetails.map((item, i) => (
            <Card
              key={i}
              title={item.title}
              description={item.description}
              icon={item.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Overview;