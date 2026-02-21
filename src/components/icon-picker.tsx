"use client";

import { ICON_MAP, ALLOWED_ICON_NAMES, DEFAULT_ICON } from "@/lib/icons";

interface IconPickerProps {
  value: string;
  onChange: (icon: string) => void;
}

export function IconPicker({ value, onChange }: IconPickerProps) {
  return (
    <div className="grid grid-cols-10 gap-1.5">
      {ALLOWED_ICON_NAMES.map((name) => {
        const Icon = ICON_MAP[name];
        const isSelected = value === name;
        return (
          <button
            key={name}
            type="button"
            onClick={() => onChange(name)}
            className={`w-9 h-9 flex items-center justify-center border transition-colors cursor-pointer ${
              isSelected
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
            }`}
            title={name}
          >
            <Icon className="w-4 h-4" />
          </button>
        );
      })}
    </div>
  );
}
