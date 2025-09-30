import Image from "next/image";

const folderImages = [
  "/image/housing/fence_gqpcuu.jpg",
  "/image/housing/fence1_o0qhqa.jpg",
  "/image/housing/gate_mxs5mf.jpg",
  "/image/housing/gate1_za1lfj.jpg",
  "/image/housing/gutter_tebog5.jpg",
  "/image/housing/handrails_qtefxw.jpg",
  "/image/housing/igisenge_yqx9bo.webp",
  "/image/housing/igisenge1_vwresp.jpg",
  "/image/housing/igisenge2_obn37w.jpg",
  "/image/housing/urugi_eeirld.png",
  "/image/housing/urugi1_wfhunu.jpg",
];

export default function HousingGallery() {
  return (
    <div className="py-10">
      <h1 className="text-2xl font-semibold" style={{ color: "var(--brand-dark)" }}>Housing Components</h1>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {folderImages.map((src) => (
          <figure key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg border" style={{ borderColor: "#33333320" }}>
            <Image src={src} alt="Housing component" fill className="object-cover" />
          </figure>
        ))}
      </div>
    </div>
  );
}


