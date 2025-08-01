import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { AgendaView } from "@/components/AgendaView";
import { ResourcesView } from "@/components/ResourcesView";
import { PlaceholderView } from "@/components/PlaceholderView";

const Dashboard = () => {
  const [activeView, setActiveView] = useState("agenda");
  const [recordatorios, setRecordatorios] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);
  const navigate = useNavigate();

  const usuario_id = localStorage.getItem("usuario_id");

  useEffect(() => {
    if (!usuario_id) {
      navigate("/"); // Redirigir si no hay sesión
      return;
    }

    const cargarRecordatorios = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/recordatorios/${usuario_id}`);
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
  }, [usuario_id, navigate]);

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
        return (
          <PlaceholderView
            title="PERFIL"
            description="Gestiona tu información personal y configuración de la cuenta"
          />
        );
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
