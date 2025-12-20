// components/markdownRenderer.tsx
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css"; // Importante: Estilos de las fórmulas

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="prose prose-slate max-w-none dark:prose-invert">
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          // Personalizamos cómo se ven los elementos
          p: ({ node, ...props }) => (
            <p className="mb-4 leading-relaxed text-slate-700" {...props} />
          ),
          strong: ({ node, ...props }) => (
            <strong className="font-bold text-slate-900" {...props} />
          ),
          ul: ({ node, ...props }) => (
            <ul className="list-disc pl-5 mb-4 space-y-1" {...props} />
          ),
          li: ({ node, ...props }) => (
            <li className="text-slate-700" {...props} />
          ),
          h1: ({ node, ...props }) => (
            <h1
              className="text-2xl font-bold mb-4 mt-6 text-blue-800"
              {...props}
            />
          ),
          h2: ({ node, ...props }) => (
            <h2
              className="text-xl font-semibold mb-3 mt-5 text-slate-800"
              {...props}
            />
          ),
          hr: ({ node, ...props }) => (
            <hr className="my-6 border-slate-200" {...props} />
          ),
          code: ({ node, inline, className, children, ...props }: any) => {
            return inline ? (
              <code
                className="bg-slate-100 px-1 py-0.5 rounded text-sm font-mono text-pink-600"
                {...props}
              >
                {children}
              </code>
            ) : (
              <pre className="bg-slate-900 text-slate-50 p-4 rounded-lg overflow-x-auto font-mono text-sm">
                <code {...props}>{children}</code>
              </pre>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
