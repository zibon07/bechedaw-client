"use client";

import Image from "next/image";
import { useState } from "react";

export default function ListingGallery({ images, title }) {
  const [selected, setSelected] = useState(0);

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface">
        <Image
          src={images[selected]}
          alt={title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 700px"
          className="object-cover"
        />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-6 gap-3">
          {images.map((image, index) => (
            <li key={image}>
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-label={`Show photo ${index + 1} of ${images.length}`}
                aria-pressed={index === selected}
                className={`relative block aspect-square w-full cursor-pointer overflow-hidden rounded-lg border-2 ${
                  index === selected ? "border-accent" : "border-transparent"
                }`}
              >
                <Image src={image} alt="" fill sizes="110px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
