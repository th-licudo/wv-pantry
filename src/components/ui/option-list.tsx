"use client";

import type { ComponentType } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/**
 * Shared look for every popover that presents a list of choices — form
 * comboboxes, toolbar filter pills, country pickers, command lists. Keep new
 * pickers on these classes so the popovers stay identical across the CRM.
 */
export const OPTION_ROW_CLASS =
  "flex w-full cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-left text-sm font-normal select-none hover:bg-muted data-highlighted:bg-muted data-selected:bg-muted";

/**
 * Applied on top of OPTION_ROW_CLASS for the row holding the current value —
 * pickers mark the selection with this tint instead of a check icon.
 */
export const OPTION_SELECTED_CLASS = "bg-accent-4/70";


/** Scrolling container the option rows live in. */
export const OPTION_LIST_CLASS =
  "flex max-h-60 flex-col gap-1 overflow-y-auto scrollbar-thin px-1 pb-2";

/** Placeholder row shown when a search filters everything out. */
export const OPTION_EMPTY_CLASS = "px-2 py-1.5 text-sm text-muted-foreground";

export type OptionSearchInputProps = Readonly<{
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  /** Wrapper around icon + input. */
  className?: string;
  /** The input itself — merged over the defaults, so height and padding can be overridden. */
  inputClassName?: string;
  /** Leading icon component. Pass `null` to drop it (padding collapses too). */
  icon?: ComponentType<{ className?: string }> | null;
  iconClassName?: string;
}>;

/** Search box shown above an option list. */
export function OptionSearchInput({
  value,
  onChange,
  placeholder = "Search",
  className,
  inputClassName,
  icon: Icon = Search,
  iconClassName,
}: OptionSearchInputProps) {
  return (
    <div className={cn("relative mt-1", className)}>
      {Icon && (
        <Icon
          className={cn(
            "absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-accent-5",
            iconClassName,
          )}
        />
      )}
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "h-8 border-none md:text-sm focus-visible:ring-0",
          Icon ? "pl-8" : "pl-2.5",
          inputClassName,
        )}
      />
    </div>
  );
}
