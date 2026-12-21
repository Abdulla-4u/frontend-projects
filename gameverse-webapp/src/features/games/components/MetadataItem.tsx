const MetadataItem = ({ label, value }: { label: string; value: string }) => {
  return (
    <div>
      <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
        {label}
      </p>

      <p className="wrap-break-word text-sm leading-6 text-zinc-200">{value}</p>
    </div>
  );
};

export default MetadataItem;
