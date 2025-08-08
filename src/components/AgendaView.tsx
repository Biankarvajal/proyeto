import { FC, useState, useEffect } from "react";

interface Recordatorio {
  id: number;
  usuario_id: number;
  titulo: string;
  descripcion: string;
  fecha: string;
  categoria?: string;
}

const categorias = {
  salud: { color: "green", emoji: "🩺" },
  trabajo: { color: "blue", emoji: "💼" },
  estudio: { color: "purple", emoji: "📚" },
  personal: { color: "pink", emoji: "🎉" },
};

export const AgendaView: FC = () => {
  const [recordatorios, setRecordatorios] = useState<Recordatorio[]>([]);
  const [filtro, setFiltro] = useState("");
  const [editando, setEditando] = useState<Recordatorio | null>(null);

  const rawId = localStorage.getItem("user_Id");
  const usuarioId = rawId ? Number(rawId) : null;

  useEffect(() => {
    if (!usuarioId || isNaN(usuarioId)) return;
    fetch(`http://localhost:3000/api/recordatorios/${usuarioId}`)
      .then((res) => res.json())
      .then(setRecordatorios)
      .catch((err) => console.error("Error al cargar recordatorios:", err));
  }, [usuarioId]);

  const añadirNuevoRecordatorio = () => {
    if (!usuarioId || isNaN(usuarioId)) {
      alert("⚠️ No hay usuario logueado. Por favor inicia sesión.");
      return;
    }

    const nuevo = {
      usuario_id: usuarioId,
      titulo: "Nuevo recordatorio",
      descripcion: "Recordatorio automático",
      fecha: new Date().toISOString().split("T")[0],
      categoria: "personal",
    };

    fetch("http://localhost:3000/api/recordatorios/agregar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevo),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Error al guardar");
        return res.json();
      })
      .then(({ recordatorio }) => {
        setRecordatorios((prev) => [...prev, recordatorio]);
        setEditando(recordatorio);
      })
      .catch((err) => console.error("🚨 Error al añadir:", err));
  };

  const guardarCambios = () => {
    if (!editando) return;

    fetch(`http://localhost:3000/api/recordatorios/${editando.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editando),
    })
      .then((res) => res.json())
      .then(() => {
        setRecordatorios((prev) =>
          prev.map((r) => (r.id === editando.id ? editando : r))
        );
        setEditando(null);
      })
      .catch((err) => console.error("Error al guardar:", err));
  };

  const eliminarRecordatorio = (id: number) => {
    if (!confirm("¿Seguro que deseas eliminar este recordatorio?")) return;

    fetch(`http://localhost:3000/api/recordatorios/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        setRecordatorios((prev) => prev.filter((r) => r.id !== id));
      })
      .catch((err) => console.error("❌ Error al eliminar:", err));
  };

  const filtrar = recordatorios.filter(
    (r) =>
      r.titulo.toLowerCase().includes(filtro.toLowerCase()) ||
      r.descripcion.toLowerCase().includes(filtro.toLowerCase())
  );

  if (!usuarioId || isNaN(usuarioId)) {
    return (
      <p className="p-6 text-center text-red-600 font-semibold">
        🔒 Debes iniciar sesión para acceder a tu agenda.
      </p>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-12 font-sans relative">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold">Recordatorios</h1>
        <input
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          placeholder="🔍 Buscar..."
          className="mt-4 px-4 py-2 border rounded w-full max-w-sm mx-auto"
        />
      </header>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {filtrar.map((r) => {
          const estilo =
            categorias[r.categoria as keyof typeof categorias] || {
              color: "gray",
              emoji: "🗒️",
            };
          return (
            <div
              key={r.id}
              className={`bg-white border-l-4 border-${estilo.color}-400 rounded p-6 shadow`}
            >
              <div>
                <p className="text-xs text-gray-400 uppercase mb-1">
                  {estilo.emoji} {r.categoria || "General"}
                </p>
                <h3 className="text-lg font-semibold">{r.titulo}</h3>
                <p className="text-sm text-gray-600 mt-2">{r.descripcion}</p>
              </div>
              <div className="flex justify-between items-center mt-6 text-sm">
                <span className="bg-gray-100 px-3 py-1 rounded">
                  📅 {r.fecha}
                </span>
                <div className="space-x-3">
                  <button
                    onClick={() => setEditando(r)}
                    className="text-blue-600 hover:underline"
                  >
                    ✏️ Editar
                  </button>
                  <button
                    onClick={() => eliminarRecordatorio(r.id)}
                    className="text-red-500 hover:underline"
                  >
                    🗑️ Eliminar
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {editando && (
        <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded shadow w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">✏️ Editar recordatorio</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                guardarCambios();
              }}
            >
              <input
                value={editando.titulo}
                onChange={(e) =>
                  setEditando({
                    ...editando,
                    titulo: e.target.value,
                  })
                }
                className="w-full mb-3 px-4 py-2 border rounded"
                placeholder="Título"
              />
              <textarea
                value={editando.descripcion}
                onChange={(e) =>
                  setEditando({
                    ...editando,
                    descripcion: e.target.value,
                  })
                }
                className="w-full mb-3 px-4 py-2 border rounded"
                placeholder="Descripción"
              />
              <input
                type="date"
                value={editando.fecha}
                onChange={(e) =>
                  setEditando({
                    ...editando,
                    fecha: e.target.value,
                  })
                }
                className="w-full mb-3 px-4 py-2 border rounded"
              />
              <select
                value={editando.categoria || ""}
                onChange={(e) =>
                  setEditando({
                    ...editando,
                    categoria: e.target.value,
                  })
                }
                className="w-full mb-4 px-4 py-2 border rounded"
              >
                <option value="">Sin categoría</option>
                <option value="salud">🩺 Salud</option>
                <option value="trabajo">💼 Trabajo</option>
                <option value="estudio">📚 Estudio</option>
                <option value="personal">🎉 Personal</option>
              </select>
              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setEditando(null)}
                  className="text-sm text-gray-500 hover:underline"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <button
        onClick={añadirNuevoRecordatorio}
        className="fixed bottom-6 right-6 bg-indigo-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-indigo-500"
      >
        ➕ Nuevo
      </button>
    </section>
  );
};
