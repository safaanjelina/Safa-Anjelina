// Mengambil elemen form
const form = document.getElementById("contactForm");

// Mengambil input Nama, Email, dan Pesan
const nama = document.getElementById("nama");
const email = document.getElementById("email");
const pesan = document.getElementById("pesan");

// Mengambil tempat pesan error
const errorNama = document.getElementById("errorNama");
const errorEmail = document.getElementById("errorEmail");
const errorPesan = document.getElementById("errorPesan");

// Event saat form dikirim
form.addEventListener("submit", function(event) {

    // Mencegah halaman dimuat ulang
    event.preventDefault();

    // Menghapus pesan error sebelumnya
    errorNama.textContent = "";
    errorEmail.textContent = "";
    errorPesan.textContent = "";

    let valid = true;

    // Validasi Nama
    if (nama.value.trim() === "") {
        errorNama.textContent = "Nama tidak boleh kosong!";
        valid = false;
    }

    // Validasi Email
    if (email.value.trim() === "") {
        errorEmail.textContent = "Email tidak boleh kosong!";
        valid = false;
    } else if (!email.value.includes("@")) {
        errorEmail.textContent = "Email harus mengandung karakter @!";
        valid = false;
    }

    // Validasi Pesan
    if (pesan.value.trim() === "") {
        errorPesan.textContent = "Pesan tidak boleh kosong!";
        valid = false;
    } else if (pesan.value.trim().length < 10) {
        errorPesan.textContent = "Pesan minimal 10 karakter!";
        valid = false;
    }

    // Jika semua data valid
    if (valid) {
        alert("Pesan berhasil dikirim!");

        form.reset();

        errorNama.textContent = "";
        errorEmail.textContent = "";
        errorPesan.textContent = "";
    }
});

// Event tambahan saat pengguna mengubah Nama
nama.addEventListener("change", function() {
    if (nama.value.trim() !== "") {
        errorNama.textContent = "";
    }
});

// Event tambahan saat pengguna mengubah Email
email.addEventListener("change", function() {
    if (email.value.trim() === "") {
        errorEmail.textContent = "Email tidak boleh kosong!";
    } else if (!email.value.includes("@")) {
        errorEmail.textContent = "Email harus mengandung karakter @!";
    } else {
        errorEmail.textContent = "";
    }
});