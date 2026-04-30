require('dotenv').config();
const express = require('express');
const cors = require('cors');
const movieRoutes = require('./routes/movies');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/movies', movieRoutes);

// Home route
app.get('/', (req, res) => {
    res.json({ 
        message: 'Movie Explorer API is running!',
        endpoints: {
            auth: {
                register: 'POST /api/auth/register',
                login: 'POST /api/auth/login'
            },
            movies: {
                getAll: 'GET /api/movies',
                getOne: 'GET /api/movies/:id',
                create: 'POST /api/movies (requires token)',
                update: 'PUT /api/movies/:id (requires token)',
                delete: 'DELETE /api/movies/:id (requires token)'
            }
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});