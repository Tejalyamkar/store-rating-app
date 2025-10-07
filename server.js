const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // Enable CORS
app.use(express.json());

// Sample users
const users = [
    { name: "Admin", role: "admin" },
    { name: "John", role: "user" },
    { name: "StoreOwner", role: "owner" }
];

// Sample store ratings
const storeRatings = {
    1: [4, 5, 3],
    2: [5, 4, 4]
};

// Route to get all users
app.get('/admin/users', (req, res) => {
    res.json(users);
});

// Route to get average rating for a store
app.get('/store/:id/ratings', (req, res) => {
    const id = req.params.id;
    const ratings = storeRatings[id];
    if (!ratings) return res.json({ avg_rating: null });
    const avg = ratings.reduce((a,b)=>a+b,0)/ratings.length;
    res.json({ avg_rating: avg });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
