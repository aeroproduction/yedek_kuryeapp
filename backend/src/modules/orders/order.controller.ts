import { Request, Response } from 'express';
import { orderService } from './order.service';

export const orderController = {
  list(_req: Request, res: Response): void {
    res.json(orderService.list());
  },

  getById(req: Request, res: Response): void {
    const order = orderService.getById(req.params.id);

    if (!order) {
      res.status(404).json({ message: 'Siparis bulunamadi' });
      return;
    }

    res.json(order);
  },

  create(req: Request, res: Response): void {
    const order = orderService.create(req.body);
    res.status(201).json(order);
  },
};
