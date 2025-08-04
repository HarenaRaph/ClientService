const express = require('express');
const router = express.Router();
const Client = require('../models/Client');
const clientController = require('../controllers/clientController')

router.post('/', clientController.createClient)

router.get('/', clientController.getAllClients)

router.get('/:id', clientController.getClient);

router.put('/:id', clientController.updateClient);

router.delete('/:id', clientController.deleteClient)

module.exports = router;