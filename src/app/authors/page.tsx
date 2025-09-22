"use client";
import { useAuthors } from "../../hooks/useAuthors";
import AuthorList from "../../components/AuthorList";
import { Author } from "../../types";
import { useState } from "react";
import AuthorForm from "../../components/AuthorForm";

export default function AuthorsPage() {
  const { authors, loading, error, deleteAuthor, updateAuthor } = useAuthors();
  const [editing, setEditing] = useState<Author | null>(null);
  const [showEdit, setShowEdit] = useState(false);

  const handleEdit = (author: Author) => {
    setEditing(author);
    setShowEdit(true);
  };

  const handleUpdate = async (data: Omit<Author, "id">) => {
    if (editing) {
      await updateAuthor(editing.id, data);
      setEditing(null);
      setShowEdit(false);
    }
  };

  return (
    <div className="w-full max-w-[1600px] mx-auto py-8 px-2 md:px-8 xl:px-24">
      <h1 className="text-3xl font-extrabold mb-10 text-gray-900 drop-shadow text-center">Lista de Autores</h1>
      {loading && <p>Cargando...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {showEdit && editing ? (
        <div className="mb-6">
          <h2 className="font-bold mb-2 text-gray-900">Editar Autor</h2>
          <AuthorForm initialData={editing} onSubmit={handleUpdate} submitLabel="Guardar Cambios" />
          <button onClick={() => setShowEdit(false)} className="mt-2 text-sm text-gray-600 underline">Cancelar</button>
        </div>
      ) : null}
      <AuthorList authors={authors} onEdit={handleEdit} onDelete={deleteAuthor} />
    </div>
  );
}
