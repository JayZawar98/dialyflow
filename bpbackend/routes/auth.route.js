const express = require('express');
const router = express.Router();
const { getOTP, login, register, getAllUsers } = require('../controller/authController');

router.post('/get-otp', getOTP);
router.post('/login', login);
router.post('/register', register);
router.get('/all-users', getAllUsers);

module.exports = router;
