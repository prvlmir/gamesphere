import React from 'react';
import { Link } from 'react-router-dom';

const GameCard = ({ game, addToCart }) => {
  return (
    <div className="game-card">
      <Link to={`/game/${game.id}`}>
        <img src={game.image} alt={game.title} className="game-image" />
      </Link>
      <div className="game-info">
        <Link to={`/game/${game.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3 className="game-title">{game.title}</h3>
        </Link>
        <div className="game-genre">{game.genre}</div>
        <div className="game-footer">
          <span className="price">${game.price}</span>
          <button className="add-btn" onClick={() => addToCart(game)}>
            + Кошик
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameCard;