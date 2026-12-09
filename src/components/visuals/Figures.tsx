import Image from "next/image";
import type { Figure } from "@/data/content";

export function Figures({ items }: { items: Figure[] }) {
  return (
    <div className="figures">
      {items.map((item) => (
        <figure key={item.src}>
          <Image
            src={item.src}
            alt={item.alt}
            width={item.w}
            height={item.h}
          />
          <figcaption>{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
