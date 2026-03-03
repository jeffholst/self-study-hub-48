import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface Props {
  items: string[];
  label: string;
}

const CoursesClassesPopover = ({ items, label }: Props) => {
  if (items.length === 1) {
    return <span className="text-sm">{items[0]}</span>;
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="text-sm font-medium text-primary underline underline-offset-2 hover:text-primary/80 transition-colors">
          {label} ({items.length})
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-2">
        <ul className="space-y-1">
          {items.map((item, i) => (
            <li key={i} className="text-sm px-2 py-1">{item}</li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
};

export default CoursesClassesPopover;
