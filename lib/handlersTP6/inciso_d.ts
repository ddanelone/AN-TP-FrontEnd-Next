import { fetchTexto, fetchImagen, API_BASE_URL } from "../utils";
import { IncisoProps } from "./types";

export async function handleIncisoD({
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
  setSalidaConsola("Comparando 1D Cilíndrico vs 2D...");
  setExperiencia("");

  try {
    const baseUrl = `${API_BASE_URL}/tp6/inciso-d`;

    const [cons, sal, exp, img1, img2] = await Promise.all([
      fetchTexto(`${baseUrl}/consigna`),
      fetchTexto(`${baseUrl}/console-output`),
      fetchTexto(`${baseUrl}/explicacion`),
      fetchImagen(`${baseUrl}/grafico-1d`),
      fetchImagen(`${baseUrl}/grafico-2d`),
    ]);

    setConsigna(cons);
    setSalidaConsola(sal);
    setExperiencia(exp);

    const imgs = [];
    if (img1) imgs.push(img1);
    if (img2) imgs.push(img2);
    setImagenes(imgs);

    if (setCompleted) setCompleted(true);
  } catch (e) {
    console.error("Error TP6-D:", e);
    setSalidaConsola("Error en inciso D");
  } finally {
    setIsLoading(false);
  }
}
