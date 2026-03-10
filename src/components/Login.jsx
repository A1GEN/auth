import React from 'react';
import './Login.css';

const LoginForm = ({ onLogin, getProfile }) => {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [user, setUser] = React.useState(null);
    const onChangeEmail = (e) => setEmail(e.target.value);
    const onChangePassword = (e) => setPassword(e.target.value);

    const onSubmit = async (e) => {
        e.preventDefault();
       const token = await onLogin(email, password);
        const profile = await getProfile(token);
        console.log(profile);
        setUser(profile);
    };
  return (
    <div className="login-container">
      <div className="login-box">
        {/* Логотип */}
        <div className="logo-circle">
          <span>{user ? user.name[0] : ''}</span>
        </div>

        <form className="login-form" onSubmit={onSubmit}>
          {/* Колдонуучу аты */}
          <div className="input-group">
            <i className="icon-user">✉️</i>
            <input 
              type="email" 
              placeholder="email" 
              value={email} 
              onChange={onChangeEmail} 
            />
          </div>

          {/* Сырсөз */}
          <div className="input-group">
            <i className="icon-lock">🔒</i>
            <input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={onChangePassword} 
            />
          </div>

          {/* Кирүү баскычы */}
          <button type="submit" className="login-button">
            Log In
          </button>
        </form>

        {/* Шилтеме */}
        <a href="#" className="forgot-password">
          Lost your password?
        </a>
      </div>
    </div>
  );
};

export default LoginForm;