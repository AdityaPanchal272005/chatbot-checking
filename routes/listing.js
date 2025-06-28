const express = require('express');
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js") ;// for async error handling
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const listingsController = require("../controller/listing.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });

//Index and create route
router
    .route("/")
    .get( wrapAsync(listingsController.index))
    .post( isLoggedIn,
       upload.single('listing[image]'),
       validateListing,
      wrapAsync(listingsController.createListing));


 //New Route
router.get("/new", isLoggedIn, listingsController.renderNewForm)

 //Show, delete and update Route
 router
    .route("/:id")
    .get( wrapAsync(listingsController.showListing))
    .put(  upload.single('listing[image]'), validateListing, isLoggedIn, isOwner,wrapAsync(listingsController.updateListing))
    .delete(isLoggedIn,isOwner, wrapAsync(listingsController.deleteListing));


 //Edit route  
 router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingsController.renderEditForm));


 module.exports = router;