// app/tp6/components/trabajoPractico6.tsx
"use client";

import { useState } from "react";
import { IncisoButton } from "@/components/incisoButton";
import { PanelAccordion } from "@/components/panelAccordion";
import { Skeleton } from "@/components/ui/skeleton";
import { LogoHoverCard } from "@/components/logoHoverCard";
import CarouselOrientation from "@/components/carousel";

// Importamos los handlers
import { handleIncisoA } from "@/lib/handlersTP6/inciso_a";
import { handleIncisoB } from "@/lib/handlersTP6/inciso_b";
import { handleIncisoC } from "@/lib/handlersTP6/inciso_c";
import { handleIncisoD } from "@/lib/handlersTP6/inciso_d";
import { handleIncisoE } from "@/lib/handlersTP6/inciso_e";
import { handleIncisoF } from "@/lib/handlersTP6/inciso_f";

const TrabajoPractico6 = () => {
  const [consigna, setConsigna] = useState("");
  const [salidaConsola, setSalidaConsola] = useState("");
  const [experiencia, setExperiencia] = useState("");
  const [imagenes, setImagenes] = useState<string[]>([]);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  // Estados de carga por inciso
  const [loadingA, setLoadingA] = useState(false);
  const [loadingB, setLoadingB] = useState(false);
  const [loadingC, setLoadingC] = useState(false);
  const [loadingD, setLoadingD] = useState(false);
  const [loadingE, setLoadingE] = useState(false);
  const [loadingF, setLoadingF] = useState(false);

  // Estados de completitud (para desbloquear F)
  const [doneA, setDoneA] = useState(false);
  const [doneB, setDoneB] = useState(false);
  const [doneC, setDoneC] = useState(false);
  const [doneD, setDoneD] = useState(false);
  const [doneE, setDoneE] = useState(false);

  const isAnyLoading =
    loadingA || loadingB || loadingC || loadingD || loadingE || loadingF;
  // Habilitar F solo si todos los anteriores terminaron
  const canRunF = doneA && doneB && doneC && doneD && doneE;

  const commonProps = {
    setConsigna,
    setSalidaConsola,
    setExperiencia,
    setImagenes,
  };

  return (
    <div className="flex flex-row w-full min-h-screen ">
      {/* Menú lateral */}
      <button
        onClick={() => setSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gray-800 text-white rounded-md"
      >
        ☰
      </button>

      <div
        className={`fixed top-0 left-0 h-full z-40 bg-gray-800 text-white p-6 transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 lg:static lg:flex lg:w-[250px] w-64 flex-col`}
      >
        <div className="absolute inset-0 z-[-1] bg-menu-lateral" />
        <LogoHoverCard />

        <ul className="space-y-4 mt-6 w-full">
          <li className="text-lg font-semibold px-2 text-justify">
            Flujo en medios porosos - Ecuación de Richards:
          </li>

          <li>
            <IncisoButton
              label="Inciso A (1D Lineal)"
              onClick={() =>
                handleIncisoA({
                  ...commonProps,
                  setIsLoading: setLoadingA,
                  setCompleted: setDoneA,
                })
              }
              isLoading={loadingA}
            />
          </li>
          <li>
            <IncisoButton
              label="Inciso B (Van Genuchten)"
              onClick={() =>
                handleIncisoB({
                  ...commonProps,
                  setIsLoading: setLoadingB,
                  setCompleted: setDoneB,
                })
              }
              isLoading={loadingB}
            />
          </li>
          <li>
            <IncisoButton
              label="Inciso C (Conv. 2D)"
              onClick={() =>
                handleIncisoC({
                  ...commonProps,
                  setIsLoading: setLoadingC,
                  setCompleted: setDoneC,
                })
              }
              isLoading={loadingC}
            />
          </li>
          <li>
            <IncisoButton
              label="Inciso D (Gota Circ.)"
              onClick={() =>
                handleIncisoD({
                  ...commonProps,
                  setIsLoading: setLoadingD,
                  setCompleted: setDoneD,
                })
              }
              isLoading={loadingD}
            />
          </li>
          <li>
            <IncisoButton
              label="Inciso E (Gota Elíp.)"
              onClick={() =>
                handleIncisoE({
                  ...commonProps,
                  setIsLoading: setLoadingE,
                  setCompleted: setDoneE,
                })
              }
              isLoading={loadingE}
            />
          </li>

          <br />
          <li>
            <button
              onClick={() =>
                handleIncisoF({ ...commonProps, setIsLoading: setLoadingF })
              }
              disabled={!canRunF || loadingF}
              className={`w-full py-2 px-4 rounded font-bold transition-colors ${
                canRunF
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
              }`}
            >
              {loadingF ? "Procesando..." : "Inciso F (Final)"}
            </button>
          </li>
        </ul>

        <footer className="mt-auto text-sm text-center">
          <br />
          <br />
          <br />
          Grupo 7: Bagnarol - Danelone - Farías - Paduli - Rafart
        </footer>
      </div>

      {/* Contenido principal */}
      <div className="flex-1 h-screen px-4 pt-10 lg:p-8 flex flex-col items-center overflow-y-auto">
        <div className="w-full max-w-5xl flex flex-col justify-start gap-6 pb-10">
          <h1 className="text-2xl font-bold text-center">
            T.P.6: Ecuación de Richards y Medios Porosos
          </h1>

          <PanelAccordion
            titulo="Consigna a resolver"
            contenido={consigna}
            placeholder="Seleccione un inciso."
          />

          <PanelAccordion
            titulo="Salida en consola"
            contenido={salidaConsola}
            placeholder="Resultados numéricos aquí."
          />

          <PanelAccordion
            titulo="Fundamentación y Conclusiones"
            contenido={experiencia}
            placeholder="Explicación teórica aquí."
          />

          {/* Gráficos */}
          <div className="w-full h-auto border rounded-md p-4 bg-background shadow-sm">
            <h2 className="text-xl font-semibold mb-2">Resultados Gráficos</h2>

            {imagenes.length === 0 && !isAnyLoading && (
              <p className="text-muted-foreground">
                No hay gráficos para mostrar.
              </p>
            )}

            {isAnyLoading && (
              <div className="flex gap-4 flex-wrap justify-center">
                {[...Array(2)].map((_, i) => (
                  <Skeleton
                    key={i}
                    className="h-[300px] w-[400px] rounded-xl"
                  />
                ))}
              </div>
            )}

            {imagenes.length > 0 && !isAnyLoading && (
              <CarouselOrientation images={imagenes} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrabajoPractico6;
