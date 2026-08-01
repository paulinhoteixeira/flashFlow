import { useState } from 'react';
import flip from '../assets/flip.svg'
import edit from '../assets/edit.svg'
import trash from '../assets/trash.svg'


interface FlashcardProps {
  id: string;
  question: string;
  answer: string;
  category: string;
  onEdit: () => void;
  onDelete: () => void;
}

export function Flashcard({ id, question, answer, category, onEdit, onDelete }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="w-full h-80 p-8 m-auto bg-white rounded-2xl perspective-1000 shadow-[0_10px_30px_0_rgba(42,52,57,0.06)]"
      
    >
      <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* Frente do Card (Pergunta) */}
        <div className="absolute w-full h-full backface-hidden flex flex-col justify-between">
          <span className="inline-block self-start  px-3 py-1 rounded-[32px] text-[11.2px] font-semibold text-neutral-600 uppercase bg-neutral-100">{category}</span>
          <p className="text-xl font-manrope font-bold text-center text-neutral-900">{question}</p>
          <div className='flex items-end justify-end'>
            <img className="rounded-full bg-neutral-200 w-[40px] h-[40px] p-3 cursor-pointer"  src={flip} alt="" onClick={() => setIsFlipped(!isFlipped)}/>
          </div>
        </div>

        {/* Verso do Card (Resposta) */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 flex flex-col justify-between">
          <div className='flex justify-between'>
          <span className="inline-block self-start  px-3 py-1 rounded-[32px] text-[11.2px] font-semibold text-neutral-600 uppercase bg-neutral-100">{category}</span>
          <div className="flex gap-1">
            <img className='flex w-5 h-5 p-1 cursor-pointer' src={edit} alt="Editar" onClick={onEdit}/>
            <img className='flex w-5 h-5 p-1 cursor-pointer' src={trash} alt="Excluir" onClick={onDelete} />
          </div>
          </div>
          <div>
          <p className="text-sm font-normal text-center text-neutral-600 mb-2">{question}</p>
          <p className="font-manrope text-base font-semibold text-center text-primary-400">{answer}</p>

          </div>
          <div className='flex items-end justify-end'>
            <img className="rounded-full bg-neutral-200 w-[40px] h-[40px] p-3 cursor-pointer"  src={flip} alt="" onClick={() => setIsFlipped(!isFlipped)}/>
          </div>
        </div>

      </div>
    </div>
  );
}