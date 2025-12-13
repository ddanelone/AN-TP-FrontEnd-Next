// components/panelAccordion.tsx
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Terminal, BookOpen, FileText } from "lucide-react";
import { MarkdownRenderer } from "./markdownRenderer";

interface PanelAccordionProps {
  titulo: string;
  contenido: string;
  placeholder: string;
  isConsole?: boolean;
  variant?: "default" | "blue";
}

export function PanelAccordion({
  titulo,
  contenido,
  placeholder,
  isConsole = false,
  variant = "default",
}: PanelAccordionProps) {
  const Icon = isConsole ? Terminal : variant === "blue" ? FileText : BookOpen;

  return (
    <div
      className={`w-full border rounded-lg overflow-hidden shadow-sm bg-white ${
        isConsole ? "border-slate-300" : "border-slate-200"
      }`}
    >
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1" className="border-b-0">
          <AccordionTrigger
            className={`
              h-14 px-4 hover:no-underline transition-colors
              ${
                isConsole
                  ? "bg-slate-900 text-slate-100 hover:bg-slate-800"
                  : "hover:bg-slate-50 text-slate-700"
              }
          `}
          >
            <div className="flex items-center gap-3">
              <Icon
                className={`w-5 h-5 ${
                  isConsole ? "text-green-400" : "text-blue-500"
                }`}
              />
              <span className="text-lg font-semibold tracking-tight">
                {titulo}
              </span>
            </div>
          </AccordionTrigger>

          <AccordionContent className="p-0">
            <div
              className={`w-full p-6 text-sm overflow-x-auto ${
                isConsole ? "bg-slate-950" : "bg-white"
              }`}
            >
              {contenido ? (
                isConsole ? (
                  // MODO CONSOLA: Fuente monoespaciada estricta, color verde hacker, respeta espacios
                  <pre className="font-mono text-xs md:text-sm leading-snug text-green-400 whitespace-pre">
                    {contenido}
                  </pre>
                ) : (
                  // MODO TEXTO: Renderizado LaTeX + Markdown
                  <MarkdownRenderer content={contenido} />
                )
              ) : (
                <span className="opacity-50 italic flex items-center gap-2 text-slate-500">
                  <span className="w-2 h-2 rounded-full bg-slate-300"></span>
                  {placeholder}
                </span>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
