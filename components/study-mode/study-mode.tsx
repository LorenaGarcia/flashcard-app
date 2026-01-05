"use client";

import { useState, useRef, useEffect } from "react";
import Arrow from "@/public/assets/arrow";
import Shuffle from "@/public/assets/shuffle";

// Datos de ejemplo basados en tu imagen
const CATEGORIES = [
  { id: "art", label: "Art", count: 6 },
  { id: "geography", label: "Geography", count: 4 },
  { id: "history", label: "History", count: 1 },
  { id: "html", label: "HTML", count: 3 },
  { id: "js", label: "JavaScript", count: 14 },
  { id: "math", label: "Mathematics", count: 1 },
  { id: "science", label: "Science", count: 3 },
];

function StudyMode() {
  const [selected, setSelected] = useState<string[]>(["js"]);
  const [checkMastered, setCheckMastered] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleSelection = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const OnCheckMastered = () => {
    setCheckMastered((prev) => !prev);
  };

  return (
    <div className="grid h-full flex-1 grid-cols-1 justify-center gap-8 lg:grid-cols-[minmax(0,816px)_minmax(0,392px)]">
      <div className="flex flex-col border border-black shadow-md shadow-black">
        <div className="flex flex-row items-center justify-between border-b border-black p-[16px]">
          <div ref={dropdownRef} className="w-[200px] font-sans">
            <div
              onClick={() => setIsOpen(!isOpen)}
              className="flex w-full items-center justify-between rounded-[100px] border border-black px-4 py-3 text-lg font-bold text-black"
            >
              <span>All Categories</span>
              {isOpen ? (
                <span className="rotate-360 transform font-mono text-xl">
                  <Arrow />
                </span>
              ) : (
                <span className="rotate-180 transform font-mono text-xl">
                  <Arrow />
                </span>
              )}
            </div>

            {isOpen && (
              <div className="absolute m-[7px] w-[260px] overflow-hidden rounded-[8px] border border-black bg-white">
                <div className="flex flex-col">
                  {CATEGORIES.map((category) => {
                    const isSelected = selected.includes(category.id);

                    return (
                      <label
                        key={category.id}
                        className="group flex cursor-pointer items-center gap-3 border-b border-black px-4 py-3 transition-colors last:border-b-0 hover:bg-[#f5efe9]"
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={isSelected}
                          onChange={() => toggleSelection(category.id)}
                        />

                        <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded border-2 border-black transition-all">
                          {isSelected ? <Arrow /> : null}
                        </div>

                        <div className="flex items-baseline gap-1 text-black select-none">
                          <span className="text-lg leading-none font-semibold">
                            {category.label}
                          </span>
                          <span className="text-lg font-medium text-gray-500">
                            ({category.count})
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
          <label className="group flex cursor-pointer items-center gap-3 px-4 py-3">
            <input
              type="checkbox"
              className="sr-only"
              checked={checkMastered}
              onChange={OnCheckMastered}
            />
            <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded border-2 border-black transition-all">
              {checkMastered ? <Arrow /> : null}
            </div>
            <div className="flex items-baseline gap-1 text-black select-none">
              <span className="text-lg leading-none font-semibold">
                Hide Mastered
              </span>
            </div>
          </label>

          <div className="border-color: var(--color-black) flex h-[52px] w-[112px] flex-row items-center justify-between rounded-[100px] border px-[12px] py-[12px] shadow-md">
            <Shuffle />
            <div className="flex h-full items-center justify-center font-bold">
              Shuffle
            </div>
          </div>
        </div>

        <h2 className="font-bold">No cards to study</h2>
      </div>

      <div className="flex flex-col rounded-lg border border-black p-6 shadow-md shadow-black">
        <h2 className="font-bold">Study Statistics</h2>
        <p>Contenido...</p>
      </div>
    </div>
  );
}

export { StudyMode };
