import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SplineIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CardTP4() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <SplineIcon className="w-5 h-5" /> TP 4: Ajuste de curvas e
          interpolación
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>
          Procesamiento de imágenes, extracción de contornos y cálculo de
          ángulos de contacto.
        </p>

        <div className="my-4">
          <Image
            src="/tp4.png"
            alt="Visualización EEG"
            width={400}
            height={400}
            className="rounded-xl shadow-md"
          />
        </div>

        <Link href="/tp4">
          <Button className="mt-4" variant="default">
            Ver desarrollo
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
