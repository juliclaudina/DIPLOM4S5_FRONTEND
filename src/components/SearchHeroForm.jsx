import { useState, useEffect } from "react";
import { useSuperHeroesContext } from "../contexts/SuperHeroesContext";
import { Search } from "lucide-react";

function SearchHeroForm() {
  const [hero, setHero] = useState("");
  const { getHero } = useSuperHeroesContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!hero.trim()) {
      alert("Por favor, ingrese un superhéroe válido.");
      return;
    }
    getHero(hero);
  };

  useEffect(() => {
    // Búsqueda inicial por defecto
    getHero("Batman");
  }, []);

  return (
    <form
      onSubmit={handleSubmit}
      className="flex justify-center items-center my-6"
    >
      <div className="relative w-full max-w-xl">
        <input
          type="text"
          value={hero}
          onChange={(e) => setHero(e.target.value)}
          placeholder="Buscar superhéroe..."
          className="w-full p-3 pr-12 rounded-full border-2 border-red-500 focus:outline-none focus:ring-2 focus:ring-red-400 shadow-sm"
        />
        <button
          type="submit"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-red-600 hover:text-red-800"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>
    </form>
  );
}

export default SearchHeroForm;
