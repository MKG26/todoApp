import { useState } from 'react';
import axios from 'axios';
import { hashPassword } from '../utils/hashPassword';
import { useNavigate } from 'react-router-dom';
import API_URL from '../config';
import './Auth.css';

export default function Login() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');


        try {

            const hashedPassword = hashPassword(password, username);

            console.log('Original Password:', password);
            console.log('Hashed Password:', hashedPassword);


            const response = await axios.post(`${API_URL}/api/token/`, {
                username,
                password: hashedPassword,
            });

            localStorage.setItem('access_token', response.data.access);
            localStorage.setItem('refresh_token', response.data.refresh);
            
            navigate('/todos');
        }catch (error){

            setError('Invalid username password');
            console.log('Login error', error)
        }
    };







return (
    <div className="auth-container">
      <h1>Login</h1>
      <form onSubmit = {handleSubmit}>

        {error && <p className="error">{error}</p>}

        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account? <a href="/register">Register here</a>
      </p>
    </div>
  );
}
