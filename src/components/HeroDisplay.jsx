import { useSuperHeroesContext } from "../contexts/SuperHeroesContext";
import ClipLoader from "react-spinners/ClipLoader";
import HeroCard from "./HeroCard";

function HeroDisplay() {
  const {
    superHeroData,
    error,
    loading,
    toggleFavorite,
    favorites,
  } = useSuperHeroesContext();

  if (loading) {
    return (
      <div className="flex justify-center mt-12">
        <ClipLoader color="red" loading={loading} size={150} />
      </div>
    );
  }

  if (error) {
    return <p className="text-red-500 text-center mt-8">{error}</p>;
  }

  if (!superHeroData) {
    return (
      <p className="text-center mt-8">
        Ingrese un superhéroe para ver la información.
      </p>
    );
  }

  const isFavorite = favorites.some(
    (fav) => fav._id === superHeroData._id // compara usando el ID de Mongo
  );

  return (
    <div className="max-w-2xl mx-auto mt-10 px-4">
      <HeroCard
        hero={superHeroData}
        isFavorite={isFavorite}
        toggleFavorite={toggleFavorite}
      />
    </div>
  );
}

export default HeroDisplay;
