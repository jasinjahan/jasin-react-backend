const express = require("express");
const { userRegister, userLogin, updateProfile } = require("../controllers/userControllers");
const { userAuthenticate } = require("../middlewares/auth");
const router = express.Router();

router.route('/register').post(userRegister);
router.route('/login').post(userLogin)
router.route('/me').patch(userAuthenticate,updateProfile);

module.exports = router;