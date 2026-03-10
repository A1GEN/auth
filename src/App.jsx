import {use, useEffect, useState} from 'react'
import {login, getProfile} from "./authService"
import LoginForm from './components/Login';

const App = () => {
  useEffect(() => {
  }, []);
  
  const fetchLogin = async (email, password) => {
    const result = await login(email, password);
    console.log(result);
    return result.access_token;
  };
  return (
    <div>
      <LoginForm onLogin={fetchLogin} getProfile={getProfile} />
    </div>
  )
}

export default App