import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const GameDetails = ({ games, addToCart, user, handleAddReview }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Стейт для форми відгуку
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(5);
  
  const game = games.find(g => g.id === parseInt(id));

  if (!game) return <div className="container"><h2>Гра не знайдена</h2></div>;

  const submitReview = (e) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    
    // Формуємо об'єкт відгуку і викликаємо функцію з App.js
    handleAddReview(game.id, {
      user: user.username,
      rating: parseInt(rating),
      comment: reviewText
    });
    
    // Очищаємо форму після відправки
    setReviewText('');
    setRating(5);
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <button onClick={() => navigate(-1)} className="filter-btn" style={{ marginBottom: '20px' }}>
        &larr; Назад до каталогу
      </button>

      <div className="game-details-layout">
        <div className="details-image-side">
          <img src={game.image} alt={game.title} style={{ width: '100%', borderRadius: '12px' }} />
        </div>

        <div className="details-info-side">
          <h1>{game.title}</h1>
          <p className="game-genre">{game.genre} | Розробник: {game.developer || 'Невідомо'}</p>
          <p style={{ fontSize: '18px', lineHeight: '1.6', margin: '20px 0' }}>
            {game.description || "Опис скоро з'явиться..."}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <span className="price" style={{ fontSize: '32px' }}>${game.price}</span>
            <button className="add-btn" style={{ padding: '15px 30px' }} onClick={() => addToCart(game)}>
              Придбати зараз
            </button>
          </div>
          <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>Дата релізу: {game.releaseDate || "Не вказано"}</p>
        </div>
      </div>

      <div className="reviews-section" style={{ marginTop: '50px' }}>
        <h2>Відгуки гравців</h2>
        
        {/* Список існуючих відгуків */}
        <div style={{ marginBottom: '30px' }}>
          {game.reviews && game.reviews.length > 0 ? (
            game.reviews.map((rev, i) => (
              <div key={i} className="cart-item" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <strong style={{ color: 'var(--accent)' }}>{rev.user}</strong>
                  <span>{'⭐'.repeat(rev.rating)}</span>
                </div>
                <p style={{ marginTop: '10px' }}>{rev.comment}</p>
              </div>
            ))
          ) : (
            <p style={{ color: 'var(--text-muted)' }}>Будьте першим, хто залишить відгук!</p>
          )}
        </div>

        {/* Форма для залишення відгуку (ТІЛЬКИ ДЛЯ ЮЗЕРІВ) */}
        {user ? (
          user.role === 'user' ? (
            <div className="review-form">
              <h3>Залишити відгук</h3>
              <form onSubmit={submitReview}>
                <div className="form-group">
                  <label>Ваша оцінка</label>
                  <select value={rating} onChange={(e) => setRating(e.target.value)}>
                    <option value="5">5 - Шедевр</option>
                    <option value="4">4 - Дуже добре</option>
                    <option value="3">3 - Нормально</option>
                    <option value="2">2 - Погано</option>
                    <option value="1">1 - Жахливо</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Ваш коментар</label>
                  <textarea 
                    value={reviewText} 
                    onChange={(e) => setReviewText(e.target.value)} 
                    placeholder="Напишіть, що ви думаєте про цю гру..."
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary">Відправити відгук</button>
              </form>
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>*Розробники не можуть залишати відгуки на ігри.</p>
          )
        ) : (
          <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>*Щоб залишити відгук, необхідно увійти в акаунт гравця.</p>
        )}
      </div>
    </div>
  );
};

export default GameDetails;