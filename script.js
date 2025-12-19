// =====================
// AUTH & USER LOGIN
// =====================
let userLogin = JSON.parse(localStorage.getItem("userLogin"));

if (!userLogin) {
  window.location.href = "login.html";
}

// =====================
// DATA AKUN
// =====================
let dataAkun = JSON.parse(localStorage.getItem("dataAkun")) || [
  {
    username: "admin",
    password: "admin123",
    nama: "Administrator",
    role: "Admin",
    foto: ""
  }
];




// =====================
// ELEMENT MENU & PAGE
// =====================
const menuDashboard = document.getElementById("menu-dashboard");
const menuKunjungan = document.getElementById("menu-kunjungan");
const menuKegiatan  = document.getElementById("menu-kegiatan");
const menuMaster    = document.getElementById("menu-master");
const menuProfil    = document.getElementById("menu-profil");
const menuSaran = document.getElementById("menu-saran");

const pageDashboard = document.getElementById("page-dashboard");
const pageKunjungan = document.getElementById("page-kunjungan");
const pageKegiatan  = document.getElementById("page-kegiatan");
const pageMaster    = document.getElementById("page-master");
const pageProfil    = document.getElementById("page-profil");
const pageSaran = document.getElementById("page-saran");

// =====================
// SHOW PAGE
// =====================
function showPage(page) {
  [pageDashboard, pageKunjungan, pageKegiatan, pageMaster, pageProfil, pageSaran]
    .forEach(p => p && (p.style.display = "none"));

  page.style.display = "block";
}

// =====================
// MENU CLICK
// =====================
menuDashboard.onclick = e => {
  e.preventDefault();
  showPage(pageDashboard);
};

menuKunjungan.onclick = e => {
  e.preventDefault();
  showPage(pageKunjungan);
};

menuKegiatan.onclick = e => {
  e.preventDefault();
  showPage(pageKegiatan);
};

menuMaster.onclick = e => {
  e.preventDefault();
  if (userLogin.role !== "Admin") {
    alert("Akses hanya untuk Admin");
    return;
  }
  showPage(pageMaster);
};

menuProfil.onclick = e => {
  e.preventDefault();
  showPage(pageProfil);
  loadProfil();
};

menuSaran.onclick = e => {
  e.preventDefault();
  showPage(pageSaran);
};

showPage(pageDashboard);

function simpanAkun() {
  const username = akunUsername.value.trim();
  const nama = akunNama.value.trim();
  const password = akunPassword.value;
  const role = akunRole.value;

  if (!username || !nama || !password || !role) {
    alert("Lengkapi data akun!");
    return;
  }

  const sudahAda = dataAkun.some(a => a.username === username);
  if (sudahAda) {
    alert("Username sudah digunakan!");
    return;
  }

  dataAkun.push({
    username,
    password,
    nama,
    role,
    foto: ""
  });

  localStorage.setItem("dataAkun", JSON.stringify(dataAkun));
  renderAkun();
  alert("Akun karyawan berhasil dibuat!");
}




// =====================
// KUNJUNGAN
// =====================
let dataKunjungan = JSON.parse(localStorage.getItem("dataKunjungan")) || [];
let editKunjunganIndex = null;

function simpanKunjungan() {
  const tanggal = kunjunganTanggal.value;
  const mitra   = kunjunganMitra.value;
  const ket     = kunjunganKeterangan.value;

  if (!tanggal || !mitra || !ket) {
    alert("Lengkapi data!");
    return;
  }

  const obj = {
    tanggal,
    mitra,
    ket,
    createdBy: userLogin.username
  };

  if (editKunjunganIndex === null) {
    dataKunjungan.push(obj);
  } else {
    dataKunjungan[editKunjunganIndex] = obj;
    editKunjunganIndex = null;
  }

  localStorage.setItem("dataKunjungan", JSON.stringify(dataKunjungan));
  renderKunjungan();
  resetFormKunjungan();
}

function renderKunjungan() {
  tabelKunjungan.innerHTML = "";

  const dataTampil =
    userLogin.role === "Admin"
      ? dataKunjungan
      : dataKunjungan.filter(d => d.createdBy === userLogin.username);

  dataTampil.forEach((d, i) => {
    tabelKunjungan.innerHTML += `
      <tr>
        <td>${d.tanggal}</td>
        <td>${d.mitra}</td>
        <td>${d.ket}</td>
        <td>${d.createdBy}</td>
        <td>
          <button class="btn-icon btn-edit"
            onclick="editKunjungan(${i})"
            title="Edit">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>

          <button class="btn-icon btn-hapus"
            onclick="hapusKunjungan(${i})"
            title="Hapus">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `;
  });
}


