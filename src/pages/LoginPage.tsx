import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui podes colocar validação real ou API
    if (email && password) {
      // Guarda login no localStorage ou contexto se quiseres
      localStorage.setItem('loggedIn', 'true');
      navigate('/symptoms');
    } else {
      alert('Por favor, preencha todos os campos.');
    }
  };

  return (

    <div className='w-full bg-red-500 justify-center items-center h-screen'>

      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded shadow-md w-96 flex flex-col gap-4"
        >
          <h2 className="text-2xl font-bold text-center">Login</h2>
          <input
            type="email"
            placeholder="Email"
            className="p-2 border border-gray-400 rounded px-4"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="p-2 border border-gray-400 rounded px-4"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <button
            type="submit"
            className="bg-green-500 text-white p-2 rounded hover:bg-green-600 cursor-pointer"
          >
            Entrar
          </button>
        </form>
      </div>

    </div>

  );
};

export default LoginPage;
