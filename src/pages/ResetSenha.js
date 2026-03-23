import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const ResetSenha = () => {
    const [cpf, setCpf] = useState('');
    const [email, setEmail] = useState('');
    const navigate = useNavigate();

    const handleReset = (e) => {
        e.preventDefault();
        if (!cpf || !email) {
            alert("Preencha todos os campos antes de continuar.");
            return;
        }
        
        const existingUsers = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = existingUsers.findIndex(u => u.cpf === cpf && u.email === email);

        if (userIndex !== -1) {
            const novaSenha = prompt("Usuário encontrado! Digite a nova senha:");
            if (novaSenha) {
                existingUsers[userIndex].senha = novaSenha;
                localStorage.setItem('users', JSON.stringify(existingUsers));
                alert("Senha redefinida com sucesso!");
                navigate('/');
            }
        } else {
            alert("Usuário não encontrado com os dados fornecidos.");
        }
    };

    return (
        <div className="container">
            <h2>Redefinir Senha</h2>
            <form onSubmit={handleReset}>
                <input placeholder="CPF" onChange={(e) => setCpf(e.target.value)} />
                <input placeholder="Email" type="email" onChange={(e) => setEmail(e.target.value)} />
                <button type="submit">Redefinir</button>
            </form>
            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                <Link to="/">Fazer Login</Link>
                <Link to="/cadastro">Não possuo cadastro</Link>
            </div>
        </div>
    );
};

export default ResetSenha;