function editKunjungan(i) {
  const d = dataKunjungan[i];
  kunjunganTanggal.value = d.tanggal;
  kunjunganMitra.value = d.mitra;
  kunjunganKeterangan.value = d.ket;
  editKunjunganIndex = i;
}

function hapusKunjungan(i) {
  if (confirm("Hapus data?")) {
    dataKunjungan.splice(i, 1);
    localStorage.setItem("dataKunjungan", JSON.stringify(dataKunjungan));
    renderKunjungan();
  }
}

function resetFormKunjungan() {
  kunjunganTanggal.value = "";
  kunjunganMitra.value = "";
  kunjunganKeterangan.value = "";
}

function toggleFormKunjungan() {
  const form = document.getElementById("formKunjungan");
  form.style.display = form.style.display === "none" ? "block" : "none";
}

// =====================
// KEGIATAN
// =====================
let dataKegiatan = JSON.parse(localStorage.getItem("dataKegiatan")) || [];
let editKegiatanIndex = null;


function simpanKegiatan() {
  const tanggal   = kegiatanTanggal.value;
  const judul     = kegiatanJudul.value;
  const deskripsi = kegiatanDeskripsi.value;

  if (!tanggal || !judul || !deskripsi) {
    alert("Lengkapi data kegiatan!");
    return;
  }

  const obj = {
    tanggal,
    judul,
    deskripsi,
    createdBy: userLogin.username
  };

  if (editKegiatanIndex === null) {
    dataKegiatan.push(obj);
  } else {
    dataKegiatan[editKegiatanIndex] = obj;
    editKegiatanIndex = null;
  }

  localStorage.setItem("dataKegiatan", JSON.stringify(dataKegiatan));
  renderKegiatan();
  resetFormKegiatan();
}



function renderKegiatan() {
  tabelKegiatan.innerHTML = "";

  const dataTampil =
    userLogin.role === "Admin"
      ? dataKegiatan
      : dataKegiatan.filter(d => d.createdBy === userLogin.username);

  dataTampil.forEach((d, i) => {
    tabelKegiatan.innerHTML += `
      <tr>
        <td>${d.tanggal}</td>
        <td>${d.judul}</td>
        <td>${d.deskripsi}</td>
        <td>${d.createdBy}</td>
        <td>
          <button class="btn-icon btn-edit" onclick="editKegiatan(${i})">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>

          <button class="btn-icon btn-hapus" onclick="hapusKegiatan(${i})">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `;
  });
}

 function editKegiatan(i) {
  const d = dataKegiatan[i];
  kegiatanTanggal.value = d.tanggal;
  kegiatanJudul.value = d.judul;
  kegiatanDeskripsi.value = d.deskripsi;
  editKegiatanIndex = i;
}

function hapusKegiatan(i) {
  if (confirm("Hapus kegiatan?")) {
    dataKegiatan.splice(i, 1);
    localStorage.setItem("dataKegiatan", JSON.stringify(dataKegiatan));
    renderKegiatan();
  }
}

function resetFormKegiatan() {
  kegiatanTanggal.value = "";
  kegiatanJudul.value = "";
  kegiatanDeskripsi.value = "";
}

function toggleFormKegiatan() {
  const form = document.getElementById("formKegiatan");
  form.style.display = form.style.display === "none" ? "block" : "none";
}

// =====================
// PROFIL
// =====================
if (userLogin) {
  headerNama.innerText = userLogin.nama;
  headerRole.innerText = userLogin.role;
  headerFoto.src = userLogin.foto || "img/profile.png";

  if (userLogin.role !== "Admin") {
    menuMaster.style.display = "none";
  }
}


fotoInput.onchange = () => {
  const file = fotoInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => fotoPreview.src = reader.result;
  reader.readAsDataURL(file);
};

function simpanProfil() {
  const namaBaru = profilNama.value.trim();
  const passBaru = profilPassword.value;

  const index = dataAkun.findIndex(
    a => a.username === userLogin.username
  );

  if (index === -1) return;

  dataAkun[index].nama = namaBaru;
  dataAkun[index].foto = fotoPreview.src;

  if (passBaru) dataAkun[index].password = passBaru;

  userLogin = { ...dataAkun[index] };

  localStorage.setItem("dataAkun", JSON.stringify(dataAkun));
  localStorage.setItem("userLogin", JSON.stringify(userLogin));

  headerNama.innerText = userLogin.nama;
  headerFoto.src = userLogin.foto || "img/profile.png";

  profilPassword.value = "";
  alert("Profil berhasil diperbarui!");
}

