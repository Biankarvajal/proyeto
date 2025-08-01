import { useState } from 'react';
import { User, FileText, Video, Lightbulb, Dumbbell } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

type ResourceType = 'guides' | 'videos' | 'exercises' | 'articles';

interface Resource {
  id: string;
  title: string;
  description: string;
  type: ResourceType;
  duration?: string;
}

export function ResourcesView() {
  const [activeFilter, setActiveFilter] = useState<ResourceType>('guides');

  const resources: Resource[] = [
    {
      id: '1',
      title: 'Guía de Estimulación Cognitiva',
      description: 'Técnicas prácticas para mantener activa la mente del paciente',
      type: 'guides'
    },
    {
      id: '2',
      title: 'Manejo de Comportamientos Desafiantes',
      description: 'Estrategias para lidiar con agitación y agresividad',
      type: 'guides'
    },
    {
      id: '3',
      title: 'Técnicas de Relajación',
      description: 'Video demostrativo de ejercicios de respiración y calma',
      type: 'videos',
      duration: '15 min'
    },
    {
      id: '4',
      title: 'Ejercicios de Memoria',
      description: 'Actividades diarias para fortalecer la memoria',
      type: 'exercises'
    },
    {
      id: '5',
      title: 'Nutrición en Demencia',
      description: 'Artículo sobre alimentación adecuada para pacientes',
      type: 'articles'
    },
    {
      id: '6',
      title: 'Comunicación Efectiva',
      description: 'Video sobre cómo mejorar la comunicación con el paciente',
      type: 'videos',
      duration: '20 min'
    },
    {
      id: '7',
      title: 'Ejercicios Físicos Suaves',
      description: 'Rutina de ejercicios adaptados para personas mayores',
      type: 'exercises'
    },
    {
      id: '8',
      title: 'Últimos Avances en Tratamiento',
      description: 'Artículo científico sobre nuevas terapias disponibles',
      type: 'articles'
    },
    {
      id: '9',
      title: 'Autocuidado del Cuidador',
      description: 'Guía completa para mantener tu bienestar emocional',
      type: 'guides'
    }
  ];

  const filterButtons = [
    { type: 'guides' as ResourceType, label: 'GUÍAS', icon: Lightbulb },
    { type: 'videos' as ResourceType, label: 'VIDEOS', icon: Video },
    { type: 'exercises' as ResourceType, label: 'EJERCICIOS', icon: Dumbbell },
    { type: 'articles' as ResourceType, label: 'ARTÍCULOS', icon: FileText }
  ];

  const filteredResources = resources.filter(resource => resource.type === activeFilter);

  const getResourceIcon = (type: ResourceType) => {
    switch (type) {
      case 'guides': return Lightbulb;
      case 'videos': return Video;
      case 'exercises': return Dumbbell;
      case 'articles': return FileText;
    }
  };

  return (
    <div className="flex-1 p-6 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">RECURSOS</h1>
        <div className="flex items-center space-x-2 text-muted-foreground">
          <User size={20} />
          <span>USUARIO</span>
        </div>
      </div>

      {/* Filter buttons */}
      <div className="flex justify-center space-x-4 mb-8">
        {filterButtons.map((filter) => {
          const Icon = filter.icon;
          return (
            <Button
              key={filter.type}
              onClick={() => setActiveFilter(filter.type)}
              variant={activeFilter === filter.type ? "default" : "outline"}
              className={`px-8 py-6 text-lg font-medium rounded-xl ${
                activeFilter === filter.type 
                  ? 'bg-accent text-accent-foreground shadow-lg' 
                  : 'hover:bg-accent/10'
              }`}
            >
              <Icon size={24} className="mr-3" />
              {filter.label}
            </Button>
          );
        })}
      </div>

      {/* Resources grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource) => {
          const Icon = getResourceIcon(resource.type);
          return (
            <Card key={resource.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <Icon size={24} className="text-accent mt-1" />
                  {resource.duration && (
                    <span className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground">
                      {resource.duration}
                    </span>
                  )}
                </div>
                <CardTitle className="text-lg leading-tight">
                  {resource.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {resource.description}
                </p>
                <Button 
                  variant="outline" 
                  className="w-full hover:bg-accent hover:text-accent-foreground"
                >
                  VER
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Empty state */}
      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">
            No hay recursos disponibles para esta categoría
          </p>
        </div>
      )}
    </div>
  );
}