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
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setMensaje("Registro exitoso. Redirigiendo al inicio de sesión...");
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setError(data.error || "Error al registrar usuario");
      }
    } catch {
      setError("Error al conectar con el servidor");
    }
  };

  return (
    <div className="min-h-screen flex font-poppins bg-gradient-to-r from-cream-soft to-ocean-bright relative">
      {/* Botón fijo */}
      <Link
        to="/"
        className="absolute top-6 right-6 z-50 bg-ocean-bright hover:bg-ocean-deep text-white px-4 py-2 rounded-lg font-semibold shadow transition-all"
      >
        VOLVER AL INICIO
      </Link>

      {/* Izquierda */}
      <div className="flex-1 flex items-center justify-center bg-gradient-ocean relative">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm z-0" />
        <div className="z-10 text-center max-w-md px-6">
          <h1 className="text-5xl font-bold text-cream-soft mb-4 drop-shadow-lg">¡Crea tu cuenta!</h1>
          <p className="text-white/80 font-medium">Un paso más cerca de mejorar tu organización.</p>
        </div>
      </div>

      {/* Derecha */}
      <div className="flex-1 flex items-center justify-center bg-white shadow-inner p-8">
        <Card className="w-full max-w-md shadow-xl border border-coral-soft/30 rounded-lg">
          <CardContent className="space-y-6 px-6 py-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="text-2xl font-semibold text-center text-ocean-deep">Registro</h2>

              {[
                { label: "Cedula", id: "usuario_id", type: "text", bg: "bg-cream-soft" },
                { label: "Nombre", id: "nombre", type: "text", bg: "bg-white" },
                { label: "Correo Electrónico", id: "correo", type: "email", bg: "bg-white" },
                { label: "Contraseña", id: "contraseña", type: "password", bg: "bg-cream-soft" },
                { label: "Cantidad de Pacientes", id: "cantidad_paciente", type: "number", bg: "bg-white" },
              ].map((field) => (
                <div key={field.id} className="space-y-2">
                  <Label htmlFor={field.id} className="text-sm text-coral-soft font-medium uppercase">
                    {field.label}
                  </Label>
                  <Input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    value={form[field.id as keyof typeof form]}
                    onChange={handleChange}
                    className={`${field.bg} border border-coral-soft focus:ring-ocean-bright`}
                    required
                  />
                </div>
              ))}

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  checked={form.agreeToTerms}
                  onCheckedChange={handleCheckbox}
                  className="border-coral-soft data-[state=checked]:bg-coral-soft"
                />
                <Label htmlFor="terms" className="text-sm text-coral-soft">
                  Toca este botón si estás listo para comenzar
                 
                    
                  
                </Label>
              </div>

              {error && <p className="text-sm text-center text-bright-red">{error}</p>}
              {mensaje && <p className="text-sm text-center text-green-600">{mensaje}</p>}

              <Button
                type="submit"
                className="w-full bg-ocean-bright text-white py-3 hover:bg-ocean-deep"
                disabled={!form.agreeToTerms}
              >
                REGISTRARSE
              </Button>
            </form>

            <div className="text-center pt-4 space-y-3 text-sm text-muted-foreground">
              <p>
                ¿Ya tienes una cuenta?{" "}
                <Link to="/login" className="text-ocean-bright hover:text-ocean-deep font-medium">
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
