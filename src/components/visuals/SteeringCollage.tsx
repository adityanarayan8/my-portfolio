import Image from "next/image";

type Shot = { src: string; alt: string; w: number; h: number };

const ROWS: Shot[][] = [
  [
    {
      src: "/steering/01.webp",
      alt: "Surface EMG sensors taped along a forearm and hand",
      w: 1076,
      h: 484,
    },
    {
      src: "/steering/05.webp",
      alt: "The car running a course of cones on a wet track",
      w: 1400,
      h: 785,
    },
  ],
  [
    {
      src: "/steering/02.webp",
      alt: "A driver in a helmet and racing suit at the track",
      w: 788,
      h: 1400,
    },
    {
      src: "/steering/04.webp",
      alt: "The car on a wet practice track at Formula SAE Michigan",
      w: 1400,
      h: 788,
    },
    {
      src: "/steering/03.webp",
      alt: "The steering wheel resting on the nose of the car",
      w: 788,
      h: 1400,
    },
  ],
  [
    {
      src: "/steering/06.webp",
      alt: "Three team members sitting in the grass against the side of the car",
      w: 852,
      h: 1150,
    },
    {
      src: "/steering/07.webp",
      alt: "The team crowded around the car in the paddock",
      w: 1400,
      h: 788,
    },
  ],
];

function Mosaic({ rows }: { rows: Shot[][] }) {
  return (
    <div className="mosaic">
      {rows.map((row) => {
        const spread = row.reduce((sum, shot) => sum + shot.w / shot.h, 0);
        return (
          <div
            key={row[0].src}
            className="mosaic-row"
            style={{ aspectRatio: spread }}
          >
            {row.map((shot) => (
              <figure key={shot.src} style={{ flexGrow: shot.w / shot.h }}>
                <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} />
              </figure>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export function SteeringCollage() {
  return <Mosaic rows={ROWS.slice(0, 2)} />;
}

export function SteeringExtra() {
  return <Mosaic rows={ROWS.slice(2)} />;
}
