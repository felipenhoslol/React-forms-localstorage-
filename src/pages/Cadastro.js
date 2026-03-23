import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Cadastro = () => {
    const [formData, setFormData] = useState({
        nome: '', sobrenome: '', cpf: '', email: '', endereco: '', senha: '',
        confirmarSenha: '', dataNasc: '', cargo: ''
    });
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validação de Senha
        if (formData.senha !== formData.confirmarSenha) {
            alert("As senhas não coincidem!");
            return;
        }

        // Validação de Cargo
        if (!formData.cargo) {
            alert("Por favor, selecione um cargo antes de continuar.");
            return;
        }

        // Desafio: Validação de 18 anos
        const hoje = new Date();
        const dataNascimento = new Date(formData.dataNasc);
        let idade = hoje.getFullYear() - dataNascimento.getFullYear();
        const m = hoje.getMonth() - dataNascimento.getMonth();
        if (m < 0 || (m === 0 && hoje.getDate() < dataNascimento.getDate())) {
            idade--;
        }

        if (idade < 18) {
            alert("Usuários menores de 18 anos não podem realizar cadastro.");
            return;
        }

        const existingUsers = JSON.parse(localStorage.getItem('users')) || [];
        const userExists = existingUsers.find(u => u.email === formData.email || u.cpf === formData.cpf);
        
        if (userExists) {
            alert("Usuário com este e-mail ou CPF já cadastrado!");
            return;
        }

        const newUser = { ...formData };
        delete newUser.confirmarSenha;
        existingUsers.push(newUser);
        localStorage.setItem('users', JSON.stringify(existingUsers));

        console.log("Dados de Cadastro:", formData);
        alert("Cadastro realizado com sucesso!");
        navigate('/');
    };

    return (
        <div className="container">
            <h2>Cadastro de Funcionário</h2>
            <form onSubmit={handleSubmit}>
                <input name="nome" placeholder="Nome" onChange={handleInputChange} required />
                <input name="sobrenome" placeholder="Sobrenome" onChange={handleInputChange} required />
                <input name="cpf" placeholder="CPF" onChange={handleInputChange} required />
                <input name="email" type="email" placeholder="E-mail" onChange={handleInputChange} required />
                <input name="endereco" placeholder="Endereço" onChange={handleInputChange} required />
                <input name="senha" type="password" placeholder="Senha" onChange={handleInputChange} required />
                <input name="confirmarSenha" type="password" placeholder="Confirmar Senha" onChange={handleInputChange} required />
                <input name="dataNasc" type="date" onChange={handleInputChange} required />

                <select name="cargo" onChange={handleInputChange} required>
                    <option value="">Selecione o Cargo</option>
                    <option value="vendedor">Vendedor</option>
                    <option value="gerente">Gerente</option>
                </select>

                <button type="submit">Cadastrar</button>
            </form>
            <Link to="/">Já tenho uma conta</Link>
        </div>
    );
};

export default Cadastro;