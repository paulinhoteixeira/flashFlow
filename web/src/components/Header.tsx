import flashFlowWhiteLogo from "../assets/flashFlowWhiteLogo.svg";
import { Button } from "./Button";

interface HeaderProps {
  onOpenNewCard: () => void;
}

export function Header({ onOpenNewCard }: HeaderProps){
  return(
    <div className="flex px-8 py-5 justify-between ">
      <div className=" flex gap-3 text-2xl font-manrope font-black items-center">
        <img 
          src={flashFlowWhiteLogo} 
          alt="Ícone do Flash Flow" 
          className="rounded-full bg-gradient-brand w-[40px] h-[40px] p-3" />
        Flash Flow
      </div>
      <Button onClick={onOpenNewCard}>
          Novo Flashcard
      </Button>

    </div>
  )
}