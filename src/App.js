import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Імпорт компонентів (переконайся, що шляхи правильні)
import GameDetails from './components/GameDetails';
import Header from './components/Header';
import Home from './components/Home';
import Cart from './components/Cart';
import Profile from './components/Profile';
import Auth from './components/Auth';
import initialGames from './data/games.json'; // Твій JSON з іграми

const App = () => {
  // --- СТАН (STATE) ДОДАТКА ---
  
  // База даних усіх ігор
  const [games, setGames] = useState(() => 
    JSON.parse(localStorage.getItem('gamesDB')) || initialGames
  );

  // База даних зареєстрованих користувачів
  const [users, setUsers] = useState(() => 
    JSON.parse(localStorage.getItem('usersDB')) || []
  );

  // Поточний залогінений користувач
  const [user, setUser] = useState(() => 
    JSON.parse(localStorage.getItem('currentUser')) || null
  );

  // Кошик товарів
  const [cart, setCart] = useState(() => 
    JSON.parse(localStorage.getItem('gameCart')) || []
  );

  // --- СИНХРОНІЗАЦІЯ З LOCALSTORAGE ---
  useEffect(() => {
    localStorage.setItem('gamesDB', JSON.stringify(games));
    localStorage.setItem('usersDB', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('gameCart', JSON.stringify(cart));
  }, [games, users, user, cart]);

  // --- ЛОГІКА АВТЕНТИФІКАЦІЇ ---

  const handleRegister = (newUser) => {
    // Перевірка, чи не зайнятий логін
    if (users.find(u => u.username === newUser.username)) {
      alert("Цей логін уже зайнятий!");
      return;
    }
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    setUser(newUser); // Автоматичний вхід після реєстрації
  };

  const handleLogin = ({ username, password }) => {
    const foundUser = users.find(u => u.username === username && u.password === password);
    if (foundUser) {
      setUser(foundUser);
    } else {
      alert("❌ Невірний логін або пароль!");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]); // Очищення кошика при виході (опціонально)
  };

  // --- ЛОГІКА КЕРУВАННЯ КОНТЕНТОМ (ADMIN / DEV) ---

  const addGame = (newGame) => {
    const gameWithId = { ...newGame, id: Date.now(), reviews: [] };
    setGames([...games, gameWithId]);
  };

  const deleteGame = (id) => {
    if (window.confirm("Ви впевнені, що хочете видалити цю гру?")) {
      setGames(games.filter(g => g.id !== id));
    }
  };

  const deleteUser = (id) => {
    if (window.confirm("Заблокувати цього користувача?")) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  // --- ЛОГІКА КОШИКА ---

  const addToCart = (game) => {
    if (!user) {
      alert("Будь ласка, увійдіть в акаунт, щоб купувати ігри.");
      return;
    }
    if (!cart.find(item => item.id === game.id)) {
      setCart([...cart, game]);
    } else {
      alert("Ця гра вже у вашому кошику.");
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const checkout = () => {
    if (cart.length === 0) return;
    
    // Оновлюємо історію покупок поточного юзера
    const updatedUser = { 
      ...user, 
      history: [...(user.history || []), ...cart] 
    };
    
    // Оновлюємо цього юзера в загальній базі users
    const updatedUsers = users.map(u => u.id === user.id ? updatedUser : u);
    
    setUsers(updatedUsers);
    setUser(updatedUser);
    setCart([]);
    alert("🎉 Дякуємо за покупку! Ігри додано до вашої бібліотеки.");
  };

  return (
    <Router>
      <Header cartCount={cart.length} user={user} onLogout={handleLogout} />
      
      <main className="container">
        <Routes>
          {/* Головна сторінка */}
          <Route path="/" element={
            <Home games={games} addToCart={addToCart} />
          } />

          {/* Авторизація (якщо юзер уже залогінений — редирект на профіль) */}
          <Route path="/auth" element={
            user ? <Navigate to="/profile" /> : <Auth onLogin={handleLogin} onRegister={handleRegister} />
          } />

          {/* Кошик */}
          <Route 
            path="/cart" 
            element={<Cart cart={cart} onRemove={removeFromCart} checkout={checkout} />} 
          />

          {/* Особистий кабінет */}
          <Route path="/profile" element={
            <Profile 
              user={user} 
              setUser={setUser} 
              games={games} 
              onDelete={deleteGame} 
              users={users} 
              onDeleteUser={deleteUser} 
              onAdd={addGame}
            />
          } />
          <Route path="/game/:id" element={<GameDetails games={games} />} />

          {/* Редирект для будь-яких невідомих шляхів */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </Router>
  );
};

export default App;