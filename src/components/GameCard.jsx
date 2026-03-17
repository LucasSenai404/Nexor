import "./GameCard.css";
import { Play, Heart } from "lucide-react";

export function GameCard({title, category, banner, id, favorito, toggleFavorito}) {

    return (
        <div className="nexor-card">

            <div className="img-container">

                <img src={banner} alt={title} className="card-img"/>

                <button
                className={`fav-btn ${favorito ? "ativo" : ""}`}
                onClick={() => toggleFavorito(id)}
                >
                    <Heart size={18} fill={favorito ? "red" : "none"} />
                </button>

            </div>

            <div className="card-info">
                <h4>{title}</h4>
                <p>{category}</p>
                <br />
                <button className="play-btn">
                    <Play size={14} fill="white"/>
                </button>
            </div>

        </div>
    );
}