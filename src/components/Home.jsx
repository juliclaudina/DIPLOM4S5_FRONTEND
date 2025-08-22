import SearchHeroForm from "./SearchHeroForm";
import HeroDisplay from "./HeroDisplay";

function Home() {
  return (
    <section className="min-h-screen bg-[#0d0d2b] flex flex-col items-center justify-center px-4 text-white">
      <h1 className="text-4xl font-bold mb-4 text-white">
        Bienvenido a Mi Universo de Superhéroes 🦸‍♂️
      </h1>
      <p className="text-lg text-white mb-6">
        Descubrí información en tiempo real sobre tus héroes y villanos favoritos.
      </p>

      {/* Cards descriptivas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 w-full max-w-5xl">
        <div className="bg-[#1a1a40] p-6 rounded shadow text-center">
          <h2 className="text-xl font-semibold mb-2">🦸 Info General</h2>
          <p className="text-gray-300 text-sm">
            Conocé sus nombres reales, poderes, biografía y mucho más.
          </p>
        </div>
        <div className="bg-[#1a1a40] p-6 rounded shadow text-center">
          <h2 className="text-xl font-semibold mb-2">🔎 Buscá Héroes</h2>
          <p className="text-gray-300 text-sm">
            Ingresá el nombre de tu superhéroe favorito y descubrí sus datos al instante.
          </p>
        </div>
        <div className="bg-[#1a1a40] p-6 rounded shadow text-center">
          <h2 className="text-xl font-semibold mb-2">⭐ Favoritos</h2>
          <p className="text-gray-300 text-sm">
            Guardá tus héroes preferidos y accedé rápido a sus perfiles.
          </p>
        </div>
      </div>

      {/* Formulario de búsqueda */}
      <SearchHeroForm />
      {/* Mostrar héroe buscado */}
      <HeroDisplay />
    </section>
  );
}

export default Home;
