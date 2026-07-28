import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('Все')
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [notification, setNotification] = useState(null)

  const categories = ['Все', 'Диваны', 'Кресла', 'Столы', 'Шкафы', 'Кровати']
  
  const products = [
    { id: 1, name: 'Диван "Скандинавия"', price: 45000, category: 'Диваны', image: '🛋️', rating: 4.8, reviews: 127 },
    { id: 2, name: 'Кресло "Комфорт"', price: 18000, category: 'Кресла', image: '🪑', rating: 4.6, reviews: 89 },
    { id: 3, name: 'Обеденный стол "Классик"', price: 32000, category: 'Столы', image: '🪵', rating: 4.9, reviews: 156 },
    { id: 4, name: 'Шкаф "Модерн"', price: 55000, category: 'Шкафы', image: '🗄️', rating: 4.7, reviews: 94 },
    { id: 5, name: 'Кровать "Мечта"', price: 62000, category: 'Кровати', image: '🛏️', rating: 4.9, reviews: 203 },
    { id: 6, name: 'Диван "Лофт"', price: 52000, category: 'Диваны', image: '🛋️', rating: 4.5, reviews: 78 },
    { id: 7, name: 'Кресло "Релакс"', price: 22000, category: 'Кресла', image: '🪑', rating: 4.8, reviews: 112 },
    { id: 8, name: 'Журнальный столик', price: 15000, category: 'Столы', image: '🪵', rating: 4.6, reviews: 67 },
    { id: 9, name: 'Диван-кровать "Трансформер"', price: 48000, category: 'Диваны', image: '🛋️', rating: 4.7, reviews: 145 },
    { id: 10, name: 'Кресло-качалка', price: 25000, category: 'Кресла', image: '🪑', rating: 4.9, reviews: 98 },
    { id: 11, name: 'Письменный стол', price: 28000, category: 'Столы', image: '🪵', rating: 4.5, reviews: 82 },
    { id: 12, name: 'Шкаф-купе "Престиж"', price: 68000, category: 'Шкафы', image: '🗄️', rating: 4.8, reviews: 134 },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const showNotification = (message) => {
    setNotification(message)
    setTimeout(() => setNotification(null), 3000)
  }

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ))
      showNotification('Количество увеличено! 📦')
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
      showNotification('Товар добавлен в корзину! 🎉')
    }
  }

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId))
    showNotification('Товар удален из корзины')
  }

  const updateQuantity = (productId, delta) => {
    setCart(cart.map(item => {
      if (item.id === productId) {
        const newQuantity = item.quantity + delta
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item
      }
      return item
    }).filter(item => item.quantity > 0))
  }

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }

  const getTotalItems = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0)
  }

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'Все' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="app">
      {notification && (
        <div className="notification">{notification}</div>
      )}

      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <img src="/photo_2026-06-15_20-49-56.jpg" alt="Il Home" className="logo-image" />
              <span className="logo-text">IL HOME</span>
            </div>
            <nav className="nav">
              <a href="#home" className="nav-link">Главная</a>
              <a href="#catalog" className="nav-link">Каталог</a>
              <a href="#about" className="nav-link">О нас</a>
              <a href="#contact" className="nav-link">Контакты</a>
            </nav>
            <button 
              className="cart-btn" 
              onClick={() => setIsCartOpen(!isCartOpen)}
            >
              🛒 Корзина
              {getTotalItems() > 0 && (
                <span className="cart-badge">{getTotalItems()}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {isCartOpen && (
        <>
          <div className="cart-overlay" onClick={() => setIsCartOpen(false)} />
          <div className="cart-modal">
            <div className="cart-header">
              <h2>Корзина покупок</h2>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}>✕</button>
            </div>
            {cart.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-icon">🛒</div>
                <p>Корзина пуста</p>
                <p className="empty-subtitle">Добавьте товары из каталога</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item">
                      <div className="cart-item-image">{item.image}</div>
                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <p className="cart-item-price">{item.price.toLocaleString('ru-RU')} ₽</p>
                      </div>
                      <div className="cart-item-controls">
                        <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                      </div>
                      <button 
                        className="remove-btn" 
                        onClick={() => removeFromCart(item.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>
                <div className="cart-footer">
                  <div className="cart-total">
                    <span>Итого:</span>
                    <span className="total-price">{getTotalPrice().toLocaleString('ru-RU')} ₽</span>
                  </div>
                  <button className="checkout-btn">Оформить заказ 🚀</button>
                </div>
              </>
            )}
          </div>
        </>
      )}

      <section className="hero" id="home">
        <div className="hero-bg-logo">
          <img src="/photo_2026-06-15_20-49-56.jpg" alt="" />
        </div>
        <div className="hero-particles">
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">✨ Новая коллекция 2026</div>
            <h1 className="hero-title">
              Мебель вашей<br />
              <span className="gradient-text">мечты</span>
            </h1>
            <p className="hero-subtitle">Создайте уют и комфорт в каждой комнате вашего дома с нашей эксклюзивной мебелью премиум-класса</p>
            <div className="hero-buttons">
              <a href="#catalog" className="hero-btn primary">
                Смотреть каталог
                <span className="btn-arrow">→</span>
              </a>
              <a href="#about" className="hero-btn secondary">
                О компании
              </a>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="stat-value">15+</div>
                <div className="stat-label">лет опыта</div>
              </div>
              <div className="hero-stat">
                <div className="stat-value">5000+</div>
                <div className="stat-label">клиентов</div>
              </div>
              <div className="hero-stat">
                <div className="stat-value">100%</div>
                <div className="stat-label">качество</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Бесплатная доставка</h3>
              <p>При заказе от 30 000 ₽</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Гарантия качества</h3>
              <p>2 года на всю продукцию</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h3>Рассрочка 0%</h3>
              <p>До 12 месяцев без переплат</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Индивидуальный дизайн</h3>
              <p>Изготовление по вашим эскизам</p>
            </div>
          </div>
        </div>
      </section>

      <section className="catalog" id="catalog">
        <div className="container">
          <div className="catalog-header">
            <div>
              <h2 className="section-title">Наш каталог</h2>
              <p className="section-subtitle">Выберите идеальную мебель для вашего дома</p>
            </div>
            <div className="search-box">
              <input 
                type="text" 
                placeholder="🔍 Поиск товаров..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="categories">
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
                <span className="category-count">
                  {cat === 'Все' ? products.length : products.filter(p => p.category === cat).length}
                </span>
              </button>
            ))}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3>Ничего не найдено</h3>
              <p>Попробуйте изменить параметры поиска</p>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product, index) => (
                <div 
                  key={product.id} 
                  className="product-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="product-badge">ХИТ</div>
                  <div className="product-image">{product.image}</div>
                  <div className="product-rating">
                    <span className="stars">⭐ {product.rating}</span>
                    <span className="reviews">({product.reviews})</span>
                  </div>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">{product.price.toLocaleString('ru-RU')} ₽</p>
                  <button 
                    className="product-btn"
                    onClick={() => addToCart(product)}
                  >
                    <span>В корзину</span>
                    <span className="btn-icon">🛒</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="about" id="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>О компании</h2>
              <p>Мы работаем на рынке мебели более 15 лет и знаем все о создании уютного пространства. Наша миссия — сделать качественную мебель доступной для каждого.</p>
              <p>Собственное производство, лучшие материалы и опытные мастера — залог того, что вы получите мебель, которая прослужит долгие годы.</p>
            </div>
            <div className="about-stats">
              <div className="stat">
                <div className="stat-number">15+</div>
                <div className="stat-label">лет на рынке</div>
              </div>
              <div className="stat">
                <div className="stat-number">5000+</div>
                <div className="stat-label">довольных клиентов</div>
              </div>
              <div className="stat">
                <div className="stat-number">100%</div>
                <div className="stat-label">гарантия качества</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>🏠 МЕБЕЛЬ ЛЮКС</h3>
              <p>Мебель вашей мечты с 2010 года</p>
            </div>
            <div className="footer-section">
              <h4>Контакты</h4>
              <p>📞 +7 (495) 123-45-67</p>
              <p>📧 info@mebellux.ru</p>
              <p>📍 Москва, ул. Примерная, д. 123</p>
            </div>
            <div className="footer-section">
              <h4>Режим работы</h4>
              <p>Пн-Пт: 9:00 - 21:00</p>
              <p>Сб-Вс: 10:00 - 20:00</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Мебель Люкс. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
