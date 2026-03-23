// Luiz Felipe Leite Soares
import React from 'react';

const CardAluno = ({ nome, curso, nota }) => {
  const aprovado = nota >= 6;
  const corStatus = aprovado ? '#2ecc71' : '#e74c3c';

  const cardStyle = {
    border: `2px solid ${corStatus}`,
    borderRadius: '8px',
    padding: '16px',
    margin: '10px',
    width: '200px',
    textAlign: 'center',
    backgroundColor: '#f9f9f9'
  };

  return (
    <div style={cardStyle}>
      <h3>{nome}</h3>
      <p><strong>Curso:</strong> {curso}</p>
      <p><strong>Nota:</strong> {nota}</p>
      <h4 style={{ color: corStatus }}>
        {aprovado ? 'APROVADO' : 'REPROVADO'}
      </h4>
    </div>
  );
};

export default CardAluno;