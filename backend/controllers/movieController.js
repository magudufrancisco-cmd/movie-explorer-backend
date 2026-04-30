const db = require('../config/db');

// Get all movies (with user info)
const getMovies = (req, res) => {
    const query = `
        SELECT m.*, u.username 
        FROM movies m 
        LEFT JOIN users u ON m.user_id = u.id 
        ORDER BY m.created_at DESC
    `;
    
    db.query(query, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
};

// Get single movie by ID
const getMovieById = (req, res) => {
    const { id } = req.params;
    const query = `
        SELECT m.*, u.username 
        FROM movies m 
        LEFT JOIN users u ON m.user_id = u.id 
        WHERE m.id = ?
    `;
    
    db.query(query, [id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Movie not found' });
        }
        res.json(results[0]);
    });
};

// Add a new movie (requires user_id from logged-in user)
const addMovie = (req, res) => {
    const { title, description, genre, year, rating, image_url } = req.body;
    const user_id = req.user?.id; // Will come from auth middleware
    
    if (!user_id) {
        return res.status(401).json({ message: 'User not authenticated' });
    }
    
    const query = `
        INSERT INTO movies (title, description, genre, year, rating, image_url, user_id) 
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    
    db.query(query, [title, description, genre, year, rating, image_url, user_id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ 
            id: result.insertId, 
            message: 'Movie added successfully' 
        });
    });
};

// Update a movie (only if user owns it)
const updateMovie = (req, res) => {
    const { id } = req.params;
    const { title, description, genre, year, rating, image_url } = req.body;
    const user_id = req.user?.id;
    
    const checkQuery = 'SELECT user_id FROM movies WHERE id = ?';
    db.query(checkQuery, [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: 'Movie not found' });
        if (results[0].user_id !== user_id) {
            return res.status(403).json({ message: 'Not authorized to update this movie' });
        }
        
        const updateQuery = `
            UPDATE movies 
            SET title = ?, description = ?, genre = ?, year = ?, rating = ?, image_url = ?
            WHERE id = ?
        `;
        db.query(updateQuery, [title, description, genre, year, rating, image_url, id], (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Movie updated successfully' });
        });
    });
};

// Delete a movie (only if user owns it)
const deleteMovie = (req, res) => {
    const { id } = req.params;
    const user_id = req.user?.id;
    
    const checkQuery = 'SELECT user_id FROM movies WHERE id = ?';
    db.query(checkQuery, [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: 'Movie not found' });
        if (results[0].user_id !== user_id) {
            return res.status(403).json({ message: 'Not authorized to delete this movie' });
        }
        
        db.query('DELETE FROM movies WHERE id = ?', [id], (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Movie deleted successfully' });
        });
    });
};

module.exports = { getMovies, getMovieById, addMovie, updateMovie, deleteMovie };