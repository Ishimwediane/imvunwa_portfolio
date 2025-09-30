import Image from "next/image";

const folderImages = [
  "/image/machines/imachini_sbunsq.jpg",
  "/image/machines/imachini2_sqmkr7.jpg",
  "/image/machines/imbabura_gcgs7q.jpg",
  "/image/machines/isombe_ek6jyo.jpg",
];

export default function MachinesGallery() {
  return (
    <div className="py-10">
      <h1 className="text-2xl font-semibold" style={{ color: "var(--brand-dark)" }}>Machines</h1>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {folderImages.map((src) => (
          <figure key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg border" style={{ borderColor: "#33333320" }}>
            <Image src={src} alt="Machine" fill className="object-cover" />
          </figure>
        ))}
      </div>
    </div>
  );
}


