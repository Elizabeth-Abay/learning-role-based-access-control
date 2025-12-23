const express = require('express');

const app = express();
const { users , ROLE  } = require('./data.js');

const { authUser } = require('./basicAuth.js');

const { adminChecker } = require('./adminChecker.js');



const { projectRouter } = require('./routes/projects.js')

// console.log(projectRouter);


app.use(express.json());
app.use(setUser);
app.use('/projects' , projectRouter);
// middleware to get the user

// when u set middlewares the order will matter



app.get('/' , ( req , res) => {
    res.send("Hello from the server side");
})


app.use(authUser);
// all the paths below will use authUser


app.get('/dashboard' ,  (req , res) => {
    // for user role
    res.send("Dashboard sent");
})


// u can use middleware to see if the role is sthg so decode -> then set the user role to sthg then use a middleware to check the role else send sthg
app.get('/admin' , adminChecker(ROLE.ADMIN) ,  (req , res)=> {
    // for admin role
    res.send("Admin Page");
} )

function setUser(req , res , next){
    let userId = req.body?.id;
    // in the req { id : id}
    if (userId){
        req.user = users.find( user => {
            return user.id === userId
            // if u use block in here u need to say return 
            // if no block element then no need to return
        });
    }
    // console.log(req.user)

    next();
}

// setUser in real life checks the authentication is correct?
// like checks for the authentication token and decodes the user



app.listen(3000 , () => {
    console.log("App is up and running on port number 3000")
})

// u can protect the route by authenticating 
// u can also protect a user's resource by role based access
// ie admin can access all information abt a user but basic can access the info about themselves