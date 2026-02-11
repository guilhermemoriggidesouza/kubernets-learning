// server.js
import express from 'express';
import cors from 'cors';
import responseTime from 'response-time';
import createRoutes from './routes.js';
import http from 'http';
import { connectRabbit } from '../infra/queue.js';

let app = express();
app.use(express.json());
app.use(cors({
    origin: "*",
    exposedHeaders: ["X-Response-Time"]
}));
app.use(responseTime())

createRoutes(app)

const server = http.createServer(app);
server.listen(3000, async () => {
    await connectRabbit()
    console.log("listening")
});