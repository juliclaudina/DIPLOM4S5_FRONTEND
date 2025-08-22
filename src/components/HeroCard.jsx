import { Star, StarOff, User, Shield, Users, Crown } from "lucide-react";

const HeroCard = ({ hero, isFavorite, toggleFavorite }) => {
  const { nombreComun, nombreReal, genero, raza, ocupacion, creador } = hero;

  const handleToggleFavorite = () => {
    toggleFavorite(hero);
  };

  return (
    <div className="bg-white rounded-xl shadow-xl p-6 flex flex-col gap-4 text-gray-800 relative">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">{nombreComun}</h2>
          <p className="text-sm text-gray-500">({nombreReal})</p>
        </div>

        <button
          onClick={handleToggleFavorite}
          className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm border transition ${
            isFavorite
              ? "bg-yellow-300 border-yellow-400 text-yellow-900 hover:bg-yellow-200"
              : "bg-white border-gray-300 hover:bg-yellow-100"
          }`}
        >
          {isFavorite ? (
            <>
              <Star className="w-4 h-4" />
              En Favoritos
            </>
          ) : (
            <>
              <StarOff className="w-4 h-4" />
              Agregar a Favoritos
            </>
          )}
        </button>
      </div>

      {/* Datos */}
      <div className="flex items-center gap-4">
        <User className="w-6 h-6 text-blue-500" />
        <p className="text-gray-700">Género: {genero || "Desconocido"}</p>
      </div>

      <div className="flex items-center gap-4">
        <Shield className="w-6 h-6 text-purple-500" />
        <p className="text-gray-700">Raza: {raza || "Desconocida"}</p>
      </div>

      <div className="flex items-center gap-4">
        <Users className="w-6 h-6 text-indigo-500" />
        <p className="text-gray-700">Ocupación: {ocupacion || "Desconocida"}</p>
      </div>

      <div className="flex items-center gap-4">
        <Crown className="w-6 h-6 text-yellow-600" />
        <p className="text-gray-700">Creador: {creador || "Desconocido"}</p>
      </div>
    </div>
  );
};

export default HeroCard;
