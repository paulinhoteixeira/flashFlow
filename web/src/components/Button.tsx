import type { ComponentProps } from "react";

type ButtonVariant = "primary" | "secondary" | "delete";
interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
}

const variantStyles = {
    primary: "px-6 py-[10px] bg-gradient-brand text-white hover:opacity-90",
    secondary: "w-full py-4 bg-neutral-400 text-neutral-900 hover:opacity-90",
    delete: "w-full py-4 bg-[#9E3F4E] text-white hover:opacity-90",
  };

export function Button({ children, variant = "primary", // Se você não passar nada, ele será primary por padrão
  className = "", ...props }: ButtonProps) {

  const baseStyles = "flex font-bold  items-center justify-center text-center rounded-full"
  return(
    <button type={props.type || "button"} className={`${baseStyles} ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}