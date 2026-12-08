import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import errorMiddleware from './middlewares/errorMiddleware';
import formRoutes from './routes/formRoutes';
import connectDB from './database/db';
import postRoutes from './routes/postRoutes';
import eventRoutes from './routes/eventRoutes';

// Load environment variables
dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// *** Trust the proxy ***
app.set('trust proxy', 1); // Trust first proxy (e.g., Vercel)
// Middleware

// Security headers
app.use(helmet());

// CORS configuration
const corsOptions = {
  origin: [
    'http://localhost:3000', // Allow local development
    'https://labyrinths-agency.vercel.app', // Allow deployed frontend,
    'https://www.labyrinthsagency.com',
    'https://www.labyrinths.am', // Allow production frontend
  ],
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true, // Allow cookies to be sent with requests
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false,
};

// Apply CORS middleware
app.use(cors(corsOptions));

// Rate limiting middleware
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: {
    status: 429,
    message: 'Too many requests, please try again later.',
  },
});

// Apply rate limiting to all requests
app.use(limiter);

// Parse JSON bodies
app.use(express.json());

// Routes
app.use('/api', formRoutes);
app.use('/api', postRoutes);
app.use('/api', eventRoutes);

// Simple GET route
app.get('/', (req: Request, res: Response) => {
  res.send('Welcome to the Labyrinth API!');
});

// Error handling middleware should be last
app.use(errorMiddleware);

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
