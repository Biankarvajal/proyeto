import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye } from "lucide-react";

export const AgendaView = ({ recordatorios }: { recordatorios: any[] }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [nuevoTitulo, setNuevoTitulo] = useState("");
  const [nuevaDescripcion, setNuevaDescripcion] = useState("");

  const handleAddReminder = () => {
    if (!nuevoTitulo) return;

    const nuevo = {
      id: recordatorios.length + 1,
      titulo: nuevoTitulo,
      descripcion: nuevaDescripcion,
    };

    console.log("Nuevo recordatorio:", nuevo);
    setIsDialogOpen(false);
    setNuevoTitulo("");
    setNuevaDescripcion("");
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Agenda</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-white hover:bg-primary/90">Agregar recordatorio</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nuevo Recordatorio</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                placeholder="Título"
                value={nuevoTitulo}
                onChange={(e) => setNuevoTitulo(e.target.value)}
              />
              <Textarea
                placeholder="Descripción"
                value={nuevaDescripcion}
                onChange={(e) => setNuevaDescripcion(e.target.value)}
              />
              <div className="flex justify-end space-x-2">
                <Button
                  onClick={() => setIsDialogOpen(false)}
                  className="border border-input text-foreground bg-transparent hover:bg-muted"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleAddReminder}
                  className="bg-primary text-white hover:bg-primary/90"
                >
                  Guardar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {recordatorios.map((recordatorio: any, index: number) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{recordatorio.titulo}</CardTitle>
              <CardDescription>{recordatorio.descripcion}</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-end">
              <Button
                size="sm"
                className="ml-4 border border-input bg-transparent text-foreground hover:bg-muted"
              >
                <Eye size={16} className="mr-1" />
                Ver
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
