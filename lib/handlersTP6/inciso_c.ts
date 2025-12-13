import { fetchTexto, fetchImagen, API_BASE_URL } from "../utils";
import { IncisoProps } from "./types";

export async function handleIncisoC({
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
  setSalidaConsola("Analizando convergencia 2D...");
  setExperiencia("");

  try {
    const baseUrl = `${API_BASE_URL}/tp6/inciso-c`;

    const [cons, sal, exp, img] = await Promise.all([
      fetchTexto(`${baseUrl}/consigna`),
      fetchTexto(`${baseUrl}/console-output`),
      fetchTexto(`${baseUrl}/explicacion`),
      fetchImagen(`${baseUrl}/grafico-error`),
    ]);

    // Markdown + LaTeX crudo → MarkdownRenderer
    setConsigna(cons);
    setExperiencia(exp);

    // Texto plano → <pre>
    setSalidaConsola(sal);

    if (img) setImagenes([img]);

    if (setCompleted) setCompleted(true);
  } catch (e) {
    console.error(e);
    setSalidaConsola("Error en inciso C");
  } finally {
    setIsLoading(false);
  }
}
