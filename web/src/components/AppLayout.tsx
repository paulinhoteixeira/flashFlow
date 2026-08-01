import { useState } from "react";
import { AddFlashcard } from "./AddFlashcard";
import { Dashboard } from "./Dashboard";
import { FlashcardsContainer } from "./FlashcardsContainer";
import { Header } from "./Header";
import { CATEGORIES, type CategoryType } from "../utils/categories";
import { DeleteConfirmationModal } from "./DeleteConfirmationModal";

export interface FlashcardData {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export function AppLayout() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState<FlashcardData | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>(CATEGORIES[0]);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState<FlashcardData | null>(null);

  const mockCards : FlashcardData[] = [
    {
      id: "1",
      question: "O que é Virtual DOM?",
      answer: "Virtual DOM é uma representação em memória do DOM real...",
      category: "JavaScript",
    },
    {
      id: "2",
      question: "O que é TypeScript?",
      answer: "É um superconjunto de JavaScript que adiciona tipagem estática.",
      category: "NodeJS",
    },
    {
      id: "3",
      question: "O que é o Tailwind CSS?",
      answer: "Um framework CSS utility-first para criar layouts rápidos.",
      category: "TailwindCss",
    },
    {
      id: "4",
      question: "O que é Virtual DOM?",
      answer: "Virtual DOM é uma representação em memória do DOM real...",
      category: "JavaScript",
    },
    {
      id: "5",
      question: "O que é TypeScript?",
      answer: "É um superconjunto de JavaScript que adiciona tipagem estática.",
      category: "NodeJS",
    },
    {
      id: "6",
      question: "O que é o Tailwind CSS?",
      answer: "Um framework CSS utility-first para criar layouts rápidos.",
      category: "TailwindCss",
    },
  ];

  const [flashcards, setFlashcards] = useState(mockCards);

  const filteredFlashcards = selectedCategory === "Tudo" 
    ? flashcards 
    : flashcards.filter((card) => card.category === selectedCategory); 

  function handleOpenModal() {
    setIsEditing(null);
    setIsModalOpen(true);
  }

  function handleOpenEditModal(card: FlashcardData) {
    setIsEditing(card); 
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
    setIsEditing(null);
  }

  function handleSaveFlashcard(newCard: { id?: string; question: string; answer: string; category: string }) {
    if (newCard.id) {
      
      setFlashcards((actualCards) => 
        actualCards.map((card) => 
          card.id === newCard.id 
            ? { ...card, question: newCard.question, answer: newCard.answer, category: newCard.category } 
            : card
        )
      );
    } else {
      
      const createdCard: FlashcardData = {
        id: crypto.randomUUID(), 
        question: newCard.question,
        answer: newCard.answer,
        category: newCard.category
      };
      
      setFlashcards((actualCards) => [...actualCards, createdCard]);
    }
  }

  function handleOpenDeleteModal(card: FlashcardData) {
    setIsDeleting(card);
    setIsDeleteModalOpen(true);
  }

  function handleCloseDeleteModal() {
    setIsDeleteModalOpen(false);
    setIsDeleting(null);
  }

  function handleConfirmDelete() {
    if (isDeleting) {
     
      setFlashcards((actualCards) => 
        actualCards.filter((card) => card.id !== isDeleting.id)
      );
    }
    handleCloseDeleteModal();
  }

  
  return (
    <div className="w-full h-full bg-neutral-50 flex flex-col pb-16 text-neutral-900">
      <Header onOpenNewCard={handleOpenModal} />
      <main className="w-full h-full flex flex-col px-8 pt-10 gap-8">
        <Dashboard 
          selectedCategory={selectedCategory} 
          setSelectedCategory={setSelectedCategory}
        />

        <FlashcardsContainer 
          flashcards={filteredFlashcards} 
          onEditCard={handleOpenEditModal} 
          onDeleteCard={handleOpenDeleteModal}
          />

        {isModalOpen &&( 
          <AddFlashcard 
            onClose={handleCloseModal} 
            initialData={isEditing} 
            onSave={handleSaveFlashcard} />
          )}

          {isDeleteModalOpen && (
          <DeleteConfirmationModal 
            onClose={handleCloseDeleteModal} 
            onConfirm={handleConfirmDelete} 
          />
        )}
      </main>
    </div>
  );
}
