export interface IncisoProps {
  setConsigna: (val: string) => void;
  setSalidaConsola: (val: string) => void;
  setExperiencia: (val: string) => void;
  setImagenes: (val: string[]) => void;
  setIsLoading: (val: boolean) => void;
  setCompleted?: (val: boolean) => void; // Para desbloquear el inciso F
}
