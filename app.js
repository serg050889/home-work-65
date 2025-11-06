const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const User = require('./models/User');

const app = express();

// 🔹 Підключення до MongoDB Atlas
mongoose.connect('mongodb+srv://vaschenko999_db_user:R6IcbHJxDqZgccLk@cluster0.kolaqbo.mongodb.net/?appName=Cluster0')
    .then(() => console.log('✅ Connected to MongoDB Atlas'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// 🔹 Використовуємо статичну папку views для HTML
app.use(express.static(path.join(__dirname, 'views')));

// 🔹 Маршрут для отримання даних
app.get('/users', async (req, res) => {
    try {
        const users = await User.find();
        let html = '<h2>Users List</h2><ul>';
        users.forEach(u => {
            html += `<li>${u.name} — ${u.email}</li>`;
        });
        html += '</ul><a href="/">⬅ Back</a>';
        res.send(html);
    } catch (error) {
        res.status(500).send('Error fetching users');
    }
});

// 🔹 Головна сторінка
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// 🔹 Запуск сервера
app.listen(3000, () => console.log('🚀 Server running on http://localhost:3000'));