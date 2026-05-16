// server/src/controllers/lead.controller.ts
import type { Request, Response, NextFunction } from 'express';
import Lead from '../models/lead.model.js';
import { AppError } from '../utils/appError.js'; // Custom AppError extending Error

export const getLeads = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { status, source, search, sort, page = 1, limit = 10 } = req.query;

    // 1. Structural Filter Query Construction
    const queryConditions: any = {};
    if (status) queryConditions.status = status;
    if (source) queryConditions.source = source;
    
    if (search) {
      queryConditions.$or = [
        { name: { $regex: String(search), $options: 'i' } },
        { email: { $regex: String(search), $options: 'i' } }
      ];
    }

    // 2. Pagination Calculations
    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.max(1, Number(limit));
    const skip = (pageNum - 1) * limitNum;

    // 3. High Performance Metrics Sorting
    const sortOrder = sort === 'oldest' ? 1 : -1;

    // 4. Parallelized Operations Execution
    const [leads, totalRecords] = await Promise.all([
      Lead.find(queryConditions)
        .sort({ createdAt: sortOrder })
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Lead.countDocuments(queryConditions)
    ]);

    const totalPages = Math.ceil(totalRecords / limitNum);

    res.status(200).json({
      success: true,
      data: leads,
      metadata: {
        totalRecords,
        totalPages,
        currentPage: pageNum,
        limit: limitNum
      }
    });
  } catch (error) {
    next(error);
  }
};