import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "../components/Sidebar";
import { AgendaView } from "../components/AgendaView";
import { ResourcesView } from "../components/ResourcesView";
import { PlaceholderView } from "../components/PlaceholderView";
import MiPaciente from "../components/MiPaciente";

const Dashboard = () => {
  const [activeView, setActiveView] = useState("agenda");
  const [recordatorios, setRecordatorios] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);
  const [user_Id, setUser_Id] = useState<string | null>(null);
  const navigate = useNavigate();

  // Cargar el user_Id desde localStorage
  useEffect(() => {
    const storedId = localStorage.getItem("user_Id");

    if (!storedId || storedId === "undefined" || storedId === "null") {
      console.warn("user_Id no válido:", storedId);
      navigate("/");
    } else {
      setUser_Id(storedId);
    }
  }, [navigate]);

  // Cargar recordatorios del usuario
  useEffect(() => {
    if (!user_Id) return;

    const cargarRecordatorios = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/recordatorios/${user_Id}`);
        const data = await res.json();

        if (Array.isArray(data)) {
          setRecordatorios(data);
        } else if (data && Array.isArray(data.recordatorios)) {
          setRecordatorios(data.recordatorios);
        } else {
          console.warn("Formato inesperado:", data);
          setRecordatorios([]);
        }
      } catch (error) {
        console.error("Error al cargar recordatorios:", error);
        setRecordatorios([]);
      } finally {
        setCargando(false);
      }
    };

    cargarRecordatorios();
  }, [user_Id]);

  const renderMainContent = () => {
    if (cargando) {
      return <div className="text-center mt-10 text-gray-500">Cargando recordatorios...</div>;
    }

    switch (activeView) {
      case "agenda":
        return <AgendaView recordatorios={recordatorios || []} />;
      case "resources":
        return <ResourcesView />;
      case "profile":
        return <MiPaciente />;
      case "symptoms":
        return (
          <PlaceholderView
            title="REGISTRO DE SÍNTOMAS"
            description="Registra y monitorea los síntomas del paciente"
          />
        );
      case "therapies":
        return (
          <PlaceholderView
            title="TERAPIAS NO FARMACOLÓGICAS"
            description="Accede a terapias y tratamientos alternativos"
          />
        );
      default:
        return <AgendaView recordatorios={recordatorios || []} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <main className="flex-1 p-6">{renderMainContent()}</main>
    </div>
  );
};

export default Dashboard;
