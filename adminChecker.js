function adminChecker(role) {
    return (req, res, next) => {
        console.log("adminChecker is in here")
        // this checks if the user is an admin
        let user = req.user;
        if (user?.role !== role) {
            // if the role is admin
            // next();
            return res.send("You need to be an admin to access this ");


        }
        else {
            next();
        }

    }

}



module.exports = { adminChecker }