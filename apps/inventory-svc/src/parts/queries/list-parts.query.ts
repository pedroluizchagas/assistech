export class ListPartsQuery {
  constructor(
    public readonly filters: {
      page?: number;
      limit?: number;
      category?: string;
      brand?: string;
      isActive?: boolean;
      sortBy?: string;
      sortOrder?: 'asc' | 'desc';
    }
  ) {}
} 