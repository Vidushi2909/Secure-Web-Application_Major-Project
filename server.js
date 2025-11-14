
const express = require('express');
const bcrypt = require('bcrypt');
const sqlite3 = require('sqlite3').verbose();
const session = require('express-session');
const path = require('path');


const app = express();
const PORT = 3000;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static(__dirname));


app.use(session({
    secret: 'your-secret-key-change-this',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // Set to true if using HTTPS
}));


const db = new sqlite3.Database('./users.db', (err) => {
    if (err) {
        console.error('Database connection error:', err);
    } else {
        console.log('Connected to SQLite database');
    }
});


db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)`);


app.post('/api/signup', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        
        
        if (!username || username.length < 3) {
            return res.json({ success: false, message: 'Username must be at least 3 characters' });
        }
        
        if (!email || !email.includes('@')) {
            return res.json({ success: false, message: 'Invalid email format' });
        }
        
        if (!password || password.length < 6) {
            return res.json({ success: false, message: 'Password must be at least 6 characters' });
        }
        
        db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
            if (err) {
                return res.json({ success: false, message: 'Database error' });
            }
            
            if (user) {
                return res.json({ success: false, message: 'Email already registered' });
            }
            
            
            const hashedPassword = await bcrypt.hash(password, 10);
            
            
            db.run('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', 
                [username, email, hashedPassword], 
                function(err) {
                    if (err) {
                        return res.json({ success: false, message: 'Error creating account' });
                    }
                    
                    res.json({ success: true, message: 'Account created successfully!' });
                }
            );
        });
        
    } catch (error) {
        res.json({ success: false, message: 'Server error' });
    }
});

app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        
        if (!email || !password) {
            return res.json({ success: false, message: 'Email and password required' });
        }
        
       
        db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
            if (err) {
                return res.json({ success: false, message: 'Database error' });
            }
            
            if (!user) {
                return res.json({ success: false, message: 'Invalid email or password' });
            }
            
            
            const passwordMatch = await bcrypt.compare(password, user.password);
            
            if (!passwordMatch) {
                return res.json({ success: false, message: 'Invalid email or password' });
            }
            
            
            req.session.userId = user.id;
            req.session.username = user.username;
            req.session.email = user.email;
            
            res.json({ 
                success: true, 
                message: 'Login successful!',
                user: { username: user.username, email: user.email }
            });
        });
        
    } catch (error) {
        res.json({ success: false, message: 'Server error' });
    }
});

app.get('/api/check-session', (req, res) => {
    if (req.session.userId) {
        res.json({ 
            loggedIn: true, 
            user: { 
                username: req.session.username,
                email: req.session.email
            }
        });
    } else {
        res.json({ loggedIn: false });
    }
});


app.post('/api/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.json({ success: false, message: 'Logout failed' });
        }
        res.json({ success: true, message: 'Logged out successfully' });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
