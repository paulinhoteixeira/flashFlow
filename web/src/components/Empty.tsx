import flashFlowGrayLogo from "../assets/flashFlowGrayLogo.svg";
import { Button } from "./Button";

export function Empty() {
  return (
    <div className="flex h-full items-center flex-col min-w-60 px-8 gap-4 mt-24">
      <img 
        src={flashFlowGrayLogo} 
        alt="Logo da Flash Flow" 
        className="rounded-full bg-neutral-200 w-[40px] h-[40px] p-3"
      />
      <p className="text-sm text-center">Você ainda não possui flashcards. <br/> Que tal criar um para começar?</p>

      <Button>
          Novo Flashcard
        </Button>
    </div>
  );
}
