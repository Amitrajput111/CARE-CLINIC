const express = require('express');
const router = express.Router();
const { submitContactMessage } = require('../controllers/contactController');
const validate = require('../middleware/validate');
const { contactSchema } = require('../validators/contactValidator');

router.post('/', validate(contactSchema), submitContactMessage);

module.exports = router;
