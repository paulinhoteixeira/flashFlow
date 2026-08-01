import { CATEGORIES, type CategoryType } from "../utils/categories";

interface DashboardProps {
  selectedCategory: CategoryType;
  setSelectedCategory: (categoria: CategoryType) => void;
}

export function Dashboard({ selectedCategory, setSelectedCategory }: DashboardProps){

  return(
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-primary-400 uppercase font-bold text-[10.4px] m-2">
          Painel de Aprendizado
        </h1>
        <h2 className="text-4xl text-neutral-900 font-extrabold">
          Domine tecnologia com foco<br /> total.
        </h2>
      </div>

      <ul className="flex items-center  p-3 gap-8 bg-neutral-100 rounded-full">
        {CATEGORIES.map((category) => (
          <li 
            key={category}            
          >
            <button
              onClick={() => setSelectedCategory(category)}
              className={`flex px-4 py-2 rounded-[32px] font-semibold ${
                selectedCategory === category
                  ? "bg-primary-50 text-primary-600 " 
                  : "bg-transparent text-neutral-900 hover:bg-neutral-200" 
              }`}
            >
              {category}
            </button>
          </li>
        ))}
      </ul>


    </div>
  )
}