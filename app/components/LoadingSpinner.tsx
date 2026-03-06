export default function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-20">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-orange-500 border-solid"></div>
      <span className="ml-4 text-orange-500 text-xl font-semibold">Cargando recetas...</span>
    </div>
  );
}