import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import ActionsRegistryRouter from './src/routes/ActionsRegistry.js';

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors({ 'origin': '*' }));

app.use('/actions_registry', ActionsRegistryRouter);

app.get(`/molina_mendoza`, (req, res) => {
    res.json({ nombre_completo: "Carlos Fabricio Molina Mendoza" });
});

app.listen(process.env.API_PORT, () => {
    console.log(`Servidor ejecutandose en el puerto ${process.env.API_PORT}`);
});