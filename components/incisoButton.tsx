import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle2 } from "lucide-react";

interface IncisoButtonProps {
  label: string;
  onClick: () => void;
  isLoading?: boolean;
  isDone?: boolean;
  icon?: React.ReactNode;
}

export function IncisoButton({
  label,
  onClick,
  isLoading,
  isDone,
  icon,
}: IncisoButtonProps) {
  return (
    <Button
      variant="ghost"
      className={`
        w-full gap-3 px-4 py-6 text-sm font-medium transition-all duration-300 relative overflow-hidden group 
        
        /* Estado Base: Un fondo translúcido suave para separarlo del sidebar oscuro */
        bg-white/5 border-l-4 border-transparent text-slate-300

        /* Hover: Se ilumina, texto blanco y aparece el borde de acento */
        hover:bg-white/10 hover:text-white hover:border-blue-400 hover:shadow-md

        /* Loading: Fondo azulado tenue */
        ${
          isLoading
            ? "bg-blue-900/30 border-blue-500 text-blue-200 cursor-wait"
            : ""
        }
        
        /* Done (Completado): Fondo verde tenue y borde verde */
        ${
          isDone && !isLoading
            ? "bg-emerald-900/20 border-emerald-500 text-emerald-100 hover:bg-emerald-900/30"
            : ""
        }
      `}
      onClick={onClick}
      disabled={isLoading}
    >
      {/* Icono de Estado (Izquierda) */}
      <span className="shrink-0 transition-transform group-hover:scale-110">
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin text-blue-400" />
        ) : isDone ? (
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
        ) : (
          // Icono normal con opacidad que sube al hover
          <span className="text-slate-400 group-hover:text-blue-300">
            {icon}
          </span>
        )}
      </span>

      <span className="truncate">{label}</span>

      {/* Efecto de brillo sutil al hover (opcional, pero queda pro) */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />
    </Button>
  );
}
