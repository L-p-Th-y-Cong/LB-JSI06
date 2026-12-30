// ==============================
// TANKWIKI AUTH SYSTEM
// ==============================

const USERS_KEY = "tankwiki_users";
const LOGIN_KEY = "tankwiki_current_user";


// Lấy danh sách user
function getUsers() {
    return JSON.parse(
        localStorage.getItem(USERS_KEY)
    ) || [];
}


// Lưu danh sách user
function saveUsers(users) {
    localStorage.setItem(
        USERS_KEY,
        JSON.stringify(users)
    );
}


// Kiểm tra đăng nhập
function isLoggedIn() {
    return localStorage.getItem(LOGIN_KEY) !== null;
}


// Lấy username hiện tại
function getCurrentUser() {
    return localStorage.getItem(LOGIN_KEY);
}


// Đăng xuất
function logout() {

    localStorage.removeItem(LOGIN_KEY);

    window.location.href = "index.html";
}


// Bảo vệ những trang cần đăng nhập
function requireLogin() {

    if (!isLoggedIn()) {
        window.location.href = "index.html";
    }
}


// Hiển thị username
function displayCurrentUser() {

    const element =
        document.getElementById("currentUser");

    if (element) {
        element.textContent =
            getCurrentUser() || "";
    }
}


// ==============================
// REGISTER
// ==============================

const registerForm =
    document.getElementById("registerForm");


if (registerForm) {

    registerForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const username =
                document
                    .getElementById("registerUsername")
                    .value
                    .trim();

            const password =
                document
                    .getElementById("registerPassword")
                    .value;

            const confirm =
                document
                    .getElementById("registerConfirm")
                    .value;

            const message =
                document.getElementById(
                    "registerMessage"
                );


            if (username.length < 3) {

                message.textContent =
                    "Tên đăng nhập phải có ít nhất 3 ký tự.";

                message.className =
                    "message error";

                return;
            }


            if (password.length < 4) {

                message.textContent =
                    "Mật khẩu phải có ít nhất 4 ký tự.";

                message.className =
                    "message error";

                return;
            }


            if (password !== confirm) {

                message.textContent =
                    "Mật khẩu nhập lại không khớp.";

                message.className =
                    "message error";

                return;
            }


            const users = getUsers();


            const exists =
                users.some(
                    user =>
                        user.username.toLowerCase()
                        === username.toLowerCase()
                );


            if (exists) {

                message.textContent =
                    "Tên đăng nhập đã tồn tại.";

                message.className =
                    "message error";

                return;
            }


            users.push({
                username: username,
                password: password
            });


            saveUsers(users);


            message.textContent =
                "Đăng ký thành công! Đang chuyển sang đăng nhập...";

            message.className =
                "message success";


            setTimeout(() => {

                window.location.href =
                    "index.html";

            }, 1000);

        }
    );
}


// ==============================
// LOGIN
// ==============================

const loginForm =
    document.getElementById("loginForm");


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const username =
                document
                    .getElementById("loginUsername")
                    .value
                    .trim();

            const password =
                document
                    .getElementById("loginPassword")
                    .value;


            const message =
                document.getElementById(
                    "loginMessage"
                );


            const users = getUsers();


            const user =
                users.find(
                    item =>
                        item.username.toLowerCase()
                        === username.toLowerCase()
                        &&
                        item.password === password
                );


            if (!user) {

                message.textContent =
                    "Tên đăng nhập hoặc mật khẩu không đúng.";

                message.className =
                    "message error";

                return;
            }


            localStorage.setItem(
                LOGIN_KEY,
                user.username
            );


            message.textContent =
                "Đăng nhập thành công!";

            message.className =
                "message success";


            setTimeout(() => {

                window.location.href =
                    "home.html";

            }, 500);

        }
    );
}


// ==============================
// LOGOUT
// ==============================

const logoutBtn =
    document.getElementById("logoutBtn");


if (logoutBtn) {

    logoutBtn.addEventListener(
        "click",
        logout
    );
}


// ==============================
// PAGE PROTECTION
// ==============================

const protectedPages = [
    "home.html",
    "tanks.html",
    "detail.html"
];


const currentPage =
    window.location.pathname
        .split("/")
        .pop();


if (
    protectedPages.includes(currentPage)
) {

    requireLogin();

    displayCurrentUser();
}
