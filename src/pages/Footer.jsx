import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        {/* LOGO */}
        <div className="footer-logo">
          <img src="/logo2.png" alt="Dtodo Mates" />
          <span className="footer-logo-text">Dtodo Mates</span>
        </div>

        {/* COPY */}
        <p className="footer-copy">
          © {new Date().getFullYear()} — Adaptado por @Lou.Borria
        </p>

        {/* REDES */}
        <div className="footer-social">
          <span className="footer-social-title">
            Síguenos en redes
          </span>

          <div className="footer-social-icons">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-whatsapp"></i></a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
