import { Empty } from "./Empty";
import { Flashcard } from "./Flashcard";
import type { FlashcardData } from "./AppLayout";


interface FlashcardsContainerProps {
  flashcards: FlashcardData[];
  onEditCard: (card: FlashcardData) => void;
  onDeleteCard: (card: FlashcardData) => void;
}

export function FlashcardsContainer({ flashcards, onEditCard, onDeleteCard }: FlashcardsContainerProps) {

  if (flashcards.length === 0) {
    return (
      <div className="flex justify-center">
        <Empty />
      </div>
    );
  }

 
  return (
    <div className="grid grid-cols-3 gap-8 w-full">
      {flashcards.map((card) => (
        <Flashcard
          key={card.id}
          id={card.id}
          question={card.question}
          answer={card.answer}
          category={card.category}
          onEdit={() => onEditCard(card)}
          onDelete={() => onDeleteCard(card)}
        />
      ))}
    </div>
  );
}