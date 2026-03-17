import './Header.css'
import { Bell, Zap } from 'lucide-react'
import { useState } from 'react'

export function Header({setProMode}){

    const [active, setActive] = useState(false)

    function togglePro(){
        const newState = !active
        setActive(newState)
        setProMode(newState)
    }

    return(
        <header className="nexor-header">
            <div className="user-info">
                <h3>Bem-Vindo, <span className="destaque">Lucas</span></h3>
                <p>Status: Online no Level 01</p>
            </div>

            <div className="header-actions">

                <div 
                className={`badge ${active ? "pro-active" : ""}`}
                onClick={togglePro}
                >
                    <Zap size={14}/>
                    <span>PRO PLAYER</span>
                </div>

                <button className="notificacoes">
                    <Bell size={20}/>
                </button>

            </div>
        </header>
    )
}