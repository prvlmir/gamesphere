import React, { useState } from 'react';
import GameCard from './GameCard';

const Home = ({ games = [], addToCart }) => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const gamesPerPage = 9; 

  // --- АЛГОРИТМ ФІЛЬТРАЦІЇ ТА ПОШУКУ ---
  const filtered = games
    .filter(g => (filter === 'All' ? true : g.genre === filter))
    .filter(g => g.title.toLowerCase().includes(search.toLowerCase()));

  // --- ЛОГІКА ПАГІНАЦІЇ ---
  const lastIndex = currentPage * gamesPerPage;
  const firstIndex = lastIndex - gamesPerPage;
  const currentGames = filtered.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(filtered.length / gamesPerPage);

  return (
    <div className="home-page">
      {/* Панель керування: Пошук та Жанри */}
      <div className="controls-bar">
        <input 
          type="text" 
          className="search-input" 
          placeholder="🔍 Пошук ігор за назвою..." 
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1); // Скидаємо на 1 сторінку при пошуку
          }}
        />
        
        <div className="filters">
          {['All', 'RPG', 'Action', 'Strategy', 'Adventure'].map(genre => (
            <button 
              key={genre}
              className={`filter-btn ${filter === genre ? 'active' : ''}`}
              onClick={() => {
                setFilter(genre);
                setCurrentPage(1); // Скидаємо на 1 сторінку при зміні жанру
              }}
            >
              {genre === 'All' ? 'Всі жанри' : genre}
            </button>
          ))}
        </div>
      </div>

      {/* Сітка з картками ігор */}
      <div className="games-grid">
        {currentGames.length > 0 ? (
          currentGames.map(game => (
            <GameCard key={game.id} game={game} addToCart={addToCart} />
          ))
        ) : (
          <div className="empty-results">
            <p>На жаль, за вашим запитом нічого не знайдено 😕</p>
          </div>
        )}
      </div>

      {/* Блок пагінації */}
      {totalPages > 1 && (
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => (
            <button 
              key={i + 1} 
              onClick={() => setCurrentPage(i + 1)} 
              className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;