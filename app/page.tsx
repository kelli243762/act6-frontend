"use client";

import { useState } from "react";
import SearchBar from "./components/SearchBar";
import MealCard from "./components/MealCard";
import LoadingSpinner from "./components/LoadingSpinner";

interface Meal {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strMealThumb: string;
  strInstructions: string;
}

export default function Home() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    setSearched(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/meals?search=${query}`
      );

      if (!res.ok) throw new Error("Error al obtener las recetas");

      const data = await res.json();
      setMeals(data.meals || []);
    } catch (err) {
      setError("Ocurrió un error al buscar las recetas. Intenta de nuevo.");
      setMeals([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-orange-50">
      {/* Header */}
      <div className="bg-orange-500 py-10 px-4 text-center">
        <h1 className="text-4xl font-bold text-white mb-2">🍽️ RecetasMundo</h1>
        <p className="text-orange-100 mb-6">Busca recetas de todo el mundo</p>
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Contenido */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Loading */}
        {loading && <LoadingSpinner />}

        {/* Error */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-center my-8">
            ⚠️ {error}
          </div>
        )}

        {/* Sin resultados */}
        {!loading && searched && meals.length === 0 && !error && (
          <div className="text-center py-20 text-gray-400 text-xl">
            😕 No se encontraron recetas. Intenta con otro término.
          </div>
        )}

        {/* Resultados */}
        {!loading && meals.length > 0 && (
          <>
            <p className="text-gray-500 mb-4">{meals.length} recetas encontradas</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {meals.map((meal) => (
                <MealCard key={meal.idMeal} meal={meal} />
              ))}
            </div>
          </>
        )}

        {/* Estado inicial */}
        {!searched && (
          <div className="text-center py-20 text-gray-400 text-xl">
            🔍 Escribe algo en el buscador para ver recetas
          </div>
        )}
      </div>
    </main>
  );
}