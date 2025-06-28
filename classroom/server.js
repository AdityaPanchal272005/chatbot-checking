const express = require("express");
const app = express();
const users = require("./routes/users");
const posts = require("./routes/posts");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");//for views

app.set("view engine", "ejs");// for views
app.set("views", path.join(__dirname, "views"));//for views

const sessionOptions = { secret : "mysupersecretstring",
    resave: false,
    saveUninitialized: true,
}

app.use(session(sessionOptions));
app.use(flash());

app.use((req , res,  next) => {
    res.locals.successMsg = req.flash("success");
    res.locals.errorMsg = req.flash("error");
    next();
})

app.get("/register", (req, res) => {
    let {name = "anomous"} = req.query;
    req.session.name = name; 
    if(name === "anomous"){
        req.flash("error", "user not registerd")
    }
    else{
        req.flash("success", "user registerd successfully");
    }     
    res.redirect("/hello");
})

app.get("/hello", (req, res) => {
    res.render("page.ejs",{name : req.session.name});
});



// app.get("/reqcount", (req, res) => {
//     if(req.session.count){
//         req.session.count++;
//     }
//     else{
//         req.session.count = 1
//     }
//     res.send(`You sent a request ${req.session.count} times`);
// });

// app.get("/test", (req, res) => {
//     res.send("Test successful!");
// });

app.listen(3000, () => {
    console.log("Server is running on port 3000");
}) 