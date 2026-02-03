import {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { hashPassword } from '../utils/hashPassword';
import API_URL from '../config';
import './Auth.css';

export default function Register(){




    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {

        e.preventDefault();
        setError('');


        if(password !== confirmPassword){
            setError('Passwords do not match');
            return;
        }

        try{
            const hashedPassword = hashPassword(password, username);

            console.log('Original Password:', password);
            console.log('Hashed Password:', hashedPassword);
            console.log('Sending to backend:', { username, password: hashedPassword });

            await axios.post(`${API_URL}/api/register/`, {
                username, 
                password: hashedPassword,
            });

            const loginResponse = await axios.post(`${API_URL}/api/token/`, {
                username,
                password: hashedPassword,
            });

            localStorage.setItem('access_token', loginResponse.data.access);
            localStorage.setItem('refresh_token', loginResponse.data.refresh);

            navigate('/todos');
        }catch(error){
            if(error.response?.data?.error){
                setError(error.response.data.error);
            }else{
                setError('An error occurred during registration');
            }

            console.log('Registration error:', error);
        }
    }


    return (
    <div className="auth-container">
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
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

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Register</button>
      </form>

      <p>
        Already have an account? <a href="/login">Login here</a>
      </p>
    </div>
  );
}