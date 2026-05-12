import React from 'react';

const Cart = ({ cart, onRemove, checkout }) => {
  // Обчислення загальної вартості кошика
  const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);

  return (
    <div className="profile-wrapper">
      <div className="profile-header">
        <h1>🛒 Ваш кошик</h1>
        <span className="badge-role">{cart.length} ігор</span>
      </div>

      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px 0' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '18px' }}>
            Ваш кошик порожній. Час додати туди кілька шедеврів!
          </p>
        </div>
      ) : (
        <>
          <div className="cart-list" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {cart.map(item => (
              <div key={item.id} className="admin-item" style={{ background: 'white' }}>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  style={{ width: '100px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} 
                />
                <div style={{ flexGrow: 1, marginLeft: '20px' }}>
                  <h3 style={{ margin: 0, fontSize: '18px' }}>{item.title}</h3>
                  <p style={{ margin: 0, color: 'var(--accent)', fontWeight: '700' }}>${item.price}</p>
                </div>
                <button 
                  className="btn-del" 
                  onClick={() => onRemove(item.id)}
                  style={{ padding: '10px 20px' }}
                >
                  Видалити
                </button>
              </div>
            ))}
          </div>

          <div className="total-price" style={{ 
            marginTop: '40px', 
            paddingTop: '30px', 
            borderTop: '2px solid var(--border)', 
            textAlign: 'right' 
          }}>
            <h2 style={{ marginBottom: '20px' }}>
              Загальна сума: <span style={{ color: 'var(--accent)' }}>${total.toFixed(2)}</span>
            </h2>
            <button 
              className="btn-primary" 
              onClick={checkout}
              style={{ padding: '15px 40px', fontSize: '18px', borderRadius: '50px' }}
            >
              Оформити замовлення
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;