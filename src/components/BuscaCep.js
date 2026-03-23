// Luiz Felipe Leite Soares
import React, { useState } from 'react';

const BuscaCep = () => {
  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState(null);

  const buscarEndereco = () => {
    if (cep.length !== 8) {
      alert("CEP deve ter 8 dígitos!");
      return;
    }

    // Trocando para BrasilAPI
    fetch(`https://brasilapi.com.br/api/cep/v1/${cep}`)
      .then(async (resposta) => {
        if (!resposta.ok) throw new Error('CEP não encontrado');
        return resposta.json();
      })
      .then(dados => {
        setEndereco(dados);
      })
      .catch(erro => {
        alert("Erro: CEP não encontrado ou inválido.");
        setEndereco(null);
      });
  };

  return (
    <div className="pixel-card">
      <h2 className="pixel-title"> Fala o CEP</h2>
      
      <div className="input-group">
        <input
          className="pixel-input"
          type="number"
          placeholder="00000000"
          value={cep}
          onChange={(e) => setCep(e.target.value)}
        />
        <button className="pixel-btn" onClick={buscarEndereco}>
          BUSCAR
        </button>
      </div>

      {endereco && (
        <div className="pixel-result">
          {/* BrasilAPI usa: street, neighborhood, city, state */}
          <p><strong>Rua:</strong> {endereco.street}</p>
          <p><strong>Bairro:</strong> {endereco.neighborhood}</p>
          <p><strong>Cidade:</strong> {endereco.city} - {endereco.state}</p>
        </div>
      )}
    </div>
  );
};

export default BuscaCep;