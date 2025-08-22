import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { 
  fetchSuperHeroes, 
  fetchSuperHero, 
  createSuperHeroAPI, 
  updateSuperHeroAPI, 
  deleteSuperHeroAPI 
} from "../services/superHeroesAPI";

const useSuperHeroes = () => {
  // Estado para un héroe único
  const [superHeroData, setHeroData] = useState(null);

  // Estado para listas de héroes
  const [superHeroesData, setHeroesData] = useState([]);



  // Control de carga y errores
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Favoritos (persistidos en localStorage)
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("heroFavorites")) || [];
  });

  const [isOpenModalFavorites, setIsOpenModalFavorites] = useState(false);

  // Persistencia de favoritos
  useEffect(() => {
    localStorage.setItem("heroFavorites", JSON.stringify(favorites));
  }, [favorites]);

  // Obtener TODOS los héroes
  const getAllHeroes = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchSuperHeroes();
      setHeroesData(response);
    } catch (err) {
      setError("Error al obtener héroes");
      toast.error("No se pudieron cargar los héroes");
    } finally {
      setLoading(false);
    }
  };

  // Obtener un héroe por ID
  const getHero = async (id) => {
    setHeroData(null);
    setError(null);
    setLoading(true);

    try {
      const response = await fetchSuperHero(id);
      setHeroData(response);
      toast.success(`Héroe encontrado: ${response.name}`, { autoClose: 3000 });
    } catch (err) {
      setError(err.message);
      toast.error("No se pudo obtener el héroe");
    } finally {
      setLoading(false);
    }
  };
  // Agregar o quitar favoritos
  const toggleFavorite = (hero) => {
    setFavorites((prev) => {
      const exists = prev.find((fav) => fav.id === hero.id);
      const updated = exists
        ? prev.filter((fav) => fav.id !== hero.id)
        : [...prev, hero];

      toast[exists ? "info" : "success"](
        exists
          ? `${hero.name} eliminado de favoritos`
          : `${hero.name} agregado a favoritos`
      );

      return updated;
    });
  };

  const handleOpenModalFavorites = () => setIsOpenModalFavorites(true);
  const handleCloseFavorites = () => setIsOpenModalFavorites(false);

  const removeAllFromFavorites = () => {
    setFavorites([]);
    toast.info("Se vaciaron los favoritos");
  };

  const removeFromFavorites = (id) => {
    setFavorites((prev) => prev.filter((fav) => fav.id !== id));
    toast.info("Héroe eliminado de favoritos");
  };

  const isFavorite = (hero) => favorites.some((fav) => fav.id === hero.id);

  // CRUD con API
  const addSuperHero = async (payload) => {
    setLoading(true);
    try {
      const response = await createSuperHeroAPI(payload);
      setHeroesData((prev) => [...prev, response]);
    } catch (error) {
      console.error("Error adding hero:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateSuperHero = async (id, updatedData) => {
    setLoading(true);
    try {
      const response = await updateSuperHeroAPI(id, updatedData);
      setHeroesData((prev) =>
        prev.map((hero) => (hero._id === id ? response : hero))
      );
    } catch (error) {
      console.error("Error updating hero:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteSuperHero = async (id) => {
    setLoading(true);
    try {
      await deleteSuperHeroAPI(id);
      setHeroesData((prev) => prev.filter((hero) => hero._id !== id));
    } catch (error) {
      console.error("Error deleting hero:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    superHeroData,              // un solo héroe
    superHeroesData,            // lista de héroes
    loading,
    error,
    getHero,
    getAllHeroes,
    favorites,
    toggleFavorite,
    removeAllFromFavorites,
    removeFromFavorites,
    isOpenModalFavorites,
    handleOpenModalFavorites,
    handleCloseFavorites,
    isFavorite,
    addSuperHero,
    updateSuperHero,
    deleteSuperHero
  };
};

export default useSuperHeroes;
