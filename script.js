const form = document.querySelector("#form-tugas");
const input = document.querySelector("#input-tugas");
const pesan = document.querySelector("#pesan");
const daftar = document.querySelector("#daftar-tugas");
const kosong = document.querySelector("#kosong");

// get data dari localStorage
const ambilData = () => {
    try {
        const data = JSON.parse(localStorage.getItem("tugas"));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
};

// simpen data ke localStorage
let tugas = ambilData();

const simpanData = () => {
    localStorage.setItem("tugas", JSON.stringify(tugas));
};

// nampilin list data
const tampilkanTugas = () => {
    daftar.textContent = "";

    tugas.forEach((item) => {
        const li = document.createElement("li");
        if (item.selesai) {
            li.classList.add("selesai");
        }

        // update buat centang data atau nggak
        const centang = document.createElement("input");
        centang.type = "checkbox";
        centang.checked = item.selesai;
        centang.addEventListener("change", () => {
            item.selesai = centang.checked;
            simpanData();
            tampilkanTugas();
        });

        const teks = document.createElement("span");
        teks.textContent = item.teks;

        // delete data
        const tombolHapus = document.createElement("button");
        tombolHapus.type = "button";
        tombolHapus.className = "btn-hapus";
        tombolHapus.textContent = "Hapus";
        tombolHapus.addEventListener("click", () => {
            const konfirmasi = confirm("Yakin dek mau diapus?");
            
            if (konfirmasi) {
                tugas = tugas.filter((t) => t.id !== item.id);
                simpanData();
                tampilkanTugas();
            }
        });

        li.append(centang, teks, tombolHapus);
        daftar.appendChild(li);
    });

    // kondisi kalo data kosong
    kosong.style.display = tugas.length === 0 ? "block" : "none";
};

// create data
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const teks = input.value.trim();

    // validation
    if (teks === "") {
        pesan.textContent = "Tugas tidak boleh kosong!";
        input.focus();
        input.style.borderColor = "red";
        return;
    }

    pesan.textContent = "";

    tugas.push({
        id: Date.now(),
        teks: teks,
        selesai: false
    });

    simpanData();
    tampilkanTugas();

    input.value = "";
    input.focus();
});

// nampilin data pas pertama kali load
tampilkanTugas();