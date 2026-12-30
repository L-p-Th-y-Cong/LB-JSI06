// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, onSnapshot, doc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";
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

const adminStudentList = document.getElementById('adminStudentList');
const totalStudentsElement = document.getElementById('totalStudents');
const filterCourse = document.getElementById('filterCourse');
const filterSort = document.getElementById('filterSort');

let allStudentsData = []; 


onSnapshot(collection(db, "students"), (snapshot) => {
    allStudentsData = [];
    snapshot.forEach((docSnap) => {
        allStudentsData.push({
            id: docSnap.id,
            ...docSnap.data()
        });
    });


    renderTable();
});


function renderTable() {
    if (!adminStudentList) return;

    let filteredData = [...allStudentsData];
    const selectedCourse = filterCourse.value;
    const sortOrder = filterSort.value;


    if (selectedCourse !== "") {
        filteredData = filteredData.filter(student => student.course === selectedCourse);
    }


    filteredData.sort((a, b) => {
        const timeA = a.timestamp ? a.timestamp.toDate().getTime() : 0;
        const timeB = b.timestamp ? b.timestamp.toDate().getTime() : 0;

        if (sortOrder === "newest") {
            return timeB - timeA; 
        } else {
            return timeA - timeB; 
        }
    });

    if (totalStudentsElement) {
        totalStudentsElement.innerText = filteredData.length;
    }


    adminStudentList.innerHTML = ''; 

    if (filteredData.length === 0) {
        adminStudentList.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-muted">Không tìm thấy học viên phù hợp.</td></tr>';
        return;
    }

    let index = 1;
    filteredData.forEach((student) => {
        let dateString = "Gần đây";
        if (student.timestamp) {
            const dateObj = student.timestamp.toDate();
dateString = dateObj.toLocaleDateString('vi-VN') + " " + dateObj.toLocaleTimeString('vi-VN');
        }

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${index++}</td>
            <td class="fw-semibold">${student.name}</td>
            <td>${student.email}</td>
            <td><span class="badge bg-primary">${student.course}</span></td>
            <td>${dateString}</td>
            <td class="text-center">
                <button class="btn btn-sm btn-danger btn-delete" data-id="${student.id}">
                    <i class="bi bi-trash"></i> Xóa
                </button>
            </td>
        `;
        adminStudentList.appendChild(tr);
    });


    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const idToDelete = e.currentTarget.getAttribute('data-id');
            if(confirm("Bạn có chắc chắn muốn xóa học viên này?")) {
                try {
                    await deleteDoc(doc(db, "students", idToDelete));
                } catch (error) {
                    console.error("Lỗi khi xóa: ", error);
                }
            }
        });
    });
}

// Bắt sự kiện khi người dùng thay đổi bộ lọc hoặc cách sắp xếp
if (filterCourse) filterCourse.addEventListener('change', renderTable);
if (filterSort) filterSort.addEventListener('change', renderTable);
