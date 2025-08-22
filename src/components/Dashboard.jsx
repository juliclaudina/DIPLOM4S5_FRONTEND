// Dashboard.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { useSuperHeroesContext } from "../contexts/SuperHeroesContext";

const Dashboard = () => {
  const { superHeroesData, getAllHeroes, deleteSuperHero } = useSuperHeroesContext();

  useEffect(() => {
    getAllHeroes(); // cargar los superhéroes al montar
  }, []);

  const navigate = useNavigate();

  const handleAdd = () => {
    navigate("/crear-superheroe");
  };

  const handleEdit = (id) => {
    navigate(`/editar-superheroe/${id}`);
  };

  const handleDeleteSwal = async (id) => {
    const confirmDelete = await Swal.fire({
      title: "¿Estás seguro de que deseas eliminar este superhéroe?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e3342f",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (confirmDelete.isConfirmed) {
      try {
        await deleteSuperHero(id);
        toast.success(`Superhéroe con ID ${id} eliminado con éxito`);
        navigate("/dashboard");
      } catch (error) {
        toast.error(`Error al eliminar el superhéroe con ID ${id}`);
        console.error(error);
      }
    } else {
      toast.info("Eliminación cancelada");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">🦸 Dashboard de Superhéroes</h1>
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          ➕ Agregar Superhéroe
        </button>
      </div>

      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Nombre Común</th>
            <th className="p-2 border">Nombre Real</th>
            <th className="p-2 border">Género</th>
            <th className="p-2 border">Raza</th>
            <th className="p-2 border">Ocupación</th>
            <th className="p-2 border">Creador</th>
            <th className="p-2 border">Fecha Creación</th>
            <th className="p-2 border">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {superHeroesData.map((hero) => (
            <tr key={hero._id}>
              <td className="p-2 border">{hero.nombreComun}</td>
              <td className="p-2 border">{hero.nombreReal}</td>
              <td className="p-2 border">{hero.genero}</td>
              <td className="p-2 border">{hero.raza}</td>
              <td className="p-2 border">{hero.ocupacion}</td>
              <td className="p-2 border">{hero.creador}</td>
              <td className="p-2 border">
                {new Date(hero.createdAt).toLocaleDateString("es-AR")}
              </td>
              <td className="p-2 border">
                <button
                  onClick={() => handleEdit(hero._id)}
                  className="bg-yellow-400 px-2 py-1 rounded mr-2"
                >
                  ✏️ Editar
                </button>
                <button
                  onClick={() => handleDeleteSwal(hero._id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  🗑️ Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
