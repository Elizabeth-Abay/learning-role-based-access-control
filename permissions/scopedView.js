const { ROLE } = require('../data')

function scopedProj(user , projects) {
    // for the /projects make it like scoped
    // so the user can only access all proj if he is an admin
    // else he can only access the scoped proj
    if (user.role === ROLE.ADMIN){
        return projects;
    }
    else{
        // they can only see their project
        return projects.filter(proj => proj.userId === user.id);
    }
}

module.exports = { scopedProj }