// =====================
// HEADER USER
// =====================
if (userLogin) {
  headerNama.innerText = userLogin.nama;
  headerFoto.src = userLogin.foto || "img/profile.png";

  if (userLogin.role !== "Admin") {
    menuMaster.style.display = "none";
  }
}

// =====================
// LOGOUT
// =====================
function logout() {
  localStorage.removeItem("userLogin");
  window.location.href = "login.html";
}

function bukaFormAkun() {
  const form = document.getElementById("formAkun");
  form.style.display = form.style.display === "none" ? "block" : "none";
}
let editAkunIndex = null;

function renderAkun() {
  const tabel = document.getElementById("tabelAkun");
  tabel.innerHTML = "";

  dataAkun.forEach((a, i) => {
    tabel.innerHTML += `
      <tr>
        <td>${a.username}</td>
        <td>${a.nama}</td>
        <td>${a.role}</td>
        <td>
          ${
            a.username === "admin"
              ? "-"
              : `
                <button class="btn-icon btn-edit"
                  onclick="editAkun(${i})"
                  title="Edit">
                  <i class="fa-solid fa-pen-to-square"></i>
                </button>

                <button class="btn-icon btn-hapus"
                  onclick="hapusAkun(${i})"
                  title="Hapus">
                  <i class="fa-solid fa-trash"></i>
                </button>
              `
          }
        </td>
      </tr>
    `;
  });
}

function editAkun(index) {
  const a = dataAkun[index];

  akunUsername.value = a.username;
  akunNama.value = a.nama;
  akunPassword.value = a.password;
  akunRole.value = a.role;

  akunUsername.disabled = true; // username gak boleh diganti
  editAkunIndex = index;

  document.getElementById("formAkun").style.display = "block";
}

function simpanAkun() {
  const username = akunUsername.value.trim();
  const nama = akunNama.value.trim();
  const password = akunPassword.value;
  const role = akunRole.value;

  if (!username || !nama || !password || !role) {
    alert("Lengkapi data akun!");
    return;
  }

  if (editAkunIndex === null) {
    // TAMBAH BARU
    const sudahAda = dataAkun.some(a => a.username === username);
    if (sudahAda) {
      alert("Username sudah digunakan!");
      return;
    }

    dataAkun.push({
      username,
      password,
      nama,
      role,
      foto: ""
    });
  } else {
    // EDIT
    dataAkun[editAkunIndex].nama = nama;
    dataAkun[editAkunIndex].password = password;
    dataAkun[editAkunIndex].role = role;
    editAkunIndex = null;
    akunUsername.disabled = false;
  }

  localStorage.setItem("dataAkun", JSON.stringify(dataAkun));
  renderAkun();
  resetFormAkun();
}

function hapusAkun(index) {
  if (confirm("Yakin hapus akun ini?")) {
    dataAkun.splice(index, 1);
    localStorage.setItem("dataAkun", JSON.stringify(dataAkun));
    renderAkun();
  }
}

function resetFormAkun() {
  akunUsername.value = "";
  akunNama.value = "";
  akunPassword.value = "";
  akunRole.value = "";
  akunUsername.disabled = false;
}

function showProfilFromHeader() {
  showPage(pageProfil);
  loadProfil();
}

function loadProfil() {
  profilUsername.value = userLogin.username;
  profilNama.value = userLogin.nama;
  profilPassword.value = "";
  fotoPreview.src = userLogin.foto || "img/profile.png";
}

let dataSaran = JSON.parse(localStorage.getItem("dataSaran")) || [];

function simpanSaran() {
  const isi = inputSaran.value.trim();

  if (!isi) {
    alert("Saran tidak boleh kosong!");
    return;
  }

  dataSaran.push({
    isi,
    createdBy: userLogin.username,
    tanggal: new Date().toLocaleDateString()
  });

  localStorage.setItem("dataSaran", JSON.stringify(dataSaran));
  inputSaran.value = "";

  alert("Saran berhasil disimpan!");
}

if (userLogin.role !== "Admin") {
  infoSaran.innerText = "Saran Anda akan dibaca oleh Admin";
} else {
  infoSaran.innerText = "Daftar saran dari seluruh user";
}



// INIT
renderKunjungan();
renderKegiatan();
renderAkun();
