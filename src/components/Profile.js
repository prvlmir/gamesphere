import React, { useState } from 'react';

// Додаємо значення за замовчуванням (= []), щоб уникнути помилок "undefined"
const Profile = ({ 
  user, 
  setUser, 
  games = [], 
  onDelete, 
  users = [], 
  onDeleteUser, 
  onAdd 
}) => {
  
  // Стан для форми додавання гри (для Розробника)
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    price: '',
    image: '',
    description: ''
  });

  // --- БЛОК АНАЛІТИКИ (БЕЗПЕЧНИЙ) ---
  // Розрахунок прибутку: проходимо по всіх юзерах та їхніх куплених іграх
  const totalRevenue = users?.reduce((acc, currUser) => {
    const userSpend = currUser.history?.reduce((sum, item) => sum + parseFloat(item.price || 0), 0) || 0;
    return acc + userSpend;
  }, 0) || 0;

  const totalReviewsCount = games?.reduce((acc, game) => acc + (game.reviews?.length || 0), 0) || 0;

  // Якщо юзер не залогінений
  if (!user) {
    return (
      <div className="profile-wrapper" style={{textAlign: 'center', padding: '50px'}}>
        <h2>Упс! Доступ закритий</h2>
        <p>Спочатку треба залогінитись, щоб побачити свій кабінет.</p>
      </div>
    );
  }

  // Обробка відправки форми (для Розробника)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onAdd) {
      onAdd(formData);
      setFormData({ title: '', genre: '', price: '', image: '', description: '' });
      alert('Гру успішно додано до каталогу GameSphere!');
    }
  };

  return (
    <div className="profile-wrapper">
      <header className="profile-header">
        <div>
          <h1 style={{margin: 0}}>Особистий кабінет</h1>
          <p style={{color: '#888'}}>Ласкаво просимо назад, <strong>{user.username}</strong></p>
        </div>
        <div className="user-badge">
          <span className="role-tag">{user.role}</span>
        </div>
      </header>

      {/* ================= ІНТЕРФЕЙС АДМІНІСТРАТОРА ================= */}
      {user.role === 'admin' && (
        <div className="admin-dashboard">
          <section className="stats-section">
            <div className="stat-card">
              <h3>${totalRevenue.toFixed(2)}</h3>
              <p>Загальний дохід</p>
            </div>
            <div className="stat-card">
              <h3>{games.length}</h3>
              <p>Ігор у базі</p>
            </div>
            <div className="stat-card">
              <h3>{users.length}</h3>
              <p>Юзерів</p>
            </div>
            <div className="stat-card">
              <h3>{totalReviewsCount}</h3>
              <p>Відгуків</p>
            </div>
          </section>

          <div className="management-grid">
            <section className="manage-box">
              <h2>Модерація ігор</h2>
              <div className="admin-scroll-list">
                {games.length > 0 ? games.map(game => (
                  <div key={game.id} className="admin-item">
                    <p>{game.title} <small>(${game.price})</small></p>
                    <button onClick={() => onDelete(game.id)} className="btn-del">Видалити</button>
                  </div>
                )) : <p>Ігор немає</p>}
              </div>
            </section>

            <section className="manage-box">
              <h2>Керування юзерами</h2>
              <div className="admin-scroll-list">
                {users.length > 0 ? users.map(u => (
                  <div key={u.id} className="admin-item">
                    <p>{u.username} <small>({u.role})</small></p>
                    {u.role !== 'admin' && (
                      <button onClick={() => onDeleteUser(u.id)} className="btn-ban">Бан</button>
                    )}
                  </div>
                )) : <p>Юзерів немає</p>}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* ================= ІНТЕРФЕЙС РОЗРОБНИКА ================= */}
      {user.role === 'developer' && (
        <div className="developer-section">
          <h2>Опублікувати нову гру</h2>
          <form className="add-game-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input 
                type="text" 
                placeholder="Назва гри" 
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                required 
              />
              <input 
                type="text" 
                placeholder="Жанр" 
                value={formData.genre}
                onChange={e => setFormData({...formData, genre: e.target.value})}
                required 
              />
            </div>
            <input 
              type="number" 
              placeholder="Ціна ($)" 
              value={formData.price}
              onChange={e => setFormData({...formData, price: e.target.value})}
              required 
            />
            <input 
              type="text" 
              placeholder="URL обкладинки (зображення)" 
              value={formData.image}
              onChange={e => setFormData({...formData, image: e.target.value})}
              required 
            />
            <textarea 
              placeholder="Детальний опис гри..." 
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              required
            />
            <button type="submit" className="btn-publish">Виставити на продаж</button>
          </form>
        </div>
      )}

      {/* ================= ІНТЕРФЕЙС ГРАВЦЯ ================= */}
      {user.role === 'user' && (
        <div className="player-section">
          <h2>Ваша бібліотека</h2>
          {user.history && user.history.length > 0 ? (
            <div className="library-grid">
              {user.history.map((game, index) => (
                <div key={index} className="library-card">
                  <img src={game.image} alt={game.title} style={{width: '100%', borderRadius: '8px'}} />
                  <h4>{game.title}</h4>
                  <button className="btn-download">Грати</button>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>У вас поки порожньо. Час щось купити!</p>
            </div>
          )}
        </div>
      )}

      <footer className="profile-footer" style={{marginTop: '40px'}}>
        <button onClick={() => setUser(null)} className="btn-logout">Вийти з акаунта</button>
      </footer>
    </div>
  );
};

export default Profile;