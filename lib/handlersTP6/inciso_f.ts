import { fetchTexto, fetchImagen, API_BASE_URL } from "../utils";
import { IncisoProps } from "./types";

export async function handleIncisoF({
  setConsigna,
  setSalidaConsola,
  setExperiencia,
  setImagenes,
  setIsLoading,
}: IncisoProps) {
  setIsLoading(true);
  setImagenes([]);
  setConsigna("");
  setSalidaConsola("Calculando métricas de performance...");
  setExperiencia("");

  try {
    const baseUrl = `${API_BASE_URL}/tp6/inciso-f`;

    const [cons, sal, exp, img] = await Promise.all([
      fetchTexto(`${baseUrl}/consigna`),
      fetchTexto(`${baseUrl}/console-output`),
      fetchTexto(`${baseUrl}/explicacion`),
      fetchImagen(`${baseUrl}/grafico-costos`),
    ]);

    setConsigna(cons);
    setSalidaConsola(sal);
    setExperiencia(exp);

    if (img) setImagenes([img]);
  } catch (e) {
    console.error("Error TP6-F:", e);
    setSalidaConsola(
      "Error al cargar costos (¿Ejecutaste los incisos anteriores?)"
    );
  } finally {
    setIsLoading(false);
  }
}
