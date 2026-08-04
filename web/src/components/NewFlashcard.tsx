import addIcon from "../assets/add.svg";

interface NewFlashcardProps {
  onClick: () => void;
}

export function NewFlashcard({ onClick }: NewFlashcardProps) {
  return (
    <div
    onClick={onClick}
     className=" flex flex-col w-full h-80 py-20 px-8 items-center bg-neutral-100 border-2 border-dashed border-[rgba(169,180,185,0.30)] rounded-2xl cursor-pointer">
      
        <div className="flex h-[64px] w-auto p-6 rounded-full bg-neutral-200 ">
          <img            
            src={addIcon}
            alt="Ícone de mais"            
          />
        </div>

    
        <div className="w-full h-full flex flex-col justify-between mt-4 gap-2">
          <h1 className=" text-center font-manrope text-lg font-bold text-neutral-600">
            Criar novo card
          </h1>
          <p className="text-xs font-normal text-center text-neutral-500">
            Adicione um novo desafio à sua biblioteca e <br/> mantenha o ritmo.
          </p>
        </div>
      
    </div>
  );
}
