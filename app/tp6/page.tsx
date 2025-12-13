import { Metadata } from "next";
import TrabajoPractico6 from "./components/trabajoPractico6";

export const metadata: Metadata = {
  title: "Trabajo Práctico 6",
  description: "Resolución del TP5 de Análisis Numérico",
};

export default function TP5Page() {
  return (
    <div>
      <TrabajoPractico6 />
    </div>
  );
}
