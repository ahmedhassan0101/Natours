import express from 'express';
import * as tourController from '../controllers/tourController.js';

const router = express.Router();

// Param middleware - runs when 'id' is present in URL
router.param('id', tourController.checkID);

// Routes
router
  .route('/')
  .get(tourController.getAllTours)
  .post(tourController.checkBody, tourController.createTour);

router
  .route('/:id')
  .get(tourController.getTour)
  .patch(tourController.updateTour)
  .delete(tourController.deleteTour);

export default router;