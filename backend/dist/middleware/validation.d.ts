import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
/**
 * Validation middleware factory
 * @param schema Joi validation schema
 * @param source 'body' | 'query' | 'params'
 */
export declare const validate: (schema: Joi.ObjectSchema, source?: "body" | "query" | "params") => (req: Request, res: Response, next: NextFunction) => void;
