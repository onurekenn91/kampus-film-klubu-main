import React from 'react';
// import './Footer.css'; // Hata verdiği için bu satırı kaldırdık.
// Stil kodlarını lütfen global index.css dosyanıza ekleyin.

const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        {/* &copy; -> © (Copyright) sembolünü oluşturur */}
        {/* Bilgileri ayrı span'lara aldık, böylece mobil ve 
            masaüstünde daha iyi hizalanabilirler. */}
        <span>&copy; 2025 Onur Eken</span>
      </div>
    </footer>
  );
};

export default Footer;

