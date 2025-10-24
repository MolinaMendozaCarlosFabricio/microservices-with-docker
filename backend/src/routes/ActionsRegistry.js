import express from 'express';
import { ActionsRegistryController } from '../controllers/ActionsRegistry.js';
const ActionsRegistryRouter = express.Router();

ActionsRegistryRouter.post('/', ActionsRegistryController.registerAction);
ActionsRegistryRouter.get('/', ActionsRegistryController.getActions);
ActionsRegistryRouter.put('/:id', ActionsRegistryController.updateAction);
ActionsRegistryRouter.delete('/:id', ActionsRegistryController.deleteAction);

export default ActionsRegistryRouter;