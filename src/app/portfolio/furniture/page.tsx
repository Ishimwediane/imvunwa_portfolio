import Image from "next/image";

const folderImages = [
  "/image/furniture/bed3_oshfev.jpg",
  "/image/furniture/bed5_g4gve3.jpg",
  "/image/furniture/chair_h2mlzw.jpg",
  "/image/furniture/tv_ycqrfw.jpg",
  "/image/furniture/robe_ccbsb2.jpg",
  "/image/furniture/dish_uhzwyv.jpg",
];

export default function FurnitureGallery() {
  return (
    <div className="py-10">
      <h1 className="text-2xl font-semibold" style={{ color: "var(--brand-dark)" }}>Furniture</h1>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {folderImages.map((src) => (
          <figure key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg border" style={{ borderColor: "#33333320" }}>
            <Image src={src} alt="Furniture project" fill className="object-cover" />
          </figure>
        ))}
      </div>
    </div>
  );
}


