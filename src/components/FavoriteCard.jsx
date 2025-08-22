import React from "react";

const FavoriteHeroCard = ({ hero, removeFromFavorites }) => {
  return (
    <li className="bg-gray-800 text-white p-4 mb-2 rounded flex items-center justify-between shadow-lg">
      <div className="flex items-center">
        {/* Imagen del héroe */}
        <img
          src={hero.imagen}
          alt={`Imagen de ${hero.nombreSuperHeroe}`}
          className="w-20 h-20 rounded mr-4 border-2 border-red-500 object-cover"
        />

        {/* Información principal */}
        <div>
          <p className="font-bold text-xl">{hero.nombreSuperHeroe}</p>
          <p className="text-sm text-gray-300">👤 {hero.nombreReal}</p>
          <p className="text-sm">🎂 Edad: {hero.edad}</p>
          <p className="text-sm">🌍 Origen: {hero.planetaOrigen}</p>
          <p className="text-sm text-red-400">⚡ Debilidad: {hero.debilidad}</p>
        </div>
      </div>

      {/* Botón eliminar */}
      <button
        onClick={() => removeFromFavorites(hero._id)}
        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 ml-4"
      >
        Eliminar
      </button>
    </li>
  );
};

export default FavoriteHeroCard;
