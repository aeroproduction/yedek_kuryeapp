import { Router } from 'express';
import { orderController } from './order.controller';

export const orderRoutes = Router();

orderRoutes.get('/', orderController.list);
orderRoutes.get('/:id', orderController.getById);
orderRoutes.post('/', orderController.create);
