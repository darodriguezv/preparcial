"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/authors");
  }, [router]);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-xl font-bold mb-4">Redirigiendo a la lista de autores...</h1>
      <a href="/authors" className="text-blue-600 underline">Ir a Autores</a>
    </div>
  );
}
