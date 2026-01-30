import { NextFunction, Request } from 'express';

// Tour Interface
export interface Tour {
  id: number;
  name: string;
  duration: number;
  maxGroupSize: number;
  difficulty: string;
  ratingsAverage: number;
  ratingsQuantity: number;
  price: number;
  summary: string;
  description: string;
  imageCover: string;
  images: string[];
  startDates: string[];
}

// Custom Request with requestTime
export interface CustomRequest extends Request {
  requestTime?: string;
}

// Request Handler Types
export type RouteHandler = (
  req: Request,
  res: Response
) => void | Promise<void>;

export type ParamHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
  val: string
) => void;