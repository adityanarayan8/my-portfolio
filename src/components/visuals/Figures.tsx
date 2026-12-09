import Image from "next/image";
import type { Figure } from "@/data/content";

export function Figures({ items }: { items: Figure[] }) {
  return (
    <div className="figures">
      {items.map((item) => (
        <figure key={item.images[0].src}>
          <div className={item.images.length > 1 ? "figure-row is-pair" : "figure-row"}>
            {item.images.map((shot) => (
              <Image
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                width={shot.w}
                height={shot.h}
              />
            ))}
          </div>
          <figcaption>{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
