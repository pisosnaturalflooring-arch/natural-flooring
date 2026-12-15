import { casos } from "./lotes.peor-caso.mjs";

/** Selector de datos de prueba, solo en `next dev`. No es parte del diseño. */
export default function DatosDePrueba({ actual }) {
  return (
    <nav aria-label="Datos de prueba" style={{ position: "fixed", zIndex: 1000, bottom: 16, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 2, padding: 3, borderRadius: 999, background: "#e5e5e5", font: "13px system-ui, sans-serif", boxShadow: "0 1px 4px rgba(0,0,0,.2)" }}>
      {Object.entries(casos).map(([id, [nombre]]) => (
        <a key={id} href={id === "demo" ? "?" : `?datos=${id}`} style={{ padding: "6px 12px", borderRadius: 999, color: "#222", textDecoration: "none", background: id === actual ? "#fff" : "transparent", whiteSpace: "nowrap" }}>{nombre}</a>
      ))}
    </nav>
  );
}
