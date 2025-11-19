const express = require('express');
const router = express.Router();
const imageController = require('../controllers/imageController');

router.post('/upload', imageController.uploadImage);


router.get('/images', imageController.listImages);


router.get('/images/:filename', imageController.getImage);

module.exports = router;
