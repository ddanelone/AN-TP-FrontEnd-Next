import React from "react";

const Logo = () => {
  return (
    <div className="w-full max-w-[220px] text-center text-xs font-medium">
      <div className="border border-white/20 rounded-xl p-3 hover:shadow-md transition duration-200">
        <div className="flex flex-col items-center">
          {/* INICIO DEL NUEVO LOGO UTN MATH SVG */}
          <svg
            // ACÁ ESTÁ EL CAMBIO: de w-12 h-12 a w-20 h-20
            className="w-20 h-20 mb-2"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Logo UTN FRSF con ecuaciones matemáticas"
          >
            {/* Grupo de textos matemáticos - Color blanco para contrastar en el menú oscuro */}
            <g
              textAnchor="middle"
              style={{
                fontFamily: "'Times New Roman', serif",
                fontStyle: "italic",
                fill: "white",
              }}
            >
              {/* Taylor (arriba izquierda) */}
              <text x="35" y="35" fontSize="14" transform="rotate(-15, 35, 35)">
                ∑ f ⁽ⁿ⁾/n! xⁿ
              </text>
              {/* Fourier (arriba derecha) */}
              <text x="85" y="35" fontSize="14" transform="rotate(15, 85, 35)">
                ∫ e⁻ⁱʷᵗ dt
              </text>
              {/* Richards (abajo centro - abreviada) */}
              <text x="60" y="105" fontSize="11">
                ∂θ/∂t = ∂/∂z(...)
              </text>
            </g>

            {/* Engranaje sutil detrás de la T */}
            <path
              d="M60 45 L63 50 L68 50 L70 55 L66 59 L68 64 L63 63 L60 68 L57 63 L52 64 L54 59 L50 55 L52 50 L57 50 Z"
              fill="none"
              stroke="white"
              strokeWidth="2"
              opacity="0.5"
            />

            {/* Texto Central UTN */}
            <text
              x="60"
              y="80"
              textAnchor="middle"
              fontSize="38"
              style={{
                fontFamily: "Arial Black, Arial, sans-serif",
                fontWeight: 900,
                fill: "white",
              }}
            >
              UTN
            </text>
          </svg>
          {/* FIN DEL NUEVO LOGO SVG */}

          <p className="break-words whitespace-normal leading-tight px-1 text-white/90">
            Análisis Numérico 2025
          </p>
        </div>
      </div>
    </div>
  );
};

export default Logo;
