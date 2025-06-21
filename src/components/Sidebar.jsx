import './Sidebar.css'
import { useState } from 'react'
import {
  FaHome,
  FaBoxOpen,
  FaList,
  FaShoppingCart,
  FaClipboardList,
  FaUserCircle,
  FaSignOutAlt,
  FaBars,
  FaPlus,
  FaSun,
  FaMoon
} from 'react-icons/fa'


function Sidebar() {
  const [isOpen, setIsOpen] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  const toggleSidebar = () => setIsOpen(!isOpen)
  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.body.classList.toggle('dark-mode')
  }

  return (
    <div className={`sidebar ${isOpen ? 'open' : 'collapsed'} ${darkMode ? 'dark' : ''}`}>
      <div className="top">
        <button className="toggle-btn" onClick={toggleSidebar}>
          <FaBars />
        </button>
        {isOpen && <h2 className="brand">☁️ Apex</h2>}
      </div>

<ul className="menu">
  <li><FaHome /> {isOpen && 'Inicio'}</li>
  <li><FaBoxOpen /> {isOpen && 'Productos'}</li>
  <li><FaList /> {isOpen && 'Categorías'}</li>
  <li><FaShoppingCart /> {isOpen && 'Carrito'}</li>
  <li><FaClipboardList /> {isOpen && 'Publicaciones'}</li>
  <li><FaUserCircle /> {isOpen && 'Perfil'}</li>
  <li><FaSignOutAlt /> {isOpen && 'Cerrar sesión'}</li>
</ul>



      <div className="bottom">
        <div className="toggle-mode" onClick={toggleDarkMode}>
          {darkMode ? <FaSun /> : <FaMoon />}
          {isOpen && <span>Dark Mode</span>}
        </div>
        {isOpen && (
          <div className="user-info">
            <img src="https://i.pravatar.cc/40" alt="User" />
            <p>jhampier@gmail.com</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Sidebar
