const express = require('express');
const { users, projects } = require('../data.js');
const { canView } = require('../permissions/project.js');

const { scopedProj } = require('../permissions/scopedView.js')

const projectRouter = express.Router();

projectRouter.get('/',scopingProjMiddleware, (req, res) => {
    // console.log(req.user)
    // this will return the whole project to the user
    // so admins need to be able to access all so it shall work only for the admins
    res.json(req.visibleProj);
})


projectRouter.get('/:id',middleware, permitted ,(req, res) => {
    res.json(req.project)
    

})

// setting a middleware
function middleware(req, res, next) {
    // this will take in the project and set it in 
    let parameters = req.params;
    // console.log(parameters.id);
    // console.log(typeof parameters.id)
    for (let project of projects) {
        if (project.id === Number(parameters.id)) {
            req.project = project;
            next();
            return;
        }
    }
    res.json({ error: "Not Found" })
}


function permitted(req , res , next) {
    // console.log(req.user);
    // console.log(req.project)
    if ( canView(req.user , req.project) ){
        // this is bc the middleware from this will attach the project and the middleware from the server will attach the user
        // if it can view
        next(); 
        return;
    }

    res.send("You as a user can't see the required project");
    
}


function scopingProjMiddleware( req , res , next) {
    req.visibleProj = scopedProj( req.user , projects);
    next();  
}




module.exports = { projectRouter }