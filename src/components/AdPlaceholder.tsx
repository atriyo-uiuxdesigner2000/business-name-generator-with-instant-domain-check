interface AdPlaceholderProps {
  label?: string;
}

export function AdPlaceholder({ label = 'Ad Space (Responsive)' }: AdPlaceholderProps) {
  return (
    <aside
      aria-label={label}
      className="no-print w-full my-8 sm:my-10"
    >
      <div className="w-full h-[100px] sm:h-[90px] bg-[#F3F1EC] border border-dashed border-[#DCD8CE] rounded-xl flex items-center justify-center px-4">
        <span className="text-xs font-medium text-[#6B7280] tracking-wide">
          {label}
        </span>
      </div>
    </aside>
  );
}
