import { fetchTexto, fetchImagen, API_BASE_URL } from "../utils";

interface IncisoProps {
  setConsigna: (val: string) => void;
  setSalidaConsola: (val: string) => void;
  setExperiencia: (val: string) => void;
  setImagenes: (val: string[]) => void;
  setIsLoading: (val: boolean) => void;
}

export async function handleInciso2({
  setConsigna,
  setSalidaConsola,
  setExperiencia,
  setImagenes,
  setIsLoading,
}: IncisoProps) {
  setIsLoading(true);
  setImagenes([]);
  setConsigna("");
  setSalidaConsola("Simulando dinámica (RK45, Taylor, ABM4)...");
  setExperiencia("");

  try {
    const baseUrl = `${API_BASE_URL}/tp5/inciso-2`;

    // 1. TRIGGER
    const salidaRes = await fetchTexto(`${baseUrl}/console-output`);
    if (!salidaRes) throw new Error("Sin respuesta del servidor.");
    setSalidaConsola(salidaRes);

    // 2. TEXTOS
    const [consignaRes, expRes] = await Promise.all([
      fetchTexto(`${baseUrl}/consigna`),
      fetchTexto(`${baseUrl}/problemas`),
    ]);
    setConsigna(consignaRes);
    setExperiencia(expRes);

    // 3. IMÁGENES
    // Orden: Comparativa temporal -> Retrato de Fase -> Análisis de Error
    const listaEndpoints = [
      `${baseUrl}/grafico-comparativa`,
      `${baseUrl}/grafico-fase`,
      `${baseUrl}/grafico-error`,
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
    console.error("Error en TP5 Inciso 2:", error);
    setSalidaConsola("Error al simular las EDOs.");
  } finally {
    setIsLoading(false);
  }
}
