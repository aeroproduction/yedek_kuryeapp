import { Request, Response } from 'express';
import { availabilityService } from './availability.service';

export const availabilityController = {
  list(_req: Request, res: Response): void {
    res.json(availabilityService.list());
  },

  create(req: Request, res: Response): void {
    const availability = availabilityService.create(req.body);
    res.status(201).json(availability);
  },
};
