import { Author } from "../types";
import AuthorItem from "./AuthorItem";

type AuthorListProps = {
  authors: Author[];
  onEdit: (author: Author) => void;
  onDelete: (id: number) => void;
};

export default function AuthorList({ authors, onEdit, onDelete }: AuthorListProps) {
  if (authors.length === 0) return <p className="text-center text-gray-500">No hay autores registrados.</p>;
  return (
    <div className="grid gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {authors.map((author) => (
        <AuthorItem key={author.id} author={author} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
