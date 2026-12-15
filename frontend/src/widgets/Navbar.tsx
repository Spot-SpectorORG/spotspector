import { useState } from 'react';
import { Link } from 'react-router-dom';
import logoIcon from '../../images/spotspector-icon.svg'
import { useAuthStore } from '../features/auth/authStore';
import LoginForm from '../features/auth/LoginUser';
import RegisterForm from '../features/auth/RegisterUser';


 export function Navbar() {
  const { isAuth, logout } = useAuthStore()
  const [isOpen, setIsOpen] = useState(false);
    const [isRegisterOpen, setIsRegisterOpen] = useState(false);

   return (
    <>
    <div className="navbar">
      <div className="nav">
        <div className="nav-logo">
          <img  className="logo" src={logoIcon} alt="Logo" />
          <p>SpotSpector</p>
        </div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/tracks">Tracks</Link>
          <Link to="/albums">Albums</Link>
          <Link to="/genres">Genres</Link>
        </div>

        {isAuth ? (
                    <button className="login-btn" onClick={logout}>Log out</button>
                  ) : (
                    <div>
                      <button className="login-btn" onClick={() => setIsOpen(true)}>Log in</button>
                      <button className="register-btn" onClick={() => setIsRegisterOpen(true)} >Sign up</button>
                    </div>
                  )}
       </div>
    </div>

    {isOpen && !isAuth && <LoginForm onClose={() => setIsOpen(false)} />}
          {isRegisterOpen && !isAuth && <RegisterForm onClose={() => setIsRegisterOpen(false)} />}
  </>
   )
}
