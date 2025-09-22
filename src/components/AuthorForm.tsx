import { useState, FormEvent, useEffect } from "react";
import { Author } from "../types";

type AuthorFormProps = {
  initialData?: Omit<Author, "id">;
  onSubmit: (data: Omit<Author, "id">) => void;
  submitLabel?: string;
};

const initialForm = {
  name: "",
  birthDate: "",
  description: "",
  image: "",
};

export default function AuthorForm({ initialData, onSubmit, submitLabel = "Crear" }: AuthorFormProps) {
  const [form, setForm] = useState<Omit<Author, "id">>(initialForm);

  useEffect(() => {
    if (initialData) setForm(initialData);
    else setForm(initialForm);
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(form);
    setForm(initialForm);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow max-w-md mx-auto">
      <div>
        <label className="block font-bold text-gray-800">Nombre</label>
        <input name="name" value={form.name} onChange={handleChange} className="w-full border rounded px-3 py-2 text-gray-900 font-semibold placeholder-gray-400" required />
      </div>
      <div>
        <label className="block font-bold text-gray-800">Fecha de nacimiento</label>
        <input name="birthDate" value={form.birthDate} onChange={handleChange} className="w-full border rounded px-3 py-2 text-gray-900 font-semibold placeholder-gray-400" required type="date" />
      </div>
      <div>
        <label className="block font-bold text-gray-800">Descripción</label>
        <textarea name="description" value={form.description} onChange={handleChange} className="w-full border rounded px-3 py-2 text-gray-900 font-semibold placeholder-gray-400" required />
      </div>
      <div>
        <label className="block font-bold text-gray-800">Imagen (URL)</label>
        <input name="image" value={form.image} onChange={handleChange} className="w-full border rounded px-3 py-2 text-gray-900 font-semibold placeholder-gray-400" required type="url" />
      </div>
      <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 font-bold text-lg">{submitLabel}</button>
    </form>
  );
}
