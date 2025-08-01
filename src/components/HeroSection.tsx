import React from 'react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="bg-gradient-hero min-h-[80vh] flex items-center relative overflow-hidden">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center relative">
          {/* Main Content */}
          <h1 className="text-5xl md:text-7xl font-poppins font-bold text-foreground mb-6 leading-tight">
            Cuidado{' '}
          <span style={{ color: '#0081A7' }}>organizado</span>{' '}

            bienestar compartido
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-inter">
            Una plataforma diseñada para ayudarte a organizar el cuidado y sentirte acompañado.
          </p>
          
                  <button
            onClick={() =>
              document.getElementById('welcome-section')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="text-background font-inter font-semibold px-8 py-4 rounded-2xl text-lg hover:opacity-90 transition-all duration-300 hover:scale-105"
            style={{ backgroundColor: '#0081A7' }}
          >
            Ver más
          </button>

          {/* Cositas que vuelan */}
          <div
              className="absolute -top-10 -left-10 text-white px-4 py-2 rounded-lg font-poppins font-semibold text-sm transform -rotate-12 animate-float shadow-sticker"
              style={{ backgroundColor: '#7FD6CB' }} 
            >
              TNC
            </div>

            <div
              className="absolute top-20 -right-16 text-white px-4 py-2 rounded-lg font-poppins font-semibold text-sm transform rotate-12 animate-float-delayed shadow-sticker"
              style={{ backgroundColor: '#f07167' }} 
            >
              Cuidado
            </div>

            <div
              className="absolute -bottom-8 left-16 text-white px-4 py-2 rounded-lg font-poppins font-semibold text-sm transform -rotate-6 animate-bounce-gentle shadow-sticker"
              style={{ backgroundColor: '#f7a58f' }} 
            >
              Recordatorios
            </div>
                  
            <div
            className="absolute bottom-17 -right-8 text-white px-4 py-2 rounded-lg font-poppins font-semibold text-sm transform rotate-6 animate-float shadow-sticker"
            style={{ backgroundColor: '#00AFB9' }}
          >
            Rutinas
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;