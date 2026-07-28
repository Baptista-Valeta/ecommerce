import dotenv from 'dotenv';
dotenv.config();

import express from 'express';

import { connectDb } from './databse.js';

const PORT = process.env.PORT; 
const app = express();

connectDb();

app.listen(PORT, () => {
    console.log('Servidor rodando em: http://localhost:'+PORT);
}); 