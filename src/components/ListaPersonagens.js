// Luiz Felipe Leite Soares
import React, { useState, useEffect } from 'react';

const ListaPersonagens = () => {
  const [personagens, setPersonagens] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
      .then(resposta => resposta.json())
      .then(dados => {
        setPersonagens(dados.results);
        setCarregando(false);
      })
      .catch(erro => console.error(erro));
  }, []);

  return (
    <div className="pixel-card">
      <h2 className="pixel-title">Personagens Maneiros</h2>

      {carregando ? (
        <p className="loading-text">CARREGANDO DADOS DO SERVIDOR...</p>
      ) : (
        <div className="grid-container">
          {personagens.map((personagem) => (
            <div key={personagem.id} className="char-card">
              <div className="img-frame">
                <img src={personagem.image} alt={personagem.name} />
              </div>
              <h4>{personagem.name}</h4>
              <span className={`status ${personagem.status === 'Alive' ? 'alive' : 'dead'}`}>
                {personagem.status} - {personagem.species}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ListaPersonagens;