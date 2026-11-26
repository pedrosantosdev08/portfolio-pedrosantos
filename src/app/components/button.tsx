import type { ComponentPropsWithoutRef, ReactNode } from "react";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  conteudo: ReactNode;
}

export default function ButtonPrimary({ conteudo, className = "", ...props }: ButtonProps) {
  return (
    <button
      type={props.type || "button"}
      className={`bg-bronze-500 hover:bg-bronze-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marmore-50 text-carvao-900 font-jetbrains uppercase tracking-widest text-xs px-6 py-4 rounded-none cursor-pointer transition-colors duration-200 ${className}`}
      {...props}
    >
      {conteudo}
    </button>
  );
}

export function ButtonSecundary({ conteudo, className = "", ...props }: ButtonProps) {
  return (
    <button
      type={props.type || "button"}
      className={`border border-pedra-400 hover:border-bronze-400 hover:text-bronze-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marmore-50 bg-transparent text-marmore-50 font-jetbrains uppercase tracking-widest text-xs px-6 py-4 rounded-none cursor-pointer transition-colors duration-200 ${className}`}
      {...props}
    >
      {conteudo}
    </button>
  );
}
