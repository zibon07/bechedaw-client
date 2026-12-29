import { ImageOff } from "lucide-react";
import Image from "next/image";

export default function ItemThumb({ src, className = "size-12" }) {
  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-xl bg-surface-secondary text-muted ${className}`}
    >
      {src ? (
        <Image src={src} alt="" fill sizes="96px" className="object-cover" />
      ) : (
        <ImageOff className="size-4" aria-hidden="true" />
      )}
    </span>
  );
}
