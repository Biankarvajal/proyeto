import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    usuario_id: "",
    nombre: "",
    correo: "",
    contraseña: "",
    cantidad_paciente: 0,
    agreeToTerms: false,
  });

  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "cantidad_paciente" ? parseInt(value, 10) : value,
    }));
  };

  const handleCheckbox = (checked: boolean) => {
    setForm((prev) => ({ ...prev, agreeToTerms: checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMensaje("");

    if (!form.agreeToTerms) {
      setError("Debe aceptar los términos para continuar.");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/usuarios/crear", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          usuario_id: form.usuario_id,
          nombre: form.nombre,
          correo: form.correo,
          contraseña: form.contraseña,
          cantidad_paciente: form.cantidad_paciente,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMensaje("Registro exitoso. Redirigiendo al inicio de sesión...");
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setError(data.error || "Error al registrar usuario");
      }
    } catch (err) {
      setError("Error al conectar con el servidor");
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
          <Button asChild>
            <Link to="/signup">REGISTRARSE</Link>
          </Button>
          <Button asChild>
            <Link to="/login">INICIAR SESIÓN</Link>
          </Button>
        </div>
      </div>

      {/* Left - Gradient */}
      <div className="flex-1 bg-gradient-ocean flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-ocean-deep/20 via-transparent to-ocean-bright/30"></div>
        <div className="text-center z-10">
          <h1 className="text-6xl font-bold text-cream-soft mb-4 drop-shadow-lg">Registrarse</h1>
          <div className="w-16 h-1 bg-cream-soft mx-auto rounded-full"></div>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 bg-cream-soft flex items-center justify-center p-8">
        <Card className="w-full max-w-md border-0 shadow-none bg-transparent">
          <CardContent className="space-y-6 p-0">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && <p className="text-red-500 text-sm">{error}</p>}
              {mensaje && <p className="text-green-500 text-sm">{mensaje}</p>}

              <div className="space-y-2">
                <Label htmlFor="usuario_id" className="text-coral-soft text-sm uppercase">
                  Cedula
                </Label>
                <Input
                  id="usuario_id"
                  name="usuario_id"
                  value={form.usuario_id}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nombre" className="text-coral-soft text-sm uppercase">
                  Nombre
                </Label>
                <Input
                  id="nombre"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="correo" className="text-coral-soft text-sm uppercase">
                  Correo Electrónico
                </Label>
                <Input
                  id="correo"
                  name="correo"
                  type="email"
                  value={form.correo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contraseña" className="text-coral-soft text-sm uppercase">
                  Contraseña
                </Label>
                <Input
                  id="contraseña"
                  name="contraseña"
                  type="password"
                  value={form.contraseña}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cantidad_paciente" className="text-coral-soft text-sm uppercase">
                  Cantidad de Pacientes
                </Label>
                <Input
                  id="cantidad_paciente"
                  name="cantidad_paciente"
                  type="number"
                  value={form.cantidad_paciente}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  checked={form.agreeToTerms}
                  onCheckedChange={handleCheckbox}
                  className="border-coral-soft data-[state=checked]:bg-coral-soft data-[state=checked]:border-coral-soft"
                />
                <Label htmlFor="terms" className="text-sm text-coral-soft">
                  Acepto los{" "}
                  <Link to="/terms" className="underline text-coral-deep hover:text-coral-soft transition-colors">
                    términos de servicio
                  </Link>
                </Label>
              </div>

              <Button
                type="submit"
                className="w-full py-3 text-base font-semibold"
                disabled={!form.agreeToTerms}
              >
                REGISTRARSE
              </Button>
            </form>

            <div className="text-center pt-4">
              <p className="text-sm text-muted-foreground">
                ¿Ya tienes una cuenta?{" "}
                <Link to="/login" className="text-ocean-bright hover:text-ocean-deep font-medium transition-colors">
                  Inicia sesión aquí
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Register;
