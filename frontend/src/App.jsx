import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard'
import Cart from './components/Cart'

function App() {
  const [products, setProducts] = useState([])
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchFeedback, setSearchFeedback] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [searchQuery])

  const fetchProducts = async () => {
    try {
      // Assuming your backend is running on port 3001
      const res = await fetch(`http://localhost:3001/api/products${searchQuery ? `?q=${searchQuery}` : ''}`)
      const data = await res.json()

      // Update state with data from the backend
      if (data.products) setProducts(data.products)
      if (data.searchFeedback !== undefined) setSearchFeedback(data.searchFeedback)

    } catch (err) {
      console.error('Error fetching products:', err)
    }
  }

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
    setIsCartOpen(true)
  }

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      setCartItems(prev => prev.filter(item => item.id !== id))
      return
    }
    setCartItems(prev =>
      prev.map(item => item.id === id ? { ...item, quantity: newQuantity } : item)
    )
  }

  const handleCheckout = async (total) => {
    try {
      const res = await fetch('http://localhost:3001/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cart: cartItems, total })
      })
      const data = await res.json()
      if (res.ok) {
        alert(data.message)
        setCartItems([])
        setIsCartOpen(false)
      } else {
        alert(data.error)
      }
    } catch (err) {
      console.error('Checkout error:', err)
      alert("An error occurred during checkout.")
    }
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="container">
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <main>
        <h2 style={{ marginBottom: '2rem' }}>Fresh Products</h2>

        {/* EDUCATIONAL VULNERABILITY: This section forces React to render dangerous code */}
        {searchFeedback && (
          <div style={{ padding: '1rem', backgroundColor: '#fee', border: '1px solid red', marginBottom: '2rem' }}>
            <p style={{ margin: 0 }}>You searched for: </p>
            <span dangerouslySetInnerHTML={{ __html: searchFeedback }} />
          </div>
        )}

        <div className="product-grid">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </main>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
      />
    </div>
  )
}

export default App;