// lib/handlersTP4/inciso1.ts
import { fetchTexto, fetchImagen, API_BASE_URL } from "../utils";

interface IncisoProps {
  setConsigna: (val: string) => void;
  setSalidaConsola: (val: string) => void;
  setExperiencia: (val: string) => void;
  setImagenes: (val: string[]) => void;
  setIsLoading: (val: boolean) => void;
}

export async function handleInciso1({
  setConsigna,
  setSalidaConsola,
  setExperiencia,
  setImagenes,
  setIsLoading,
}: IncisoProps) {
  setIsLoading(true);
  setImagenes([]);
  setConsigna("");
  setSalidaConsola(
    "Procesando imágenes en el servidor... (Esto puede demorar unos segundos la primera vez)"
  );
  setExperiencia("");

  try {
    const baseUrl = `${API_BASE_URL}/tp4/inciso-1`;

    // 1. PASO CRÍTICO: Disparar procesamiento y esperar el texto.
    // Hasta que esto no vuelva, NO pedimos imágenes.
    const salidaRes = await fetchTexto(`${baseUrl}/console-output2`);

    if (!salidaRes)
      throw new Error("El servidor no respondió al procesamiento.");

    setSalidaConsola(salidaRes);

    // 2. Carga de textos auxiliares (rápido)
    const [consignaRes, expRes] = await Promise.all([
      fetchTexto(`${baseUrl}/consigna`),
      fetchTexto(`${baseUrl}/explicacion`),
    ]);
    setConsigna(consignaRes);
    setExperiencia(expRes);

    // 3. Carga SECUENCIAL de imágenes (Garantiza orden e integridad)
    const listaEndpoints = [
      `${baseUrl}/grafico-procesamiento`,
      `${baseUrl}/grafico-trayectoria`,
      `${baseUrl}/grafico-horizontal`,
    ];

    const imagenesCargadas: string[] = [];

    for (const url of listaEndpoints) {
      const imgUrl = await fetchImagen(url);
      if (imgUrl) {
        imagenesCargadas.push(imgUrl);
      }
    }

    setImagenes(imagenesCargadas);
  } catch (error) {
    console.error("Error en Inciso 1:", error);
    setSalidaConsola(
      "Ocurrió un error al procesar los datos. Intente nuevamente."
    );
  } finally {
    setIsLoading(false);
  }
}
