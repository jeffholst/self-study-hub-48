import { useState, useRef, useEffect } from "react";
import { Check, ChevronDown } from "lucide-react";

interface MultiSelectFilterProps {
  label: string;
  options: { value: string; label: string }[];
  selected: string[];
  onChange: (selected: string[]) => void;
  allLabel?: string;
}

const MultiSelectFilter = ({ label, options, selected, onChange, allLabel = "ALL" }: MultiSelectFilterProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isAll = selected.includes("ALL");

  const toggleAll = () => {
    onChange(isAll ? [] : ["ALL"]);
  };

  const toggleOption = (value: string) => {
    if (value === "ALL") return toggleAll();
    const newSelected = selected.filter(s => s !== "ALL");
    if (newSelected.includes(value)) {
      const result = newSelected.filter(s => s !== value);
      onChange(result.length === 0 ? ["ALL"] : result);
    } else {
      const result = [...newSelected, value];
      onChange(result.length === options.length ? ["ALL"] : result);
    }
  };

  const displayText = isAll
    ? allLabel
    : selected.length === 1
    ? options.find(o => o.value === selected[0])?.label || selected[0]
    : `${selected.length} selected`;

  return (
    <div ref={ref} className="relative">
      <label className="block text-sm font-medium text-muted-foreground mb-1">{label}</label>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full min-w-[180px] px-3 py-2 text-sm bg-card border border-border rounded-md hover:border-primary/50 transition-colors"
      >
        <span className="truncate">{displayText}</span>
        <ChevronDown className="w-4 h-4 ml-2 text-muted-foreground" />
      </button>
      {open && (
        <div className="absolute z-50 mt-1 w-full bg-card border border-border rounded-md shadow-lg max-h-60 overflow-auto">
          <button
            onClick={() => toggleOption("ALL")}
            className="flex items-center w-full px-3 py-2 text-sm hover:bg-muted transition-colors"
          >
            <span className={`w-4 h-4 mr-2 border rounded flex items-center justify-center ${isAll ? "bg-primary border-primary" : "border-border"}`}>
              {isAll && <Check className="w-3 h-3 text-primary-foreground" />}
            </span>
            {allLabel}
          </button>
          {options.map(opt => {
            const checked = isAll || selected.includes(opt.value);
            return (
              <button
                key={opt.value}
                onClick={() => toggleOption(opt.value)}
                className="flex items-center w-full px-3 py-2 text-sm hover:bg-muted transition-colors"
              >
                <span className={`w-4 h-4 mr-2 border rounded flex items-center justify-center ${checked ? "bg-primary border-primary" : "border-border"}`}>
                  {checked && <Check className="w-3 h-3 text-primary-foreground" />}
                </span>
                {opt.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MultiSelectFilter;
