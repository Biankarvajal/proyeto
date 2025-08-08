import React, { useState } from 'react';

interface Paciente {
  nombre: string;
  edad: number | '';
  telefono: string;
  fechaNacimiento: string;
  diagnostico: string;
  historial: string;
  tnc: string;
  sintomas: string[];
  cedula: string;
  tipo_sangre: string;
  operaciones_recientes: string;
  centro_medico: string;
  proxima_cita: string;
}

const MiPaciente: React.FC = () => {
  const [paciente, setPaciente] = useState<Paciente>({
    nombre: '',
    edad: '',
    telefono: '',
    fechaNacimiento: '',
    diagnostico: '',
    historial: '',
    tnc: '',
    sintomas: [''],
    cedula: '',
    tipo_sangre: '',
    operaciones_recientes: '',
    centro_medico: '',
    proxima_cita: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPaciente({ ...paciente, [name]: name === 'edad' ? Number(value) || '' : value });
  };

  const handleSintomaChange = (index: number, value: string) => {
    const nuevosSintomas = [...paciente.sintomas];
    nuevosSintomas[index] = value;
    setPaciente({ ...paciente, sintomas: nuevosSintomas });
  };

  const agregarSintoma = () => {
    setPaciente({ ...paciente, sintomas: [...paciente.sintomas, ''] });
  };

  const eliminarSintoma = (index: number) => {
    const nuevosSintomas = paciente.sintomas.filter((_, i) => i !== index);
    setPaciente({ ...paciente, sintomas: nuevosSintomas });
  };

  const guardarDatos = async () => {
    try {
      const user_Id = localStorage.getItem("user_Id");

      const payload = {
        paciente_id: crypto.randomUUID(),
        nombre: paciente.nombre,
        edad: paciente.edad,
        telefono: paciente.telefono,
        fecha_nacimiento: paciente.fechaNacimiento,
        usuario_id: user_Id,
        diagnóstico_TNC: paciente.diagnostico,
        historial: paciente.historial,
        tnc: paciente.tnc,
        sintomas: paciente.sintomas,
        cedula: paciente.cedula,
        tipo_sangre: paciente.tipo_sangre,
        operaciones_recientes: paciente.operaciones_recientes,
        centro_medico: paciente.centro_medico,
        proxima_cita: paciente.proxima_cita
      };

      const res = await fetch("http://localhost:3000/api/pacientes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const text = await res.text();
      console.log("Respuesta del servidor:", text);

      if (!res.ok) {
        throw new Error("Error al guardar los datos: " + text);
      }

      alert("Paciente registrado exitosamente");
    } catch (error: any) {
      console.error("Error:", error);
      alert("Hubo un problema al guardar el paciente: " + error.message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white p-8 rounded-xl shadow-lg border border-[#7fd6cb]">
      <h2 className="text-3xl font-bold text-[#00afb9] mb-6"> Mi Paciente</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input name="nombre" value={paciente.nombre} onChange={handleChange} placeholder="Nombre" className="input-field" />
        <input name="edad" type="number" value={paciente.edad} onChange={handleChange} placeholder="Edad" className="input-field" />
        <input name="telefono" value={paciente.telefono} onChange={handleChange} placeholder="Teléfono" className="input-field" />
        <input name="fechaNacimiento" type="date" value={paciente.fechaNacimiento} onChange={handleChange} className="input-field" />
        <input name="cedula" value={paciente.cedula} onChange={handleChange} placeholder="Cédula" className="input-field" />
        <input name="tipo_sangre" value={paciente.tipo_sangre} onChange={handleChange} placeholder="Tipo de sangre" className="input-field" />
      </div>

      <textarea name="diagnostico" value={paciente.diagnostico} onChange={handleChange} placeholder="Diagnóstico TNC" className="input-field mt-6" />
      <textarea name="historial" value={paciente.historial} onChange={handleChange} placeholder="Historial médico" className="input-field mt-4" />
      <textarea name="operaciones_recientes" value={paciente.operaciones_recientes} onChange={handleChange} placeholder="Operaciones recientes" className="input-field mt-4" />
      <input name="centro_medico" value={paciente.centro_medico} onChange={handleChange} placeholder="Centro médico" className="input-field mt-4" />
      <input name="proxima_cita" type="date" value={paciente.proxima_cita} onChange={handleChange} className="input-field mt-4" />

      <h3 className="text-xl font-semibold text-[#f07167] mt-8 mb-4">Síntomas</h3>
      {paciente.sintomas.map((sintoma, index) => (
        <div key={index} className="flex items-center gap-3 mb-3">
          <input
            value={sintoma}
            onChange={(e) => handleSintomaChange(index, e.target.value)}
            placeholder={`Síntoma ${index + 1}`}
            className="input-field flex-1"
          />
          <button type="button" onClick={() => eliminarSintoma(index)} className="text-[#f07167] hover:text-red-600 text-lg">🗑️</button>
        </div>
      ))}

      <div className="flex gap-4 mt-6">
        <button
          type="button"
          onClick={agregarSintoma}
          className="px-4 py-2 bg-[#f7a58f] text-white rounded-md hover:bg-[#f07167] transition"
        >
           Agregar síntoma
        </button>
        <button
          type="button"
          onClick={guardarDatos}
          className="px-4 py-2 bg-[#00afb9] text-white rounded-md shadow hover:bg-[#0099a1] transition"
        >
          Guardar
        </button>
      </div>
    </div>
  );
};

export default MiPaciente;
