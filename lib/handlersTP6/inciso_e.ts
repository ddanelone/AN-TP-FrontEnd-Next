import { fetchTexto, fetchImagen, API_BASE_URL } from "../utils";
import { IncisoProps } from "./types";

export async function handleIncisoE({
  setConsigna,
  setSalidaConsola,
  setExperiencia,
  setImagenes,
  setIsLoading,
  setCompleted,
}: IncisoProps) {
  setIsLoading(true);
  setImagenes([]);
  setConsigna("");
  setSalidaConsola("Simulando Gota Elíptica...");
  setExperiencia("");

  try {
    const baseUrl = `${API_BASE_URL}/tp6/inciso-e`;

    const [cons, sal, exp, img] = await Promise.all([
      fetchTexto(`${baseUrl}/consigna`),
      fetchTexto(`${baseUrl}/console-output`),
      fetchTexto(`${baseUrl}/explicacion`),
      fetchImagen(`${baseUrl}/grafico`),
    ]);

    setConsigna(cons);
    setSalidaConsola(sal);
    setExperiencia(exp);

    if (img) setImagenes([img]);
    if (setCompleted) setCompleted(true);
  } catch (e) {
    console.error("Error TP6-E:", e);
    setSalidaConsola("Error en inciso E");
  } finally {
    setIsLoading(false);
  }
}
