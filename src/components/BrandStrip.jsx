import assuresoft from "../assets/marcas/assuresoft.webp";
import globalTecno from "../assets/marcas/global-tecno-academy.webp";
import google from "../assets/marcas/google.svg";
import greencloud from "../assets/marcas/greencloud.webp";
import honor from "../assets/marcas/honor.svg";
import wallbit from "../assets/marcas/wallbit.svg";
import { brands } from "../data/mediaKit";
import "./BrandStrip.css";

// Logos oficiales; el CSS los pasa a blanco. withName: el logo es solo un símbolo y necesita el nombre al lado.
const logos = {
  HONOR: { src: honor },
  Wallbit: { src: wallbit },
  "Google Partner": { src: google },
  GreenCloud: { src: greencloud, withName: true },
  AssureSoft: { src: assuresoft },
  "Global Tecno Academy": { src: globalTecno, withName: true },
};

// La lista va dos veces para que el movimiento sea continuo; la copia no la leen los lectores de pantalla.
export default function BrandStrip({ label }) {
  return <div className="brand-strip">
    <p className="brand-strip-label">{label}</p>
    <div className="brand-strip-window"><div className="brand-strip-track">
      {[false, true].map((copy) => <ul key={String(copy)} aria-hidden={copy || undefined}>{brands.map((name) => {
        const { src, withName } = logos[name];
        return <li key={name}><img src={src} alt={withName || copy ? "" : name} />{withName && <span>{name}</span>}</li>;
      })}</ul>)}
    </div></div>
  </div>;
}
