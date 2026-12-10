import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { connectDB } from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import userRoutes from './routes/userRoutes.js';
import reportRoutes from './routes/reportRoutes.js';

const app = express();

const backendDirectory = path.dirname(
    fileURLToPath(import.meta.url)
);

app.use(cors());
app.use(express.json());

app.use(
    '/uploads',
    express.static(path.join(backendDirectory, 'uploads'))
);

// API Health Check
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'ElectroMart API running'
    });
});

app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(error);
    }
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reports', reportRoutes);

// Error Handler
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        success: false,
        message: 'Server error'
    });
});

const PORT = process.env.PORT || 5000;

export default app;

if (process.env.VERCEL !== '1') {
    connectDB()
        .then(() => {
            app.listen(PORT, () => {
                console.log(`ElectroMart API running on port ${PORT}`);
            });
        })
        .catch((error) => {
            console.error('Server startup failed:', error);
            process.exit(1);
        });
}