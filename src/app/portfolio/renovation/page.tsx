import Image from "next/image";

const images = [
  "/image/project1.jpg",
  "/image/project5.jpg",
  "/image/project6.jpg",
  "/image/painting.jpg",
  "/image/paint.jpg",
  "/image/execution.jpg",
];

export default function RenovationGallery() {
  return (
    <div className="py-10">
      <h1 className="text-2xl font-semibold" style={{ color: "var(--brand-dark)" }}>Renovation Projects</h1>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((src) => (
          <figure key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg border" style={{ borderColor: "#33333320" }}>
            <Image src={src} alt="Renovation project" fill className="object-cover" />
          </figure>
        ))}
      </div>
    </div>
  );
}


