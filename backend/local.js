import 'dotenv/config';
import app from './server.js';
import { connectDB } from './config/db.js';

const PORT = process.env.PORT || 5000;

try {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`ElectroMart API running on port ${PORT}`);
  });
} catch (error) {
  console.error('Server startup failed:', error);
  process.exit(1);
}
