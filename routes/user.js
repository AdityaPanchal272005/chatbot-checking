const express = require('express');
const router = express.Router();
const user = require("../models/user.js");// for user model
const wrapAsync = require('../utils/wrapAsync');
const passport = require("passport");// for authentication
const { saveRedirectUrl } = require('../middleware.js');
const userController = require('../controller/user.js');

router
    .route("/signup")
    .get( userController.renderSignupForm)
    .post( wrapAsync(userController.signup));

router
    .route("/login")
    .get(userController.renderLoginForm)
    .post( saveRedirectUrl,   passport.authenticate('local', {
     failureRedirect: '/login',
     failureFlash: true,}),
    userController.login);

router.get("/logout", userController.logout);

module.exports = router;