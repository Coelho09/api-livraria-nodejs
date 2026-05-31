import express from 'express';
import cors from 'cors';
import bookRoutes from './src/routes/bookRoutes.js'; 

const app = express();

app.use(express.json());
app.use(cors());

app.use('/books', bookRoutes);

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});