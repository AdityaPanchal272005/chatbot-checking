if(process.env.NODE_ENV != "production") {
  require('dotenv').config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const methodOverride = require("method-override");//for put req
const path = require("path");//for views
const ejsMate = require("ejs-mate");// for accquiring ejs-mate to cadd styling
const ExpressError = require("./utils/ExpressError.js");// for error handling 
const session = require("express-session");
const MongoStore = require('connect-mongo');
const flash = require("connect-flash");// for flash messages
const passport = require("passport");// for authentication
const LocalStrategy = require("passport-local");// for local strategy
const user = require("./models/user.js");// for user model 

const listingsRouter = require("./routes/listing.js");
const reviewsRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

// const MONGO_URL = 'mongodb://127.0.0.1:27017/wanderlust'
const dbUrl = process.env.ATLASDB_URL;


//The below code is copied from mongoosejs.com in which we only write then and catch
main().then(() => {
    console.log("Connected to Database");
})
.catch((err) => {
    console.log(err);
});
async function main() {
    await mongoose.connect(dbUrl);
  
  }


app.set("view engine", "ejs");// for views
app.set("views", path.join(__dirname, "views"));//for views
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));//set path for public  

const store = MongoStore.create({
  mongoUrl: dbUrl,
  touchAfter: 24 * 3600, // time period in seconds after which session will be updated
  crypto: {
    secret: process.env.SECRET,
  },
});

store.on("error", function(e) {
  console.log("Error in session store", e); 
})

const sessionOptions = {
  store, 
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires : Date.now() + 7*24*60*60*1000, // 7 days
    maxAge: 7*24*60*60*1000, // 7 days
    httpOnly: true, // prevents client-side JavaScript from accessing the cookie
  }
};


app.get("/", (req, res) => {
    res.send("Hii, I am root");
});

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(user.authenticate()));// for local strategy
// use static serialize and deserialize of model for passport session support
passport.serializeUser(user.serializeUser());
passport.deserializeUser(user.deserializeUser());



app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user; // for current user
  next(); 
}); 

// app.get("/demouser", async(req, res) => {
//   let fakeUser = new user({
//     email: "student@gmail.com",
//     username: "student",
//   });
//   let registeredUser = await user.register(fakeUser, "helloworld");
//   res.send(registeredUser);
// })


app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);
app.use("/",userRouter);


 app.all("*", (req, res, next) => {
   next(new ExpressError("page not found", 404));
 });


 app.listen(8080, () => {
    console.log("Server is listening on port 8080");
});

app.use((err, req, res, next) => {
   let {statusCode = 500, message = "something went wrong"} = err;
   //res.status(statusCode).send(message);//
   res.status(statusCode).render("error.ejs" ,{err});
}) 
