function Footer() {
  return (
    <footer style={{ 
      background: "#222", 
      color: "white", 
      padding: "1.5rem", 
      textAlign: "center",
      fontSize: "0.95rem"
    }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <p style={{ marginBottom: "0.5rem" }}>
          <strong>SICOR Ventas y servicios de Coahuila</strong> | 
          📍 Emilio Arizpe de la Maza 1531 hacienda el Cortijo, Saltillo, Coahuila | 
          📞 (844) 585-4152
        </p>
        <p style={{ marginTop: "0.5rem", opacity: 0.8, fontSize: "0.85rem" }}>
          © {new Date().getFullYear()} Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
