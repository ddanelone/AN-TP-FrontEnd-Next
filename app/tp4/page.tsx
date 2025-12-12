import { Metadata } from "next";
import TrabajoPractico4 from "./components/trabajoPractico4";

export const metadata: Metadata = {
  title: "Trabajo Práctico 4",
  description: "Resolución del TP4 de Análisis Numérico",
};

export default function TP4Page() {
  return (
    <div>
      <TrabajoPractico4 />
    </div>
  );
}
