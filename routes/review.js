const express = require('express');
const router = express.Router({mergeParams : true}); // mergeParams allows us to access params from parent route
const wrapAsync = require("../utils/wrapAsync.js") ;// for async error handling
const ExpressError = require("../utils/ExpressError.js");// for error handling 
const Review = require("../models/review.js");  
const Listing = require("../models/listing.js");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");// for validation of review
const reviewController = require("../controller/reviews.js");


//Reviews
 //post route
 router.post("/", isLoggedIn, validateReview, wrapAsync(reviewController.createReview));
 
 //Delete Route for reviews
router.delete("/:reviewId",isLoggedIn, isReviewAuthor, wrapAsync(reviewController.deleteReview));

module.exports = router;