import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';

interface CustomSelectProps {
  id: string;
  labelId?: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}

export default function CustomSelect({
  id,
  labelId,
  options,
  value,
  onChange,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(() =>
    Math.max(0, options.indexOf(value))
  );
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const openMenu = () => {
    const idx = options.indexOf(value);
    setHighlightedIndex(idx >= 0 ? idx : 0);
    setOpen(true);
  };

  const selectOption = (option: string) => {
    onChange(option);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex((prev) => (prev + 1) % options.length);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex((prev) => (prev - 1 + options.length) % options.length);
        break;
      case 'Home':
        e.preventDefault();
        setHighlightedIndex(0);
        break;
      case 'End':
        e.preventDefault();
        setHighlightedIndex(options.length - 1);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (options[highlightedIndex]) {
          selectOption(options[highlightedIndex]);
        }
        break;
      case 'Escape':
        e.preventDefault();
        setOpen(false);
        break;
      case 'Tab':
        setOpen(false);
        break;
    }
  };

  return (
    <div ref={containerRef} className="relative mt-2">
      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-listbox`}
        aria-labelledby={labelId ? `${labelId} ${id}` : undefined}
        aria-activedescendant={open ? `${id}-option-${highlightedIndex}` : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleKeyDown}
        className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border bg-[#09080C] px-4 py-3 text-left text-[14px] text-[#F4F2F8] transition-all duration-200 focus:outline-none motion-reduce:transition-none ${
          open
            ? 'border-[#C3A2F7] ring-1 ring-[#C3A2F7]/25'
            : 'border-white/[0.12] hover:border-white/[0.24] focus-visible:border-[#C3A2F7] focus-visible:ring-1 focus-visible:ring-[#C3A2F7]/25'
        }`}
      >
        <span className="truncate">{value}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
            open ? 'rotate-180 text-[#C3A2F7]' : 'text-[#948FA6]'
          }`}
        />
      </button>

      {open && (
        <ul
          id={`${id}-listbox`}
          role="listbox"
          aria-labelledby={labelId}
          className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-white/[0.12] bg-[#15131E] p-1.5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.92),0_0_32px_-18px_rgba(184,146,242,0.38)] backdrop-blur-md"
        >
          {options.map((option, index) => {
            const isSelected = option === value;
            const isHighlighted = index === highlightedIndex;
            return (
              <li
                key={option}
                id={`${id}-option-${index}`}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlightedIndex(index)}
                onMouseDown={(e) => {
                  // Prevent trigger blur before selection fires
                  e.preventDefault();
                }}
                onClick={() => selectOption(option)}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-[13.5px] leading-snug transition-colors duration-150 motion-reduce:transition-none ${
                  isSelected
                    ? 'bg-[#B892F2]/16 font-medium text-white'
                    : isHighlighted
                      ? 'bg-white/[0.06] text-white'
                      : 'text-[#F4F2F8]/78'
                }`}
              >
                <span className="truncate">{option}</span>
                {isSelected && (
                  <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-[#C3A2F7]" />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
