// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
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

const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            alert("Đăng ký tài khoản thành công!");
            window.location.href = "loginSPCK.html"; 
        })
        .catch((error) => {
            const errorCode = error.code;
            if (errorCode === 'auth/email-already-in-use') {
                alert("Email này đã được sử dụng!");
            } else if (errorCode === 'auth/weak-password') {
                alert("Mật khẩu quá yếu, vui lòng chọn mật khẩu từ 6 ký tự trở lên.");
            } else {
                alert("Lỗi đăng ký: " + error.message);
            }
        });
});