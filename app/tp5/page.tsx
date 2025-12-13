import { Metadata } from "next";
import TrabajoPractico5 from "./components/trabajoPractico5";

export const metadata: Metadata = {
  title: "Trabajo Práctico 5",
  description: "Resolución del TP5 de Análisis Numérico",
};

export default function TP5Page() {
  return (
    <div>
      <TrabajoPractico5 />
    </div>
  );
}
