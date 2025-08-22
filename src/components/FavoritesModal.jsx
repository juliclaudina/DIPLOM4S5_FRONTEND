import FavoriteCard from "./FavoriteCard";
import EmptyFavorites from "./EmptyFavorites";
import { useSuperHeroesContext } from "../contexts/SuperHeroesContext";

const FavoritesModal = () => {
  const {
    favorites,
    isOpenModalFavorites,
    handleCloseFavorites,
    removeAllFromFavorites,
    removeFromFavorites,
  } = useSuperHeroesContext();

  if (!isOpenModalFavorites) return null;

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-lg shadow-lg p-6 w-11/12 max-w-md relative">
        <button
          onClick={handleCloseFavorites}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 mb-4"
        >
          Cerrar
        </button>
        <button
          onClick={removeAllFromFavorites}
          className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 mb-4 ml-2"
        >
          Vaciar favoritos
        </button>

        {favorites.length > 0 ? (
          <ul className="space-y-4">
            {favorites.map((hero) => (
              <FavoriteCard
                key={hero.id} // código único del héroe
                hero={hero} // pasamos el objeto héroe
                removeFromFavorites={removeFromFavorites}
              />
            ))}
          </ul>
        ) : (
          <EmptyFavorites />
        )}
      </div>
    </div>
  );
};

export default FavoritesModal;
