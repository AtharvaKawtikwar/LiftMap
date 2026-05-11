type SectionHeaderProps = {
  title: string;
  action?: string;
};

export function SectionHeader({ title, action }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-[18px] font-bold text-white">{title}</h2>
      {action ? <span className="text-[13px] font-bold text-[#888888]">{action}</span> : null}
    </div>
  );
}
