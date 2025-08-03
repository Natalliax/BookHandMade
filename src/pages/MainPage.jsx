import './MainPage.css';
import Sidebar from './Sidebar';
import { useState } from 'react';
import background from './assets/background.png';
import logo from './assets/logo.png';



export default function MainPage() {

  const [isSidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="page-root">
      <img src={background} alt="background" className="background" />
<button className="burger-btn" onClick={() => setSidebarOpen(true)}>
  ☰
</button>
      <div className="layout">
       <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />


      
      <div className="scroll-area">
        <div className="content-wrapper">
        
          <div class="top-section">
  <img src={logo} alt="logo" className="logo" />

  <div class="quote">
              <p>
                Вещи ручной работы — роскошь. <br />
                Кто хочет их получить, либо платит мастеру за труд, либо делает их сам. <br />
                <strong>(Коко Шанель)</strong>
              </p>
            </div>
          </div>

          <div className="button-group">
            <button className="styled-btn">Мои проекты</button>
            <button className="styled-btn">Справочник узоров</button>
            <button className="styled-btn">Материалы</button>
            <button className="styled-btn">Полезные советы</button>
            <button className="styled-btn">О приложении</button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
