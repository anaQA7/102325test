"use client";

import { useState } from "react";
import { Waves, Home, Sparkles, Mountain, TreePine, Castle, Ship, Tent } from "lucide-react";

const categories = [
  { id: "beachfront", name: "Beachfront", icon: Waves },
  { id: "cabins", name: "Cabins", icon: TreePine },
  { id: "luxury", name: "Luxury", icon: Sparkles },
  { id: "mountains", name: "Mountains", icon: Mountain },
  { id: "countryside", name: "Countryside", icon: Home },
  { id: "castles", name: "Castles", icon: Castle },
  { id: "boats", name: "Boats", icon: Ship },
  { id: "camping", name: "Camping", icon: Tent },
];

export default function CategoryFilters() {
  const [selected, setSelected] = useState("beachfront");

  return (
    <div className="border-b bg-white sticky top-16 z-40">
      <div className="container px-6 py-4">
        <div className="flex gap-8 overflow-x-auto scrollbar-hide">
          {categories.map((category) => {
            const Icon = category.icon;
            const isSelected = selected === category.id;
            
            return (
              <button
                key={category.id}
                onClick={() => setSelected(category.id)}
                className={`flex flex-col items-center gap-2 pb-3 border-b-2 transition-all min-w-fit ${
                  isSelected
                    ? "border-gray-900 opacity-100"
                    : "border-transparent opacity-60 hover:opacity-100 hover:border-gray-300"
                }`}
              >
                <Icon className="h-6 w-6" />
                <span className="text-xs font-semibold whitespace-nowrap">
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}