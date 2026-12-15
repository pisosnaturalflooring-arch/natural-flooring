import chrome from "../../components/natural-flooring/SiteChrome.module.css";
import { footer, footerLinks, links, navLinks, showrooms } from "../../components/natural-flooring/data";
import LotesNavidenos from "../../components/natural-flooring/lotes/LotesNavidenos";
import { lotes } from "../../components/natural-flooring/lotes/lotes.mjs";
import FooterSection from "../../components/natural-flooring/sections/FooterSection";
import HeaderSection from "../../components/natural-flooring/sections/HeaderSection";
import { GuirnaldaPagina } from "../../components/natural-flooring/navidad/NavidadHero";

export const metadata = {
  title: "Lotes navideños — Natural Flooring",
  description:
    "Liquidamos por lote pisos MDF y SPC por la remodelación del local: metros, precio del lote y precio por m². Solo en efectivo, abonando en el local.",
  alternates: { canonical: "/lotes-navidenos" },
};

export default async function LotesNavidenosRoute({ searchParams }) {
  // Solo en `next dev`: ?datos=peor|uno|vendidos|vacio cambia los lotes por los de prueba. En producción no se lee la URL y la página sigue estática.
  let prueba = null;
  if (process.env.NODE_ENV === "development") {
    const { datos = "demo" } = await searchParams;
    const [{ casos }, { default: DatosDePrueba }] = await Promise.all([import("../../components/natural-flooring/lotes/lotes.peor-caso.mjs"), import("../../components/natural-flooring/lotes/DatosDePrueba")]);
    prueba = { lotes: (casos[datos] ?? casos.demo)[1], selector: <DatosDePrueba actual={casos[datos] ? datos : "demo"} /> };
  }
  return (
    <main className={chrome.page}>
      <HeaderSection navLinks={navLinks} />
      <GuirnaldaPagina />
      <LotesNavidenos lotes={prueba?.lotes ?? lotes} />
      {prueba?.selector}
      <FooterSection footer={footer} footerLinks={footerLinks} showrooms={showrooms} instagramHref={links.instagram} whatsappHref={links.whatsappGeneral} />
    </main>
  );
}
