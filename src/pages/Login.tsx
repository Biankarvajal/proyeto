import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // Guardar userId en localStorage
        localStorage.setItem("userId", data.userId);
        console.log("Login exitoso. userId:", data.userId);
        navigate("/dashboard");
      } else {
        console.error("Error de autenticación:", data.message);
        alert("Correo o contraseña incorrectos.");
      }
    } catch (error) {
      console.error("Error en el login:", error);
      alert("Ocurrió un error al iniciar sesión.");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 flex justify-between items-center p-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-cream-soft rounded-full"></div>
          <span className="text-cream-soft font-semibold text-lg">WEBSITE</span>
        </div>
        <div className="flex gap-3">
          <Button variant="outline-light" asChild>
            <Link to="/signup">REGISTRARSE</Link>
          </Button>
          <Button variant="ocean" asChild>
            <Link to="/login">INICIAR SESIÓN</Link>
          </Button>
        </div>
      </div>

      {/* Izquierda */}
      <div className="flex-1 bg-gradient-warm flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-coral-deep/30 via-transparent to-coral-soft/20"></div>
        <div className="text-center z-10">
          <h1 className="text-6xl font-bold text-cream-soft mb-4 drop-shadow-lg">Iniciar Sesión</h1>
          <div className="w-16 h-1 bg-cream-soft mx-auto rounded-full"></div>
        </div>
      </div>

      {/* Derecha */}
      <div className="flex-1 bg-cream-soft flex items-center justify-center p-8">
        <Card className="w-full max-w-md border-0 shadow-none bg-transparent">
          <CardContent className="space-y-6 p-0">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-coral-soft text-sm font-medium uppercase tracking-wider">
                  CORREO ELECTRÓNICO
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="border-mint-fresh focus:border-ocean-bright focus:ring-ocean-bright bg-white/50"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-coral-soft text-sm font-medium uppercase tracking-wider">
                  CONTRASEÑA
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="border-mint-fresh focus:border-ocean-bright focus:ring-ocean-bright bg-white/50"
                  required
                />
              </div>

              <Button type="submit" variant="coral" className="w-full py-3 text-base font-semibold">
                INICIAR SESIÓN
              </Button>
            </form>

            <div className="text-center space-y-3 pt-4">
              <Link
                to="/forgot-password"
                className="block text-sm text-ocean-bright hover:text-ocean-deep transition-colors"
              >
                ¿Olvidaste tu contraseña?
              </Link>

              <p className="text-sm text-muted-foreground">
                ¿No tienes una cuenta?{" "}
                <Link to="/signup" className="text-ocean-bright hover:text-ocean-deep font-medium transition-colors">
                  Regístrate aquí
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
