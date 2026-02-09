import { useState } from "react";
import "../stylesheets/Contacto.css";


function Contacto() {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    mensaje: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { nombre, correo, mensaje } = formData;

    const subject = encodeURIComponent(
      `Contacto desde la web - ${nombre}`
    );

    const body = encodeURIComponent(
      `Nombre: ${nombre}\nCorreo: ${correo}\n\nMensaje:\n${mensaje}`
    );

    window.location.href = `mailto:ventasyserviciosdecoahuila@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <main className="contact-page">
      <section className="contact-container">
        <h1>Contáctanos</h1>
        <p>
          Escríbenos y con gusto te atenderemos lo antes posible.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nombre">Nombre</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              required
              value={formData.nombre}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="correo">Correo electrónico</label>
            <input
              type="email"
              id="correo"
              name="correo"
              required
              value={formData.correo}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea
              id="mensaje"
              name="mensaje"
              rows="4"
              required
              value={formData.mensaje}
              onChange={handleChange}
            ></textarea>
          </div>

          <button type="submit" className="btn-primary">
            Enviar mensaje
          </button>
        </form>
      </section>
    </main>
  );
}

export default Contacto;
