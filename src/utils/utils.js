// Get All Users
export function getAllUsers() {
    return JSON.parse(localStorage.getItem('allUsers')) || []
}
// Save All Users
export function saveAllUsers(allUsers) {
    localStorage.setItem('allUsers', JSON.stringify(allUsers))
}
// Get the User from All Users
export function getUser(email){
    const allUsers = getAllUsers()
    return allUsers?.find(user => user?.email === email)
}
