import './Sidebar.css';
import avatar from './assets/avatar.png';

export default function Sidebar({ isOpen, onClose }) {
  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <button className="close-btn" onClick={onClose}>×</button>

      <div className="header">
        <img src={avatar} alt="avatar" className="avatar" />
        <span className="username">Natallia</span>
      </div>

      <nav className="menu">
        <a href="/">Главная</a>
        <a href="/orders">Заказы</a>
        <a href="/schemes">Схемы для вязания</a>
        <a href="/workshops">Мастер-классы</a>
        <a href="/gallery">Галерея</a>
      </nav>

      <div className="footer">
        <button>Выйти</button>
      </div>
    </div>
  );
}
