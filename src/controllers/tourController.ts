// controllers\tourController.ts
import { Request, Response, NextFunction } from "express";
import fs from "fs/promises";
import fsSync from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { Tour } from "../types.js";

// ESM __dirname alternative
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// const tours = JSON.parse(
//   fs.readFileSync(`${__dirname}/dev-data/data/tours-simple.json`),
// );

// Read tours data synchronously at startup
const toursPath = path.join(__dirname, "../dev-data/data/tours-simple.json");
let tours: Tour[] = [];

try {
  const toursData = fsSync.readFileSync(toursPath, "utf-8");
  tours = JSON.parse(toursData) as Tour[];
} catch (error) {
  console.error("Error reading tours file:", error);
  tours = [];
}

// ============================================
// Middleware Functions
// ============================================

/*
 * Middleware to validate tour ID
 */

export const checkID = (
  _req: Request,
  res: Response,
  next: NextFunction,
  val: string,
): void => {
  const id = Number(val);
  console.log("🚀 Checking ID:", id);

  if (id > tours.length || id < 1) {
    res.status(404).json({
      status: "fail",
      message: "Invalid ID",
    });
    return;
  }
  next();
};

/**
 * Middleware to validate request body for creating tours
 */
export const checkBody = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  if (!req.body.name || !req.body.price) {
    res.status(400).json({
      status: "fail",
      message: "Missing name or price",
    });
    return;
  }
  next();
};

/**
 * Get all tours
 */
export const getAllTours = (_req: Request, res: Response): void => {
  res.status(200).json({
    status: 'success',
    results: tours.length,
    data: {
      tours
    }
  });
};
/**
 * Get single tour by ID
 */
export const getTour = (req: Request, res: Response): void => {
  const id = Number(req.params.id);
  const tour = tours.find((el) => el.id === id);

  // if (!tour) {
  //   res.status(404).json({
  //     status: 'fail',
  //     message: 'Tour not found'
  //   });
  //   return;
  // }

  res.status(200).json({
    status: 'success',
    data: {
      tour
    }
  });
};

/**
 * Create new tour
 */
export const createTour = async (req: Request, res: Response): Promise<void> => {
  try {
    const newId = tours.length > 0 ? tours[tours.length - 1].id + 1 : 1;
    const newTour: Tour = { id: newId, ...req.body };

    tours.push(newTour);

    // Write to file asynchronously
    await fs.writeFile(toursPath, JSON.stringify(tours, null, 2), 'utf-8');

    res.status(201).json({
      status: 'success',
      data: {
        tour: newTour
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error creating tour'
    });
  }
};

/**
 * Update tour by ID
 */
export const updateTour = (req: Request, res: Response): void => {
  const id = Number(req.params.id);
  const tourIndex = tours.findIndex((el) => el.id === id);

  if (tourIndex === -1) {
    res.status(404).json({
      status: 'fail',
      message: 'Tour not found'
    });
    return;
  }

  // Update tour (in a real app, you'd update the file too)
  tours[tourIndex] = { ...tours[tourIndex], ...req.body };

  res.status(200).json({
    status: 'success',
    data: {
      tour: tours[tourIndex]
    }
  });
};

/**
 * Delete tour by ID
 */
export const deleteTour = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = Number(req.params.id);
    const tourIndex = tours.findIndex((el) => el.id === id);

    if (tourIndex === -1) {
      res.status(404).json({
        status: 'fail',
        message: 'Tour not found'
      });
      return;
    }

    // Remove tour from array
    tours.splice(tourIndex, 1);

    // Write to file asynchronously
    await fs.writeFile(toursPath, JSON.stringify(tours, null, 2), 'utf-8');

    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error deleting tour'
    });
  }
};
