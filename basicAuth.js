// basic authentication
function authUser(req, res, next) {
    // is the user authenticated
    // maybe in real world check the access token
    if (req.user == null) {
        // bc in the set user we have already set up the req.user
        // we took the id and returned the object in setUser
        // means u need to login 
        res.status(403).send("You need to sign in to see the info");
        return;
        // to stop the execution of the function
    }
    
    next();

}


module.exports = { authUser }