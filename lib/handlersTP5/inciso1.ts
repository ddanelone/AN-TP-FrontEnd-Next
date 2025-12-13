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
  setImagenes([]); // Limpiar para skeleton
  setConsigna("");
  setSalidaConsola(
    "Procesando geometría de la gota e integrando perfiles... (Aguarde)"
  );
  setExperiencia("");

  try {
    const baseUrl = `${API_BASE_URL}/tp5/inciso-1`;

    // 1. TRIGGER: Forzar procesamiento pesado
    const salidaRes = await fetchTexto(`${baseUrl}/console-output`);
    if (!salidaRes) throw new Error("Sin respuesta del servidor.");
    setSalidaConsola(salidaRes);

    // 2. TEXTOS: Consigna y Problemas
    const [consignaRes, expRes] = await Promise.all([
      fetchTexto(`${baseUrl}/consigna`),
      fetchTexto(`${baseUrl}/problemas`),
    ]);
    setConsigna(consignaRes);
    setExperiencia(expRes);

    // 3. IMÁGENES: Carga secuencial
    // Orden lógico: Volumen primero, luego el perfil detallado del Frame 80
    const listaEndpoints = [
      `${baseUrl}/grafico-volumen`,
      `${baseUrl}/grafico-perfil-80`,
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
    console.error("Error en TP5 Inciso 1:", error);
    setSalidaConsola("Error al procesar la integración numérica.");
  } finally {
    setIsLoading(false);
  }
}
