import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useSuperHeroesContext } from "../contexts/SuperHeroesContext";
import { useForm } from "react-hook-form";

const HeroUpdate = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm();

  const [error, setError] = useState(null);
  const { id } = useParams();
  const { superHeroesData, updateSuperHero } = useSuperHeroesContext();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    const payload = {
      nombreComun: data.nombreComun,
      nombreReal: data.nombreReal,
      genero: data.genero || "Desconocido",
      raza: data.raza || "Desconocida",
      ocupacion: data.ocupacion || "Desconocida",
      creador: data.creador || "Julieta",
    };

    try {
      await updateSuperHero(id, payload);
      navigate("/dashboard");
      alert("Superhéroe actualizado exitosamente");
    } catch (err) {
      setError("Error al actualizar el superhéroe");
      console.error(err);
    }
  };

  // Cargar datos del superhéroe al montar el componente
  useEffect(() => {
    const currentHero = superHeroesData.find(
      (h) => h._id === id || h.id === id
    );
    console.log("Current Hero:", currentHero);
    if (currentHero) {
      setValue("nombreComun", currentHero.nombreComun || "");
      setValue("nombreReal", currentHero.nombreReal || "");
      setValue("genero", currentHero.genero || "Desconocido");
      setValue("raza", currentHero.raza || "Desconocida");
      setValue("ocupacion", currentHero.ocupacion || "Desconocida");
      setValue("creador", currentHero.creador || "Julieta");
    }
  }, [id, superHeroesData, setValue]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-800 text-white p-4">
      <div className="bg-gray-900 p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-lg font-semibold mb-4">Actualizar Superhéroe</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Nombre común */}
          <input
            className="border border-gray-700 p-2 rounded mb-4 w-full"
            placeholder="Nombre común"
            type="text"
            {...register("nombreComun", {
              required: "El nombre común es obligatorio",
              minLength: {
                value: 2,
                message: "Debe tener al menos 2 caracteres",
              },
              maxLength: {
                value: 60,
                message: "No puede superar los 60 caracteres",
              },
            })}
          />
          {errors.nombreComun && (
            <p className="text-red-500 mb-4">{errors.nombreComun.message}</p>
          )}

          {/* Nombre real */}
          <input
            className="border border-gray-700 p-2 rounded mb-4 w-full"
            placeholder="Nombre real"
            type="text"
            {...register("nombreReal", {
              required: "El nombre real es obligatorio",
              minLength: {
                value: 2,
                message: "Debe tener al menos 2 caracteres",
              },
              maxLength: {
                value: 60,
                message: "No puede superar los 60 caracteres",
              },
            })}
          />
          {errors.nombreReal && (
            <p className="text-red-500 mb-4">{errors.nombreReal.message}</p>
          )}

          {/* Género */}
          <input
            className="border border-gray-700 p-2 rounded mb-4 w-full"
            placeholder="Género"
            type="text"
            {...register("genero")}
          />

          {/* Raza */}
          <input
            className="border border-gray-700 p-2 rounded mb-4 w-full"
            placeholder="Raza"
            type="text"
            {...register("raza")}
          />

          {/* Ocupación */}
          <input
            className="border border-gray-700 p-2 rounded mb-4 w-full"
            placeholder="Ocupación"
            type="text"
            {...register("ocupacion")}
          />

          {/* Creador */}
          <input
            className="border border-gray-700 p-2 rounded mb-4 w-full"
            placeholder="Creador"
            type="text"
            {...register("creador")}
          />

          {/* Botón */}
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded"
          >
            Actualizar Superhéroe
          </button>
        </form>
      </div>
    </div>
  );
};

export default HeroUpdate;
