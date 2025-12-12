import { fetchTexto, fetchImagen, API_BASE_URL } from "../utils";

interface IncisoProps {
  setConsigna: (val: string) => void;
  setSalidaConsola: (val: string) => void;
  setExperiencia: (val: string) => void;
  setImagenes: (val: string[]) => void;
  setIsLoading: (val: boolean) => void;
}

export async function handleInciso3({
  setConsigna,
  setSalidaConsola,
  setExperiencia,
  setImagenes,
  setIsLoading,
}: IncisoProps) {
  setIsLoading(true);
  setImagenes([]);
  setConsigna("");
  setSalidaConsola("Analizando variables físicas (Energía, Simetría)...");
  setExperiencia("");

  try {
    const baseUrl = `${API_BASE_URL}/tp4/inciso-3`;

    // 1. Trigger y espera
    const salidaRes = await fetchTexto(`${baseUrl}/console-output`);
    if (!salidaRes) throw new Error("Sin respuesta del servidor.");
    setSalidaConsola(salidaRes);

    // 2. Textos
    const [consignaRes, expRes] = await Promise.all([
      fetchTexto(`${baseUrl}/consigna`),
      fetchTexto(`${baseUrl}/explicacion`),
    ]);
    setConsigna(consignaRes);
    setExperiencia(expRes);

    // 3. Imágenes Secuenciales
    const listaEndpoints = [
      `${baseUrl}/grafico-sf`,
      `${baseUrl}/grafico-simetria`,
      `${baseUrl}/grafico-energia`,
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
    console.error("❌ Error en Inciso 3:", error);
    setSalidaConsola("Error de comunicación.");
  } finally {
    setIsLoading(false);
  }
}
