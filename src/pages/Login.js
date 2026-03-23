import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../logo.svg'; 

const Login = () => {
    const [formData, setFormData] = useState({ email: '', senha: '' });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const existingUsers = JSON.parse(localStorage.getItem('users')) || [];
        const user = existingUsers.find(u => u.email === formData.email && u.senha === formData.senha);

        if (user) {
            localStorage.setItem('loggedUser', JSON.stringify(user));
            console.log("Dados de Login:", formData);
            alert("Login efetuado com sucesso!");
        } else {
            alert("E-mail ou senha incorretos!");
        }
    };

    return (
        <div className="container">
            <img src={logo} alt="Logo Fictício" style={{ width: '100px', margin: '0 auto', display: 'block' }} />
            <h2 style={{ textAlign: 'center' }}>Login</h2>
            <form onSubmit={handleSubmit}>
                <input name="email" type="email" placeholder="E-mail" onChange={handleInputChange} required />
                <input name="senha" type="password" placeholder="Senha" onChange={handleInputChange} required />
                <button type="submit">Entrar</button>
            </form>
            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                <Link to="/reset-senha">Redefinir senha</Link>
                <Link to="/cadastro">Não possuo cadastro</Link>
            </div>
        </div>
    );
};

export default Login;
