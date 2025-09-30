import Image from "next/image";

type GalleryCard = {
  href: string;
  title: string;
  img: string;
};

export default function PortfolioHub() {
  const cards: GalleryCard[] = [
    { href: "/portfolio/renovation", title: "Renovation Projects", img: "/image/painting.jpg" },
    { href: "/portfolio/housing", title: "Housing Components", img: "/image/housing/fence_gqpcuu.jpg" },
    { href: "/portfolio/furniture", title: "Furniture", img: "/image/furniture/bed3_oshfev.jpg" },
    { href: "/portfolio/machines", title: "Machines", img: "/image/machines/imachini_sbunsq.jpg" },
  ];

  return (
    <div className="py-10">
      <div className="text-center">
        <h1 className="text-3xl font-semibold" style={{ color: "var(--brand-dark)" }}>Portfolio</h1>
        <p className="mt-2 text-sm text-[#333333]">Choose a category to view the full gallery.</p>
      </div>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <a key={card.href} href={card.href} className="group block rounded-2xl border bg-white overflow-hidden hover:shadow-md transition-shadow" style={{ borderColor: "#33333320" }}>
            <div className="relative aspect-[4/3]">
              <Image src={card.img} alt={card.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </div>
            <div className="p-4">
              <p className="font-semibold" style={{ color: "var(--brand-dark)" }}>{card.title}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}


