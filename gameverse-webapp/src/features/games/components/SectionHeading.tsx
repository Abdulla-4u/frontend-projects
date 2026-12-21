const SectionHeading = ({
  title,
  description,
}: {
  title: string;
  description?: string;
}) => {
  return (
    <div>
      <h2 className="text-xl font-semibold tracking-tight text-white sm:text-[22px]">
        {title}
      </h2>

      {description && (
        <p className="mt-1.5 text-sm leading-6 text-zinc-500">{description}</p>
      )}
    </div>
  );
};

export default SectionHeading;