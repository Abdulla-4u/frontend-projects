interface PlatformIconsProps {
  platforms?: string[];
  max?: number;
}

const platformIcons = [
  {
    match: (name: string) => name.includes("playstation"),
    src: "/icons/playstation.svg",
  },
  {
    match: (name: string) => name.includes("xbox"),
    src: "/icons/xbox.svg",
  },
  {
    match: (name: string) => name.includes("nintendo"),
    src: "/icons/nintendo.svg",
  },
  {
    match: (name: string) => name.includes("pc"),
    src: "/icons/pc.svg",
  },
  {
    match: (name: string) => name.includes("mac"),
    src: "/icons/mac.svg",
  },
  {
    match: (name: string) => name.includes("linux"),
    src: "/icons/linux.svg",
  },
  {
    match: (name: string) => name.includes("android"),
    src: "/icons/android.svg",
  },
  {
    match: (name: string) => name.includes("ios"),
    src: "/icons/mac.svg",
  },
];

const PlatformIcons = ({
  platforms = [],
  max = 5,
}: PlatformIconsProps) => {
  const uniquePlatforms = [...new Set(platforms)];

  const visiblePlatforms = uniquePlatforms
    .map((name) => {
      const normalizedName = name.toLowerCase();

      const matchedIcon = platformIcons.find((item) =>
        item.match(normalizedName),
      );

      return matchedIcon
        ? { name, src: matchedIcon.src }
        : null;
    })
    .filter((item) => item !== null);

  if (!visiblePlatforms.length) return null;

  return (
    <div className="flex items-center gap-2">
      {visiblePlatforms.slice(0, max).map(({ name, src }) => (
        <img
          key={name}
          src={src}
          alt={name}
          title={name}
          loading="lazy"
          className="h-3.75 w-3.75 object-contain opacity-65 transition-opacity hover:opacity-100"
        />
      ))}

      {visiblePlatforms.length > max && (
        <span className="text-[10px] text-zinc-500">
          +{visiblePlatforms.length - max}
        </span>
      )}
    </div>
  );
};

export default PlatformIcons;
