import { useEffect, useId, useRef, useState } from "react";
import { Check, CaretDown } from "@phosphor-icons/react";
import "./CustomSelect.css";

export interface SelectOption { label: string; value: string; }
interface CustomSelectProps {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  "aria-label": string;
}

const CustomSelect = ({ value, options, onChange, "aria-label": ariaLabel }: CustomSelectProps) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(Math.max(0, options.findIndex((option) => option.value === value)));
  const rootRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  const choose = (index: number) => {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    setActive(index);
    setOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) { setActive(Math.max(0, options.findIndex((option) => option.value === value))); setOpen(true); }
      else setActive((index) => (index + (event.key === "ArrowDown" ? 1 : options.length - 1)) % options.length);
    } else if (event.key === "Home" && open) {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End" && open) {
      event.preventDefault();
      setActive(options.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open) choose(active); else setOpen(true);
    } else if (event.key === "Escape") setOpen(false);
  };

  return (
    <div className="custom-select" ref={rootRef}>
      <button type="button" className="custom-select-trigger" aria-label={ariaLabel} aria-haspopup="listbox" aria-expanded={open} aria-controls={id} aria-activedescendant={open ? `${id}-option-${active}` : undefined} onClick={() => setOpen((current) => !current)} onKeyDown={handleKeyDown}>
        <span>{selected?.label ?? "Select"}</span><CaretDown size={14} weight="bold" aria-hidden="true" />
      </button>
      {open && <div className="custom-select-panel" id={id} role="listbox" aria-label={ariaLabel}>
        {options.map((option, index) => <div role="option" id={`${id}-option-${index}`} aria-selected={option.value === value} className={`custom-select-option${active === index ? " is-active" : ""}`} key={option.value} onMouseEnter={() => setActive(index)} onClick={() => choose(index)}>
          <span>{option.label}</span>{option.value === value && <Check size={15} weight="bold" aria-hidden="true" />}
        </div>)}
      </div>}
    </div>
  );
};

export default CustomSelect;
