import { fetchTexto, fetchImagen, API_BASE_URL } from "../utils";
import { IncisoProps } from "./types";

export async function handleIncisoA({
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
  setSalidaConsola("Procesando Inciso A (Difusión Lineal 1D)...");
  setExperiencia("");

  try {
    const baseUrl = `${API_BASE_URL}/tp6/inciso-a`;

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
  } catch (error) {
    console.error("Error TP6-A:", error);
    setSalidaConsola("Error de conexión con el servidor.");
  } finally {
    setIsLoading(false);
  }
}
