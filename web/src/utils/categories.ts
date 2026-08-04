// Cria um array imutável (readonly)
export const CATEGORIES = ["Tudo", "JavaScript", "React", "Tailwind CSS", "NodeJS"] as const;

// Extrai o tipo automaticamente a partir do array
// Tipo gerado: "all" | "JavaScript" | "React" | "TailwindCss" | "NodeJS"
export type CategoryType = typeof CATEGORIES[number];