export interface Resource {
  id?: number;
  name: string;
  description?: string;
  category?: string;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

export interface CreateResourceRequest {
  name: string;
  description?: string;
  category?: string;
}

export interface UpdateResourceRequest {
  name?: string;
  description?: string;
  category?: string;
  status?: 'active' | 'inactive';
}

export interface ResourceFilters {
  page?: number;
  limit?: number;
  category?: string;
  status?: 'active' | 'inactive';
  search?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
