import { useState } from "react";
import { CATEGORIES } from "../utils/categories";
import { Button } from "./Button";
import questionIcon from "../assets/question.svg";
import answerIcon from "../assets/answer.svg";
import categoryIcon from "../assets/category.svg";
import chevronDown from "../assets/chevron-down.svg";

interface FlashcardData {
  id: string;
  question: string;
  answer: string;
  category: string;
}

interface AddFlashcardProps {
  onClose: () => void;
  initialData?: FlashcardData | null;
  onSave: (dados: Omit<FlashcardData, "id" | "created_at">, id?: string) => void;
}

export function AddFlashcard({
  onClose,
  initialData,
  onSave,
}: AddFlashcardProps) {
  const [question, setQuestion] = useState(initialData?.question || "");
  const [answer, setAnswer] = useState(initialData?.answer || "");
  const [category, setCategory] = useState(initialData?.category || "");

  const editMode = !!initialData;

  function handleSave(event: React.FormEvent) {
    event.preventDefault(); 
  
    if (!question.trim() || !answer.trim() || !category) {
      alert("Preencha todos os campos!");
      return;
    }

   
    onSave(
      { question, answer, category }, 
      initialData?.id 
    );  

   
  }

  

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F10]/60 backdrop-blur-[2px]">
      <form
        onSubmit={handleSave}
        className="flex flex-col w-[520px] max-w-2xl p-8 bg-white rounded-2xl shadow-xl"
      >
        <header className="mb-6">
          <h1 className="font-manrope text-2xl font-extrabold text-neutral-900">
            {editMode ? "Editar Flashcard" : "Criar Flashcard"}
          </h1>
          <p className="text-base font-normal text-neutral-600">
            Organize seu conhecimento com precisão e clareza.
          </p>
        </header>

        <fieldset className="mb-3">
          <legend className="text-[10.4px] font-bold tracking-[1.04px] mb-2">
            CATEGORIA
          </legend>

          <div className="flex w-full gap-3 p-4 rounded-lg border border-[#D9E4EA] shadow-[inset_0_2px_4px_1px_rgba(0,0,0,0.02)] ">
            <img src={categoryIcon} alt="" />

            <div className="relative w-full flex items-center">
              <select
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full outline-none appearance-none text-sm text-neutral-900 font-medium"
              >
                <option value="" disabled hidden>
                  Selecione a categoria do card
                </option>
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <img
                src={chevronDown}
                alt="Seta para baixo"
                className=" absolute right-0 shrink-0 pointer-events-none"
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="mb-3">
          <legend className="text-[10.4px] font-bold tracking-[1.04px] mb-2">
            PERGUNTA
          </legend>
          <div className="flex w-full gap-3 p-4 rounded-lg border border-[#D9E4EA] shadow-[inset_0_2px_4px_1px_rgba(0,0,0,0.02)]">
            <img src={questionIcon} alt="" />
            <input
              type="text"
              required 
              value={question} 
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ex: O que é uma Closure no Javascript?"
              className="w-full placeholder:text-sm placeholder:font-medium placeholder:text-[#566166]/40 focus-within:border-none outline-none"
            />
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-[10.4px] font-bold tracking-[1.04px] mb-2">
            RESPOSTA
          </legend>
          <div className="flex w-full gap-3 p-4 rounded-lg border border-[#D9E4EA] shadow-[inset_0_2px_4px_1px_rgba(0,0,0,0.02)]">
            <img src={answerIcon} alt="Ícone com interrogação" />
            <input
              type="text"
              required 
              value={answer} 
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Ex: Uma closure é a combinação de uma função com o ambiente léxico..."
              className="w-full placeholder:text-sm placeholder:font-medium placeholder:text-[#566166]/40 outline-none"
            />
          </div>
        </fieldset>

        <div className="flex w-full mt-6 gap-3">
          <Button onClick={onClose} type="button" variant="secondary">
            Cancelar
          </Button>

          <Button type="submit" onClick={handleSave} className="w-full">
            Salvar
          </Button>
        </div>
      </form>
    </div>
  );
}
