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


// toast Utill
import { toast } from "react-hot-toast";
export const showToast = (msg, type = "success") => {
    if (type === "success") toast.success(msg);
    if (type === "error") toast.error(msg);
    if (type === "loading") toast.loading(msg);
};
