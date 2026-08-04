import { useState, useEffect } from "react";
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
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>(
    CATEGORIES[0],
  );

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState<FlashcardData | null>(null);

  const [flashcards, setFlashcards] = useState<FlashcardData[]>([]);

  const API_URL = `${import.meta.env.VITE_API_URL}/flashcards`;

  useEffect(() => {
    async function loadFlashcards() {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setFlashcards(data);
      } catch (error) {
        console.error("Erro ao buscar os flashcards da API:", error);
      }
    }

    loadFlashcards();
  }, []);

  const filteredFlashcards =
    selectedCategory === "Tudo"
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

  async function handleSaveFlashcard(
    dataCard: Omit<FlashcardData, "id">,
    id?: string,
  ) {
    try {
      if (id) {
        const response = await fetch(`${API_URL}/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dataCard),
        });

        if (!response.ok) throw new Error("Erro ao atualizar no banco");

        const updatedCard = await response.json();

        setFlashcards((currentCards) =>
          currentCards.map((card) => (card.id === id ? updatedCard : card)),
        );
      } else {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dataCard),
        });

        if (!response.ok) throw new Error("Erro ao criar no banco");

        const newCard = await response.json();

        setFlashcards((currentCards) => [newCard, ...currentCards]);
      }

      handleCloseModal();
    } catch (error) {
      console.error("Erro ao salvar o flashcard:", error);
      alert("Ocorreu um erro ao salvar. Verifique se o backend está rodando!");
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

  async function handleConfirmDelete() {
    if (isDeleting) {
      try {
        const response = await fetch(`${API_URL}/${isDeleting.id}`, {
          method: "DELETE",
        });

        if (!response.ok) throw new Error("Erro ao deletar no banco");

        setFlashcards((currentCards) =>
          currentCards.filter((card) => card.id !== isDeleting.id),
        );
      } catch (error) {
        console.error("Erro ao excluir o flashcard:", error);
        alert("Ocorreu um erro ao excluir.");
      }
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
          onAddNewCard={() => {
            setIsEditing(null);
            setIsModalOpen(true);
          }}
        />

        {isModalOpen && (
          <AddFlashcard
            onClose={handleCloseModal}
            initialData={isEditing}
            onSave={handleSaveFlashcard}
          />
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
