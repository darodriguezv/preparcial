"use client";
import { useAuthors } from "../../hooks/useAuthors";
import AuthorForm from "../../components/AuthorForm";
import { useRouter } from "next/navigation";

export default function CrearPage() {
  const { createAuthor, loading, error } = useAuthors();
  const router = useRouter();

  const handleSubmit = async (data: { name: string; birthDate: string; description: string; image: string }) => {
    await createAuthor(data);
    router.push("/authors");
  };

  return (
    <div className="max-w-xl mx-auto py-8">
  <h1 className="text-3xl font-extrabold mb-6 text-gray-900 drop-shadow">Crear Autor</h1>
      {error && <p className="text-red-500">{error}</p>}
      <AuthorForm onSubmit={handleSubmit} submitLabel="Crear Autor" />
      {loading && <p>Guardando...</p>}
    </div>
  );
}
