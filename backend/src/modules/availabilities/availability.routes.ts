import { Router } from 'express';
import { availabilityController } from './availability.controller';

export const availabilityRoutes = Router();

availabilityRoutes.get('/', availabilityController.list);
availabilityRoutes.post('/', availabilityController.create);
