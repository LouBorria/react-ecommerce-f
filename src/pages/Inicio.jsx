import React from 'react';

function Inicio() {
  return (
    <div 
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '1rem',
      }}
    >
      <h1> Dtodo Mates </h1>
      <h3>Visita nuestra página</h3>
      <hr style={{ width: '80%', marginBottom: '1rem' }} />

      <main style={{ maxWidth: '800px', marginBottom: '1rem' }}>
        <p>
          <strong>Nuestros Mates</strong> Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
          Ipsum totam laboriosam ea nostrum ad fuga, nemo accusamus delectus provident? Voluptatem 
          officiis accusantium fuga excepturi tempore explicabo in laborum quo dolorem?.
        </p>
      </main>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '1rem',
        marginBottom: '1rem'
      }}>
        <img 
          src="https://m.media-amazon.com/images/I/61-QW9ZHTzS._UF894,1000_QL80_.jpg" 
          alt="Mate 1"
          style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px' }}
        />
        <img 
          src="https://mateelectrico.com/wp-content/uploads/2021/04/header_mates_argentinos_uruguayo_brasilero_chimarrao.jpg" 
          alt="Mate 2"
          style={{ maxWidth: '50%', height: 'auto', borderRadius: '8px' }}
        />
        <img 
          src="https://cdn.shopify.com/s/files/1/0769/8015/8805/files/mates-diferentes-materiales-yerba_600x600.webp?v=1728891386" 
          alt="Mate 3"
          style={{ maxWidth: '20%', height: 'auto', borderRadius: '8px' }}
        />
      </div>

      <a 
        href="https://es.wikipedia.org/wiki/Mate_(infusi%C3%B3n)"
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: '#556B2F', fontWeight: 'bold', textDecoration: 'none' }}
      >
        [+] info
      </a>
    </div>
  );
}

export default Inicio;
