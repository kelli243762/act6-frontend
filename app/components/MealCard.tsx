import Image from "next/image";

interface Meal {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strMealThumb: string;
  strInstructions: string;
}

interface MealCardProps {
  meal: Meal;
}

export default function MealCard({ meal }: MealCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      <div className="relative w-full h-48">
        <Image
          src={meal.strMealThumb}
          alt={meal.strMeal}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-800 mb-1">{meal.strMeal}</h2>
        <div className="flex gap-2 mb-2">
          <span className="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-full">{meal.strCategory}</span>
          <span className="bg-yellow-100 text-yellow-600 text-xs px-2 py-1 rounded-full">{meal.strArea}</span>
        </div>
        <p className="text-gray-500 text-sm line-clamp-3">{meal.strInstructions}</p>
      </div>
    </div>
  );
}