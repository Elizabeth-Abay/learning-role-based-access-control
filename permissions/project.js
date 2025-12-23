// asking if the user can see the project

const { ROLE } = require('../data');

// accept the user and the project
// this returns true or false 
function canView( user , project) {
    return (
        user.role === ROLE.ADMIN ||
        project.userId === user.id
    )
    
}

module.exports = { canView }