import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-soft">
      {/* Header */}
      <div className="flex justify-between items-center p-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-ocean-deep rounded-full"></div>
          <span className="text-ocean-deep font-semibold text-lg">WEBSITE</span>
        </div>
        <div className="flex gap-3">
          <Button variant="ocean" asChild>
            <Link to="/signup">REGISTRARSE</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/login">INICIAR SESIÓN</Link>
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-[80vh]">
        <div className="text-center max-w-2xl mx-auto px-6">
          <h1 className="text-6xl font-bold text-ocean-deep mb-6">
            Welcome to Your
            <br />
            <span className="text-coral-soft">Beautiful Website</span>
          </h1>
          <p className="text-xl text-ocean-bright mb-8 leading-relaxed">
            Experience a modern authentication system with beautiful gradients 
            and clean design. Sign up or login to get started.
          </p>
          
          <div className="flex gap-4 justify-center">
            <Button variant="coral" size="lg" asChild>
              <Link to="/signup">Comenzar</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/login">Iniciar Sesión</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Features Preview */}
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-6 text-center">
          <div className="w-12 h-12 bg-ocean-deep rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-cream-soft" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-ocean-deep mb-2">Secure Authentication</h3>
          <p className="text-ocean-bright">Modern and secure user authentication system</p>
        </div>
        
        <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-6 text-center">
          <div className="w-12 h-12 bg-coral-soft rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-cream-soft" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-ocean-deep mb-2">Beautiful Design</h3>
          <p className="text-ocean-bright">Stunning gradients and modern user interface</p>
        </div>
      </div>
    </div>
  );
};

export default Index;
