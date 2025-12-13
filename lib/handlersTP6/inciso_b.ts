import { fetchTexto, fetchImagen, API_BASE_URL } from "../utils";
import { IncisoProps } from "./types";

export async function handleIncisoB({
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
  setSalidaConsola(
    "Simulando Van Genuchten (No lineal). Esto puede demorar unos segundos..."
  );
  setExperiencia("");

  try {
    const baseUrl = `${API_BASE_URL}/tp6/inciso-b`;

    // 1. Trigger de cálculo + consola
    const sal = await fetchTexto(`${baseUrl}/console-output`);
    setSalidaConsola(sal);

    // 2. Texto teórico
    const [cons, exp] = await Promise.all([
      fetchTexto(`${baseUrl}/consigna`),
      fetchTexto(`${baseUrl}/explicacion`),
    ]);

    setConsigna(cons);
    setExperiencia(exp);

    // 3. Imágenes
    const img1 = await fetchImagen(`${baseUrl}/grafico-perfiles`);
    const img2 = await fetchImagen(`${baseUrl}/grafico-boltzmann`);
    const img3 = await fetchImagen(`${baseUrl}/grafico-boltzmann-zoom`);

    const imgs = [];
    if (img1) imgs.push(img1);
    if (img2) imgs.push(img2);
    if (img3) imgs.push(img3);

    setImagenes(imgs);
    if (setCompleted) setCompleted(true);
  } catch (error) {
    console.error("Error TP6-B:", error);
    setSalidaConsola("Error en simulación B.");
  } finally {
    setIsLoading(false);
  }
}
