// lib/handlersTP1/inciso2.ts
import { fetchTexto, fetchImagen, API_BASE_URL } from "../utils";

export async function handleInciso2({
  setConsigna,
  setSalidaConsola,
  setImagenes,
  setExperiencia,
  setIsLoading,
}: {
  setConsigna: (val: string) => void;
  setSalidaConsola: (val: string) => void;
  setImagenes: (val: string[]) => void;
  setExperiencia: (val: string) => void;
  setIsLoading: (val: boolean) => void;
}) {
  try {
    // 1. Limpiamos el estado y activamos el loader
    setConsigna("");
    setSalidaConsola("");
    setExperiencia("");
    setImagenes([]);
    setIsLoading(true);

    // 2. Hacemos todas las peticiones en paralelo (Bloqueante)
    // El loader no se irá hasta que el texto Y la imagen se hayan descargado.
    const [consignaTexto, explicacionTexto, problemasTexto, imgZoomUrl] =
      await Promise.all([
        fetchTexto(`${API_BASE_URL}/tp1/inciso-2/consigna`),
        fetchTexto(`${API_BASE_URL}/tp1/inciso-2/explicacion`),
        fetchTexto(`${API_BASE_URL}/tp1/inciso-2/problemas`),
        // Usamos tu utilidad fetchImagen que ya maneja el blob y el objectURL
        fetchImagen(`${API_BASE_URL}/tp1/inciso-2/grafico-zoom`),
      ]);

    // 3. Actualizamos el estado de una sola vez
    setConsigna(consignaTexto || "Error cargando consigna.");
    setSalidaConsola(explicacionTexto || "Error cargando explicación.");
    setExperiencia(problemasTexto || "Error cargando análisis.");

    // Verificamos si la imagen llegó correctamente
    if (imgZoomUrl) {
      setImagenes([imgZoomUrl]);
    } else {
      console.warn("La imagen del gráfico zoom no se pudo cargar.");
      setImagenes([]);
    }
  } catch (error) {
    console.error("Error general en handleInciso2 (TP1):", error);
    setExperiencia("Ocurrió un error inesperado al cargar los datos.");
  } finally {
    // 4. Desactivamos el loader solo cuando todo terminó
    setIsLoading(false);
  }
}
