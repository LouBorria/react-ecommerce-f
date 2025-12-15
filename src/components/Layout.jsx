import React, { useEffect } from 'react';
import styled from 'styled-components';
import Navbar from '../pages/Navbar';
import Footer from '../pages/Footer';

function Layout({ children }) {
  // SEO NATIVO con useEffect
  useEffect(() => {
    document.title = "Tienda de Mates | Mates Equipos Materos y más...";
   
    // Función que actualiza meta tags
    const updateMetaTag = (name, content, attribute = 'name') => {
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    // Meta tags básicos
    updateMetaTag('description', 'Explora nuestro catálogo completo de mates. Encuentra equipos y set materos, bombillas, termos y amplia variedad de mates. Compra en línea con los mejores precios.');
    updateMetaTag('keywords', 'mates de calabaza y cuero, mates de algarrobo, set materos completos, bolsos materos, bombillas, comprar mates');
    updateMetaTag('author', 'Tienda de mates');
    updateMetaTag('robots', 'index, follow');

    // Open Graph para redes sociales
    updateMetaTag('og:title', 'Tienda online Dtodo Mates | Variedad de mates', 'property');
    updateMetaTag('og:description', 'Descubre una amplia variedad de mates. Desde mates con bombilla hasta equipos comletos con termo y mates, tambien yerba.', 'property');
    updateMetaTag('og:type', 'website', 'property');
    updateMetaTag('og:image', window.location.origin + '/logo.jpg', 'property');
    updateMetaTag('og:url', window.location.origin, 'property');
    updateMetaTag('og:site_name', 'Tienda Dtodo Mates', 'property');

    // Twitter Card
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', 'Tienda online Dtodo Mates');
    updateMetaTag('twitter:description', 'Compra mates y personalizados');
    updateMetaTag('twitter:image', window.location.origin + '/logo.jpg');

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.origin;

  }, []);

  return (
    <LayoutContainer>
      <Header role="banner">
        <Navbar />
      </Header>
      
      <Main role="main">
        {children}
      </Main>
      
      <FooterWrapper role="contentinfo">
        <Footer />
      </FooterWrapper>
    </LayoutContainer>
  );
}

export default Layout;

// Styled Components
const LayoutContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const Header = styled.header`
  width: 100%;
  background-color: transparent;
  z-index: 100;
`;

const Main = styled.main`
  flex: 1;
  width: 100%;
  padding: 0;
`;

const FooterWrapper = styled.div`
  width: 100%;
  margin-top: auto;
`;
