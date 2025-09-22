import { Author } from "../types";

type AuthorItemProps = {
  author: Author;
  onEdit: (author: Author) => void;
  onDelete: (id: number) => void;
};

export default function AuthorItem({ author, onEdit, onDelete }: AuthorItemProps) {
  return (
    <div className="flex flex-col h-full justify-between p-10 border border-gray-200 rounded-2xl bg-white shadow-lg text-gray-900 min-h-[480px] w-full max-w-[370px] mx-auto">
      <div className="flex flex-col items-center gap-6 mb-4">
        <img src={author.image} alt={author.name} className="w-36 h-36 object-cover rounded-full border-4 border-blue-500 shadow-xl bg-gray-200" />
        <div className="text-center">
          <h3 className="font-extrabold text-3xl text-gray-900 mb-2 drop-shadow">{author.name}</h3>
          <p className="text-lg text-gray-800 font-semibold mb-2">{author.birthDate}</p>
          <p className="text-gray-800 text-base font-medium leading-snug max-w-xs mx-auto">{author.description}</p>
        </div>
      </div>
      <div className="flex gap-4 mt-6 justify-center">
        <button onClick={() => onEdit(author)} className="px-6 py-2 bg-blue-700 text-white rounded-lg font-bold shadow hover:bg-blue-900 transition text-lg">Editar</button>
        <button onClick={() => onDelete(author.id)} className="px-6 py-2 bg-red-700 text-white rounded-lg font-bold shadow hover:bg-red-900 transition text-lg">Eliminar</button>
      </div>
    </div>
  );
}
