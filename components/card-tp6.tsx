import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Layers } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CardTP6() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Layers className="w-5 h-5" /> TP 6 : Flujo en medios porosos: la
          ecuación de Richards
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>Aplicación de diferencias finitas</p>

        <div className="my-4">
          <Image
            src="/tp6_2.png"
            alt="Visualización del Trabajo Práctico 6"
            width={400}
            height={400}
            className="rounded-xl shadow-md"
          />
        </div>

        <Link href="/tp6">
          <Button className="mt-4" variant="default">
            Ver desarrollo
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
