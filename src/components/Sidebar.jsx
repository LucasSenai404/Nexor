import './Sidebar.css'
import { LayoutDashboard, Gamepad2, User } from 'lucide-react'

export function Sidebar({favoritos, setPagina}){

    return(
        <aside className='nexor-sidebar'>

            <h2 className="logo">Nexor</h2>
            
            <nav>

                <div className="nav-item" onClick={() => setPagina("home")}>
                    <LayoutDashboard size={20}/>
                    Dashboard
                </div>

                <div className="nav-item" onClick={() => setPagina("favoritos")}>
                    <Gamepad2 size={20}/>
                    Meus Jogos
                    <span className="fav-count">{favoritos.length}</span>
                </div>

                <div className="nav-item">
                    <User size={20}/>
                    Perfil
                </div>

            </nav>

        </aside>
    )
}