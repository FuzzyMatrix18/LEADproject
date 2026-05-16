import Lead from '../models/lead.model.js'; // Use explicit relative path extensions if NodeNext complains
// Mandatory type-only imports
import type { LeadStatus, LeadSource } from '../types/lead.types.js';

interface FilterParams {
  search?: string;
  status?: LeadStatus;
  source?: LeadSource;
  sort?: 'latest' | 'oldest';
  page: number;
  limit: number;
}

export class LeadService {
  public static async getAdvancedLeads(params: FilterParams) {
    const { search, status, source, sort, page, limit } = params;
    
    // Explicitly typing our query object avoids noUncheckedIndexedAccess traps
    const matchStage: Record<string, any> = {};

    if (status) matchStage['status'] = status;
    if (source) matchStage['source'] = source;

    if (search) {
      matchStage['$or'] = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const sortStage: Record<string, 1 | -1> = {
      createdAt: sort === 'oldest' ? 1 : -1
    };

    const skipAmount = (page - 1) * limit;

    const aggregationResult = await Lead.aggregate([
      { $match: matchStage },
      {
        $facet: {
          metadata: [{ $count: 'totalRecords' }],
          records: [
            { $sort: sortStage },
            { $skip: skipAmount },
            { $limit: limit }
          ]
        }
      }
    ]);

    const facetData = aggregationResult[0] || { metadata: [], records: [] };
    const totalRecords = facetData.metadata[0]?.totalRecords || 0;
    const leads = facetData.records || [];

    return {
      data: leads,
      meta: {
        totalRecords,
        currentPage: page,
        totalPages: Math.ceil(totalRecords / limit),
        limit
      }
    };
  }
}