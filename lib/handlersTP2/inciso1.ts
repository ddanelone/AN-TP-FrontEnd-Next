import { fetchTexto, fetchImagen, API_BASE_URL } from "../utils";

export async function handleInciso1({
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
    // 1. Reset de estado y loader
    setConsigna("");
    setSalidaConsola("");
    setImagenes([]);
    setExperiencia(""); // Limpiamos experiencia previa
    setIsLoading(true);

    // 2.Cargar Textos Teóricos (Paralelo)
    // Agregamos la llamada a /conclusiones aquí
    const [consignaTexto, conclusionesTexto] = await Promise.all([
      fetchTexto(`${API_BASE_URL}/tp2/inciso_1/consigna`),
      fetchTexto(`${API_BASE_URL}/tp2/inciso_1/conclusiones`),
    ]);

    setConsigna(consignaTexto || "Error cargando consigna.");
    setExperiencia(conclusionesTexto || "Error cargando conclusiones.");

    // 3.Proceso LSB: Ocultar mensaje (POST)
    const mensaje = encodeURIComponent(
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    );

    const resPost = await fetch(
      `${API_BASE_URL}/tp2/inciso_1/ocultar?mensaje=${mensaje}`,
      {
        method: "POST",
        headers: { Accept: "text/plain" },
      }
    );

    if (!resPost.ok) {
      const errorText = await resPost.text();
      throw new Error(`Error en /ocultar: ${errorText}`);
    }

    const respuestaOcultamiento = await resPost.text();

    // 4.Proceso LSB: Extraer mensaje (GET)
    const respuestaExtraccion = await fetchTexto(
      `${API_BASE_URL}/tp2/inciso_1/extraer`
    );

    // Renderizamos la salida en la "consola" del frontend
    setSalidaConsola(
      `
📥 Resultado del ocultamiento:
${respuestaOcultamiento}

📤 Resultado de la extracción:
${respuestaExtraccion}
    `.trim()
    );

    // 5.Cargar Imágenes (Paralelo)
    // Usamos fetchImagen para simplificar y asegurar que la imagen estego ya existe tras el POST
    const [imgOriginal, imgEstego] = await Promise.all([
      fetchImagen(`${API_BASE_URL}/tp2/inciso_1/imagen-original`),
      fetchImagen(`${API_BASE_URL}/tp2/inciso_1/imagen-estego`),
    ]);

    // Filtramos URLs nulas en caso de que alguna falle
    const imagenesValidas = [imgOriginal, imgEstego].filter(
      (url): url is string => !!url
    );
    setImagenes(imagenesValidas);
  } catch (error) {
    console.error("Error general en handleInciso1 (TP2):", error);
    setSalidaConsola("Error ejecutando el proceso LSB o cargando los datos.");
  } finally {
    setIsLoading(false);
  }
}
