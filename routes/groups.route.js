const { Router } = require('express');
const groupsRouter = Router();
const groupsController = require('../controllers/groups.controller');

groupsRouter.post('/', groupsController.joinGroup);
groupsRouter.post('/new', groupsController.addGroup);

module.exports = groupsRouter;
