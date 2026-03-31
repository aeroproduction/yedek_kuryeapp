import { Router } from 'express';
import { availabilityRoutes } from '../modules/availabilities/availability.routes';
import { orderRoutes } from '../modules/orders/order.routes';
import { healthRoutes } from './health.routes';

export const apiRouter = Router();

apiRouter.use('/health', healthRoutes);
apiRouter.use('/restaurant/orders', orderRoutes);
apiRouter.use('/courier/availabilities', availabilityRoutes);
