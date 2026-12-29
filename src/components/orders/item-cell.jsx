import Link from "next/link";
import ItemThumb from "./item-thumb";

export default function ItemCell({ title, image, href, detail }) {
  return (
    <div className="flex min-w-0 items-center gap-3 text-left md:min-w-52">
      <ItemThumb src={image} />
      <div className="min-w-0">
        {href ? (
          <Link href={href} className="line-clamp-2 font-medium hover:text-accent hover:underline">
            {title}
          </Link>
        ) : (
          <p className="line-clamp-2 font-medium">{title}</p>
        )}
        {detail && <p className="text-muted">{detail}</p>}
      </div>
    </div>
  );
}
