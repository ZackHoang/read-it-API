const { Router } = require('express');
const signInRoute = Router();
const signInController = require('../controllers/sign-in.controller');

signInRoute.post('/', signInController.createUser);

module.exports = signInRoute;
