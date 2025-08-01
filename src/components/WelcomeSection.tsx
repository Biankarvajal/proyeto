import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, Palette, MessageCircle } from 'lucide-react';

const WelcomeSection = () => {
  const cards = [
    {
      id: 1,
      label: "Mision",
      title: "Who we are & what we do",
      description: "Discover our journey and expertise in creating amazing digital experiences",
      icon: Users,
      bgColor: "bg-gradient-orange",
      delay: "0ms"
    },
    {
      id: 2,
      label: "Vision", 
      title: "We'll design your projects",
      description: "Transform your ideas into stunning visual experiences with our design expertise",
      icon: Palette,
      bgColor: "#7FD6CB",
      delay: "200ms"
    },
    {
      id: 3,
      label: "Valores",
      title: "Drop us your message!",
      description: "Ready to start your project? Let's discuss how we can help you succeed",
      icon: MessageCircle,
      bgColor: "bg-bright-red",
      delay: "400ms"
    }
  ];

  return (
    <section id="welcome-section" className="py-20 bg-background">"
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mb-4">
            Bienvenido a{' '}
            <span style={{ color: '#0081A7' }}>LuminMind</span>
          </h2>
          <p className="text-xl text-muted-foreground font-inter">
           ¡Dejemos todo en orden!
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {cards.map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.id}
                className="group relative"
                style={{ animationDelay: card.delay }}
              >
                <div className="bg-gradient-card rounded-3xl p-8 shadow-card hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-border/50">
                  {/* Card Label */}
                  <div className="inline-block mb-6">
                    <span className={`${card.bgColor} text-white px-4 py-2 rounded-full text-sm font-poppins font-semibold uppercase tracking-wide`}>
                      {card.label}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="mb-6">
                    <div className={`w-16 h-16 ${card.bgColor} rounded-2xl flex items-center justify-center shadow-soft`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-poppins font-bold text-foreground mb-4 leading-tight">
                    {card.title}
                  </h3>
                  
                  <p className="text-muted-foreground font-inter mb-6 leading-relaxed">
                    {card.description}
                  </p>
                  
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;