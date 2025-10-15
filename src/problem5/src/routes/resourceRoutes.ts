import { Router } from 'express';
import { ResourceController } from '../controllers/resourceController';
import {
  createResourceValidation,
  updateResourceValidation,
  getResourceValidation,
  deleteResourceValidation,
  listResourcesValidation
} from '../middleware/validation';

const router = Router();
const resourceController = new ResourceController();

// Create a new resource
router.post(
  '/',
  createResourceValidation,
  resourceController.createResource.bind(resourceController)
);

// List resources with filters
router.get(
  '/',
  listResourcesValidation,
  resourceController.listResources.bind(resourceController)
);

// Get resource by ID
router.get(
  '/:id',
  getResourceValidation,
  resourceController.getResource.bind(resourceController)
);

// Update resource
router.put(
  '/:id',
  updateResourceValidation,
  resourceController.updateResource.bind(resourceController)
);

// Delete resource
router.delete(
  '/:id',
  deleteResourceValidation,
  resourceController.deleteResource.bind(resourceController)
);

export default router;
