
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// Fungsi menambahkan tugas
function tambahTugas() {
    const teksTugas = taskInput.value.trim();

    // Mengecek input kosong
    if (teksTugas === "") {
        alert("Tugas tidak boleh kosong!");
        return;
    }

    // Membuat elemen tugas
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = teksTugas;
    span.classList.add("task-text");

    // Menandai tugas selesai
    span.addEventListener("click", function() {
        li.classList.toggle("selesai");
    });

    // Membuat tombol hapus
    const hapusButton = document.createElement("button");
    hapusButton.textContent = "Hapus";
    hapusButton.classList.add("delete-button");

    hapusButton.addEventListener("click", function() {
        li.remove();
    });

    // Memasukkan elemen ke dalam daftar
    li.appendChild(span);
    li.appendChild(hapusButton);
    taskList.appendChild(li);

    // Mengosongkan input
    taskInput.value = "";
    taskInput.focus();
}

// Tombol tambah tugas
addButton.addEventListener("click", tambahTugas);

// Menambahkan tugas dengan tombol Enter
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        tambahTugas();
    }
});
