import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center">
      <div className="font-bold text-xl"></div>
      <div className="space-x-4">
        <Link href="/authors" className="hover:underline">Autores</Link>
        <Link href="/crear" className="hover:underline">Crear Autor</Link>
      </div>
    </nav>
  );
}
