// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, doc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";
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
const db = getFirestore(app);

const form = document.getElementById("contactForm");
const studentList = document.getElementById("studentList");


function showStudents() {
    if (!studentList) return;
    onSnapshot(collection(db, "students"), (snapshot) => {
        studentList.innerHTML = "";
        snapshot.forEach((docSnap) => {
            const student = docSnap.data();
            const docId = docSnap.id;
            
            studentList.innerHTML += `
                <div class="card p-3 mb-3 shadow-sm border-start border-primary border-4">
                    <h5>${student.name}</h5>
                    <p class="mb-1"><strong>Email:</strong> ${student.email}</p>
                    <p class="mb-2"><strong>Khóa học:</strong> ${student.course}</p>
                    <button class="btn btn-danger btn-sm w-25" onclick="window.deleteStudent('${docId}')">
                        Xóa
                    </button>
                </div>
            `;
        });
    });
}


if (form) {
    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const data = {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            course: document.getElementById("course").value,
            timestamp: new Date()
        };

        try {
            await addDoc(collection(db, "students"), data);
            alert("Đăng ký khóa học thành công!");
            form.reset();
        } catch (error) {
            console.error("Lỗi khi thêm dữ liệu: ", error);
            alert("Đã xảy ra lỗi khi đăng ký khóa học.");
        }
    });
}


window.deleteStudent = async function(docId) {
    if (confirm("Bạn có chắc chắn muốn xóa đăng ký này?")) {
        try {
            await deleteDoc(doc(db, "students", docId));
        } catch (error) {
            console.error("Lỗi khi xóa: ", error);
        }
    }
}

showStudents();