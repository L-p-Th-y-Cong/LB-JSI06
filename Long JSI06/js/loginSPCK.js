// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBWhiZhAygaERr6gzU6kcuFuoTQjJMKLKQ",
    authDomain: "spck-9a6d7.firebaseapp.com",
    databaseURL: "https://spck-9a6d7-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "spck-9a6d7",
    storageBucket: "spck-9a6d7.firebasestorage.app",
    messagingSenderId: "289881317810",
    appId: "1:289881317810:web:e311164ea6dd4d2d3544ab",
    measurementId: "G-3BQMQEF23D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const loginForm = document.getElementById('loginForm');
const ADMIN_EMAIL = "admin@gmail.com";

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            

            if (user.email === ADMIN_EMAIL) {
                alert("Xin chào Admin! Chuyển hướng đến bảng điều khiển...");
                window.location.href = "adminSPCK.html";
            } else {
                alert("Đăng nhập thành công!");
                window.location.href = "SSPCK.html";
            }
        })
        .catch((error) => {
            const errorCode = error.code;
            if (errorCode === 'auth/invalid-credential' || errorCode === 'auth/wrong-password') {
                alert("Email hoặc mật khẩu không chính xác!");
            } else if (errorCode === 'auth/user-not-found') {
                alert("Tài khoản không tồn tại, vui lòng đăng ký!");
            } else {
                alert("Lỗi đăng nhập: " + error.message);
            }
        });
});