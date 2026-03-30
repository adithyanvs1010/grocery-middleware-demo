import express from 'express';
import cors from 'cors';

const app = express();

// Enable CORS so your React app can talk to the backend
app.use(cors());
app.use(express.json());

// ==========================================
// 🛡️ SECURITY TOGGLE
// ==========================================
// Set to 'false' to DISABLE the middleware (the attack popup WILL appear).
// Set to 'true' to ENABLE the middleware (the attack popup WILL NOT appear).
const ENABLE_SECURITY_MIDDLEWARE = true;

// Educational WAF (Web Application Firewall) Middleware
const xssProtectionMiddleware = (req, res, next) => {
    if (req.query.q) {
        // A simple rule to detect common XSS payloads
        const dangerousPatterns = /<script>|<img.*onerror/i;

        if (dangerousPatterns.test(req.query.q)) {
            // Neutralize the threat by overwriting the malicious string
            req.query.q = "<strong style='color:red'>[ATTACK BLOCKED BY MIDDLEWARE]</strong>";
            console.log("⚠️ Blocked a potential XSS attack!");
        }
    }
    next();
};

// Apply the middleware only if the toggle is true
if (ENABLE_SECURITY_MIDDLEWARE) {
    app.use(xssProtectionMiddleware);
}

// ==========================================
// 📦 API ROUTES
// ==========================================

const dummyProducts = [
    { id: 1, name: 'Apple', price: 1.00 },
    { id: 2, name: 'Banana', price: 0.50 },
    { id: 3, name: 'Orange', price: 0.75 }
];

app.get('/api/products', (req, res) => {
    const searchQuery = req.query.q || '';

    // Filter products based on search
    let filteredProducts = dummyProducts;
    if (searchQuery && !searchQuery.includes("[ATTACK BLOCKED")) {
        filteredProducts = dummyProducts.filter(p =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    // We send back the products AND the exact query string to reflect it on the screen
    res.json({
        products: filteredProducts,
        searchFeedback: searchQuery
    });
});

app.post('/api/checkout', (req, res) => {
    res.json({ message: "Checkout successful!" });
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Security Middleware is currently: ${ENABLE_SECURITY_MIDDLEWARE ? 'ON 🟢' : 'OFF 🔴'}`);
});