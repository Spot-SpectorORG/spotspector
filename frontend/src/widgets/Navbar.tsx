import { useState } from 'react';
import { Link } from 'react-router-dom';
import logoIcon from '../../images/spotspector-icon.svg'
import { useAuthStore } from '../features/auth/authStore';
import LoginForm from '../features/auth/LoginUser';
import RegisterForm from '../features/auth/RegisterUser';
import { useUIStore } from '../shared/store/uiStore';

 export function Navbar() {
  const { isAuth, logout } = useAuthStore()
  // const [isOpen, setIsOpen] = useState(false);
  //   const [isRegisterOpen, setIsRegisterOpen] = useState(false);

      const {isLoginOpen, isRegisterOpen,loginOpen, loginClose,registerOpen,registerClose} = useUIStore()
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
                      <button className="login-btn" onClick={() => loginOpen()}>Log in</button>
                      <button className="register-btn" onClick={() => registerOpen()} >Sign up</button>
                    </div>
                  )}
       </div>
    </div>

    {isLoginOpen && !isAuth && <LoginForm onClose={() => loginOpen()} />}
          {isRegisterOpen && <RegisterForm onClose={() => registerClose()} />}
  </>
   )
}
