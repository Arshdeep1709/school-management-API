import express from 'express';
import { connectDB } from './config/connection.js';
import schoolRoute from './routes/schoolRoute.js';

const app = express();
const Port = 2000;

app.use(express.json());
app.use('/', schoolRoute);

app.listen(Port, () => {
    connectDB();
    console.log(`Server is running on port ${Port}`);
});