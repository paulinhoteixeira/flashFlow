
export const CATEGORIES = ["Tudo", "JavaScript", "React", "Tailwind CSS", "NodeJS"] as const;


export type CategoryType = typeof CATEGORIES[number];