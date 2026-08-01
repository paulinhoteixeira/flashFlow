import { Button } from "./Button";
import trashIcon from "../assets/trash.svg"

interface DeleteConfirmationModalProps {
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteConfirmationModal({ onClose, onConfirm }: DeleteConfirmationModalProps) {
  function handleDelete(event: React.FormEvent) {
    event.preventDefault();
    onConfirm();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F10]/60 backdrop-blur-[2px]">
      <form onSubmit={handleDelete} className="flex flex-col w-[448px] max-w-md p-8 bg-white rounded-2xl shadow-xl">
        <header className="flex flex-col mb-6 w-full items-center">
          <div className="flex bg-[#9E3F4E]/20 rounded-full h-16 w-16 items-center justify-center mb-6">
            <img 
              className="h-5 w-5"
              src={trashIcon} 
              alt="Icone de Lixeira" />
          </div>
          <h1 className="font-manrope text-center text-2xl font-extrabold text-neutral-900 m-3">
            Tem certeza que deseja excluir este card?
          </h1>
          <p className="text-sm text-center font-normal text-neutral-600">
            Esta ação não pode ser desfeita e o card será removido
            permanentemente da sua biblioteca.
          </p>
        </header>
        

        <div className="flex w-full mt-6 gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>

          <Button type="submit" variant="delete" className="w-full">
            Excluir
          </Button>
        </div>
      </form>
    </div>
  );
}
