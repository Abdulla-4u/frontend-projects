type MovieDetailItemProps = {
    label: string;
    value: string;
  };
  
  export default function MovieDetailItem({
    label,
    value,
  }: MovieDetailItemProps) {
    if (!value || value === "N/A") return null;
  
    return (
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
          {label}
        </p>
        <p className="mt-1 text-sm leading-6 text-zinc-200">
          {value}
        </p>
      </div>
    );
  }
  