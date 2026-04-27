import { Router } from 'express';
import clienteController from '../controllers/clienteController.js';

const clienteRoutes = Router();


clienteRoutes.post('/clientes', clienteController.criar);


clienteRoutes.get('/clientes', clienteController.listar);


clienteRoutes.get('/clientes/:id', clienteController.buscarPorId);


clienteRoutes.delete('/clientes/:id', clienteController.deletar);

export default clienteRoutes;