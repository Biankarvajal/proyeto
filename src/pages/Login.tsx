import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const Login = () => {
  const [correo, setCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    localStorage.removeItem("user_Id");

    try {
      const response = await fetch("http://localhost:3000/api/usuarios/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, contraseña }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Error al iniciar sesión");

      const userId = data.usuario_id;
      if (!userId) throw new Error("user_Id no recibido del servidor");

      localStorage.setItem("user_Id", String(userId));
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex font-poppins bg-gradient-to-r from-cream-soft to-ocean-bright relative">
      {/* Botón fijo para volver al inicio */}
      <Link
        to="/"
        className="absolute top-6 right-6 z-50 bg-ocean-bright hover:bg-ocean-deep text-white px-4 py-2 rounded-lg font-semibold shadow transition-all"
      >
        VOLVER AL INICIO
      </Link>

      {/* Izquierda */}
      <div className="flex-1 flex items-center justify-center bg-gradient-ocean relative">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm z-0"></div>
        <div className="z-10 text-center max-w-md px-6">
          <h1 className="text-5xl font-bold text-cream-soft mb-4 drop-shadow-lg">
            ¡Bienvenido a LuminMind!
          </h1>
          <p className="text-white/80 font-medium">
            Accede y comencemos a organizar.
          </p>
        </div>
      </div>

      {/* Derecha */}
      <div className="flex-1 flex items-center justify-center bg-white shadow-inner p-8">
        <Card className="w-full max-w-md shadow-xl border border-coral-soft/30 rounded-lg">
          <CardContent className="space-y-6 px-6 py-8">
            <form onSubmit={handleLogin} className="space-y-5">
              <h2 className="text-2xl font-semibold text-center text-ocean-deep">Iniciar Sesión</h2>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm text-coral-soft font-medium uppercase">
                  Correo Electrónico
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  className="bg-cream-soft border border-coral-soft focus:ring-ocean-bright"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm text-coral-soft font-medium uppercase">
                  Contraseña
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={contraseña}
                  onChange={(e) => setContraseña(e.target.value)}
                  className="bg-cream-soft border border-coral-soft focus:ring-ocean-bright"
                  required
                />
              </div>

              {error && (
                <p className="text-sm text-center text-bright-red">{error}</p>
              )}

              <Button type="submit" className="w-full bg-ocean-bright text-white py-3 hover:bg-ocean-deep">
                INICIAR SESIÓN
              </Button>
            </form>

            <div className="text-center pt-4 space-y-3 text-sm text-muted-foreground">
              <p>
                ¿No tienes una cuenta?{" "}
                <Link to="/signup" className="text-ocean-bright hover:text-ocean-deep font-medium">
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
