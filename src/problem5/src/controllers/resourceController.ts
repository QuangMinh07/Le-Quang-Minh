import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import database from '../database/connection';
import { Resource, CreateResourceRequest, UpdateResourceRequest, PaginatedResponse } from '../models/Resource';

const promisify = (fn: any) => {
  return (...args: any[]) => {
    return new Promise((resolve, reject) => {
      fn(...args, (err: any, result: any) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  };
};

export class ResourceController {
  // Create a new resource
  async createResource(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid input data',
            details: errors.array()
          }
        });
        return;
      }

      const { name, description, category }: CreateResourceRequest = req.body;
      const db = database.getDatabase();
      const run = promisify(db.run.bind(db));

      const result = await run(
        'INSERT INTO resources (name, description, category, status) VALUES (?, ?, ?, ?)',
        [name, description || null, category || null, 'active']
      );

      const newResource = await this.getResourceById((result as any).lastID);
      
      res.status(201).json({
        success: true,
        data: newResource
      });
    } catch (error) {
      console.error('Create resource error:', error);
      res.status(500).json({
        success: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: 'Failed to create resource'
        }
      });
    }
  }

  // List resources with filters
  async listResources(req: Request, res: Response): Promise<void> {
    try {
      const page = Number(req.query.page ?? 1);
      const limit = Number(req.query.limit ?? 10);
      const category = typeof req.query.category === 'string' ? req.query.category : undefined;
      const status = typeof req.query.status === 'string' ? (req.query.status as 'active' | 'inactive') : undefined;
      const search = typeof req.query.search === 'string' ? req.query.search : undefined;
      const offset = (page - 1) * limit;
      
      const db = database.getDatabase();
      const all = promisify(db.all.bind(db));
      const get = promisify(db.get.bind(db));

      // Build WHERE clause
      let whereClause = 'WHERE 1=1';
      const params: any[] = [];

      if (category) {
        whereClause += ' AND category = ?';
        params.push(category);
      }

      if (status) {
        whereClause += ' AND status = ?';
        params.push(status);
      }

      if (search) {
        whereClause += ' AND (name LIKE ? OR description LIKE ?)';
        params.push(`%${search}%`, `%${search}%`);
      }

      // Get total count
      const countResult = await get(`SELECT COUNT(*) as total FROM resources ${whereClause}`, params);
      const total = (countResult as any).total;

      // Get paginated results
      const resources = await all(
        `SELECT * FROM resources ${whereClause} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
        [...params, Number(limit), offset]
      );

      const paginatedResponse: PaginatedResponse<Resource> = {
        data: resources as Resource[],
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      };

      res.json({
        success: true,
        data: paginatedResponse.data,
        pagination: paginatedResponse.pagination
      });
    } catch (error) {
      console.error('List resources error:', error);
      res.status(500).json({
        success: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: 'Failed to list resources'
        }
      });
    }
  }

  // Get resource by ID
  async getResource(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const resource = await this.getResourceById(Number(id));

      if (!resource) {
        res.status(404).json({
          success: false,
          error: {
            code: 'NOT_FOUND',
            message: 'Resource not found'
          }
        });
        return;
      }

      res.json({
        success: true,
        data: resource
      });
    } catch (error) {
      console.error('Get resource error:', error);
      res.status(500).json({
        success: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: 'Failed to get resource'
        }
      });
    }
  }

  // Update resource
  async updateResource(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid input data',
            details: errors.array()
          }
        });
        return;
      }

      const { id } = req.params;
      const updateData: UpdateResourceRequest = req.body;
      
      const db = database.getDatabase();
      const run = promisify(db.run.bind(db));

      // Check if resource exists
      const existingResource = await this.getResourceById(Number(id));
      if (!existingResource) {
        res.status(404).json({
          success: false,
          error: {
            code: 'NOT_FOUND',
            message: 'Resource not found'
          }
        });
        return;
      }

      // Build update query
      const updateFields: string[] = [];
      const values: any[] = [];

      if (updateData.name !== undefined) {
        updateFields.push('name = ?');
        values.push(updateData.name);
      }

      if (updateData.description !== undefined) {
        updateFields.push('description = ?');
        values.push(updateData.description);
      }

      if (updateData.category !== undefined) {
        updateFields.push('category = ?');
        values.push(updateData.category);
      }

      if (updateData.status !== undefined) {
        updateFields.push('status = ?');
        values.push(updateData.status);
      }

      if (updateFields.length === 0) {
        res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'No fields to update'
          }
        });
        return;
      }

      updateFields.push('updated_at = CURRENT_TIMESTAMP');
      values.push(Number(id));

      await run(
        `UPDATE resources SET ${updateFields.join(', ')} WHERE id = ?`,
        values
      );

      const updatedResource = await this.getResourceById(Number(id));
      
      res.json({
        success: true,
        data: updatedResource
      });
    } catch (error) {
      console.error('Update resource error:', error);
      res.status(500).json({
        success: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: 'Failed to update resource'
        }
      });
    }
  }

  // Delete resource
  async deleteResource(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      
      const db = database.getDatabase();
      const run = promisify(db.run.bind(db));

      // Check if resource exists
      const existingResource = await this.getResourceById(Number(id));
      if (!existingResource) {
        res.status(404).json({
          success: false,
          error: {
            code: 'NOT_FOUND',
            message: 'Resource not found'
          }
        });
        return;
      }

      await run('DELETE FROM resources WHERE id = ?', [Number(id)]);

      res.json({
        success: true,
        message: 'Resource deleted successfully'
      });
    } catch (error) {
      console.error('Delete resource error:', error);
      res.status(500).json({
        success: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: 'Failed to delete resource'
        }
      });
    }
  }

  // Helper method to get resource by ID
  private async getResourceById(id: number): Promise<Resource | null> {
    try {
      const db = database.getDatabase();
      const get = promisify(db.get.bind(db));
      
      const resource = await get('SELECT * FROM resources WHERE id = ?', [id]);
      return resource as Resource | null;
    } catch (error) {
      console.error('Get resource by ID error:', error);
      return null;
    }
  }
}
