import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Droplets } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CardTP5() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Droplets className="w-5 h-5" /> TP 5: Integración Numérica
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>
          Aplicación de integración numérica para calcular volumen y área de una
          gota y modelar su dinámica.
        </p>

        <div className="my-4">
          <Image
            src="/tp5.png"
            alt="Visualización EEG"
            width={400}
            height={400}
            className="rounded-xl shadow-md"
          />
        </div>

        <Link href="/tp5">
          <Button className="mt-4" variant="default">
            Ver desarrollo
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
