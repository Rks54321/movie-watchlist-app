const USERS = {
    "admin@gmail.com": "admin123",
    "user@gmail.com": "user123"
};

function isValidUser(email, password) {
    return USERS[email] === password;
}
