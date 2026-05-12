import React, { useState } from 'react';

const Auth = ({ onLogin, onRegister }) => {
  // Стани для полів форми
  const [isLogin, setIsLogin] = useState(true); // Перемикач Вхід/Реєстрація
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); // Роль за замовчуванням
  const [adminKey, setAdminKey] = useState('');

  // Твій секретний код (можеш змінити на свій)
  const SECRET_ADMIN_CODE = "ADMIN123";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      // Логіка Входу
      onLogin({ username, password });
    } else {
      // Логіка Реєстрації з перевіркою Адміна
      if (role === 'admin' && adminKey !== SECRET_ADMIN_CODE) {
        alert("❌ Помилка: Невірний секретний код адміністратора!");
        return;
      }

      const newUser = {
        id: Date.now(),
        username,
        password,
        role,
        history: [] // Порожня бібліотека для нових юзерів
      };

      onRegister(newUser);
      alert(`✅ Вітаємо, ${username}! Ви зареєстровані як ${role}.`);
    }
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? 'З поверненням!' : 'Створити акаунт'}</h2>
      <span className="auth-subtitle">
        {isLogin 
          ? 'Введіть свої дані, щоб увійти в GameSphere' 
          : 'Приєднуйтесь до найбільшої ігрової спільноти'}
      </span>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Логін</label>
          <input 
            type="text" 
            placeholder="Введіть ваш нікнейм" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required 
          />
        </div>

        <div className="form-group">
          <label>Пароль</label>
          <input 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
        </div>

        {/* Додаткові поля з'являються тільки при Реєстрації */}
        {!isLogin && (
          <>
            <div className="form-group">
              <label>Хто ви?</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="user">Гравець (Купую ігри)</option>
                <option value="developer">Розробник (Продаю ігри)</option>
                <option value="admin">Адміністратор (Керую всім)</option>
              </select>
            </div>

            {/* Секретне поле тільки якщо обрано роль admin */}
            {role === 'admin' && (
              <div className="form-group">
                <label style={{color: 'var(--danger)'}}>Секретний код доступу</label>
                <input 
                  type="password" 
                  placeholder="Введіть код..." 
                  value={adminKey}
                  onChange={(e) => setAdminKey(e.target.value)}
                  required 
                  style={{borderColor: 'var(--danger)'}}
                />
              </div>
            )}
          </>
        )}

        <button type="submit" className="btn-primary">
          {isLogin ? 'Увійти в систему' : 'Зареєструватися'}
        </button>
      </form>

      <div className="auth-switch">
        {isLogin ? "Ще не маєте профілю?" : "Вже є акаунт?"}
        <span onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? ' Створити зараз' : ' Увійти'}
        </span>
      </div>
    </div>
  );
};

export default Auth;