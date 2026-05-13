// ======================== DATA ANGGOTA DEFAULT ========================
const defaultMembers = [
  {
    code: "26.01.001",
    name: "Agung Ubaidillah",
    gender: "L",
    division: "Badan Pengawas Harian",
    role: "Ketua Umum",
    isActive: true,
  },
  {
    code: "26.01.002",
    name: "Nalendra Maheswara",
    gender: "L",
    division: "Badan Pengawas Harian",
    role: "Wakil Ketua Umum",
    isActive: true,
  },
  {
    code: "26.01.003",
    name: "Tasya Amelia Putri",
    gender: "P",
    division: "Badan Pengawas Harian",
    role: "Sekretaris I",
    isActive: true,
  },
  {
    code: "26.01.004",
    name: "Lidya Febrianti",
    gender: "P",
    division: "Badan Pengawas Harian",
    role: "Sekretaris II",
    isActive: true,
  },
  {
    code: "26.01.005",
    name: "Nursiva Salsabila",
    gender: "P",
    division: "Badan Pengawas Harian",
    role: "Bendahara I",
    isActive: true,
  },
  {
    code: "26.01.006",
    name: "Fahri Maulana",
    gender: "L",
    division: "Badan Pengawas Harian",
    role: "Bendahara II",
    isActive: true,
  },
  {
    code: "26.02.001",
    name: "Moldi Trio Ringgo Hervavi",
    gender: "L",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Ketua Divisi",
    isActive: true,
  },
  {
    code: "26.02.002",
    name: "Tsany Lukmanul Hakim",
    gender: "L",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.02.003",
    name: "Ilyas Sahbi",
    gender: "L",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.02.004",
    name: "Galank",
    gender: "L",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.02.005",
    name: "Putri Dwi Rahayu",
    gender: "P",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.02.006",
    name: "Iim Indiyani",
    gender: "P",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.02.007",
    name: "Sarah",
    gender: "P",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.02.008",
    name: "Muhamad Abdul fatah cahya Putrawan",
    gender: "L",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.03.001",
    name: "Muhammad Fahri",
    gender: "L",
    division: "Divisi Hubungan Masyarakat",
    role: "Plt. Ketua Umum",
    isActive: true,
  },
  {
    code: "26.03.002",
    name: "Yoga Ady Lesmana",
    gender: "L",
    division: "Divisi Hubungan Masyarakat",
    role: "Ketua Divisi Humas",
    isActive: true,
  },
  {
    code: "26.03.003",
    name: "M Yasin",
    gender: "L",
    division: "Divisi Hubungan Masyarakat",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.03.004",
    name: "Abdullah Fardani",
    gender: "L",
    division: "Divisi Hubungan Masyarakat",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.03.005",
    name: "Bhita Andini",
    gender: "P",
    division: "Divisi Hubungan Masyarakat",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.03.006",
    name: "Aliend Nur Zahra",
    gender: "P",
    division: "Divisi Hubungan Masyarakat",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.03.007",
    name: "Wiji Astuti",
    gender: "P",
    division: "Divisi Hubungan Masyarakat",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.03.008",
    name: "Rizkia Meliani Safitri",
    gender: "P",
    division: "Divisi Hubungan Masyarakat",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.03.009",
    name: "Faiz Rahardika Chandra",
    gender: "L",
    division: "Divisi Hubungan Masyarakat",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.04.001",
    name: "Akhmad Fauzi Hanafi",
    gender: "L",
    division: "Divisi Peringatan Hari Besar Islam",
    role: "Ketua Divisi",
    isActive: true,
  },
  {
    code: "26.04.002",
    name: "Rizky Pratama",
    gender: "L",
    division: "Divisi Peringatan Hari Besar Islam",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.04.003",
    name: "Baats Jauhari",
    gender: "L",
    division: "Divisi Peringatan Hari Besar Islam",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.04.004",
    name: "Reza Firman Maulana",
    gender: "L",
    division: "Divisi Peringatan Hari Besar Islam",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.04.005",
    name: "Wafiq Azizah",
    gender: "P",
    division: "Divisi Peringatan Hari Besar Islam",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.04.006",
    name: "Siska Komalasari",
    gender: "P",
    division: "Divisi Peringatan Hari Besar Islam",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.04.007",
    name: "Arya Agung Fadilah",
    gender: "L",
    division: "Divisi Peringatan Hari Besar Islam",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.05.001",
    name: "Dwi Fathi Malika Lubna",
    gender: "P",
    division: "Divisi Pengembangan SDM",
    role: "Ketua Divisi",
    isActive: true,
  },
  {
    code: "26.05.002",
    name: "Zahwa Andiyah Putri",
    gender: "P",
    division: "Divisi Pengembangan SDM",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.05.003",
    name: "Anisa Ramadhani",
    gender: "P",
    division: "Divisi Pengembangan SDM",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.05.004",
    name: "Aisyah Fitriani",
    gender: "P",
    division: "Divisi Pengembangan SDM",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.05.005",
    name: "Danis Fahrudin",
    gender: "L",
    division: "Divisi Pengembangan SDM",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.05.006",
    name: "Habib Maulana Azizi",
    gender: "L",
    division: "Divisi Pengembangan SDM",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.05.007",
    name: "Faturrochman",
    gender: "L",
    division: "Divisi Pengembangan SDM",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.05.008",
    name: "Agung Saputra",
    gender: "L",
    division: "Divisi Pengembangan SDM",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.06.001",
    name: "Chindy Kharisya Putri",
    gender: "P",
    division: "Divisi Kesekretariatan",
    role: "Ketua Divisi",
    isActive: true,
  },
  {
    code: "26.06.002",
    name: "Siti Aisyah",
    gender: "P",
    division: "Divisi Kesekretariatan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.06.003",
    name: "Ranti Puspita Sari",
    gender: "P",
    division: "Divisi Kesekretariatan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.06.004",
    name: "Kareena",
    gender: "P",
    division: "Divisi Kesekretariatan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.06.005",
    name: "Faqih Guntur Samudra",
    gender: "L",
    division: "Divisi Kesekretariatan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.06.006",
    name: "Rayhan Satriawan",
    gender: "L",
    division: "Divisi Kesekretariatan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.06.007",
    name: "Ikhwan Nurfadilah",
    gender: "L",
    division: "Divisi Kesekretariatan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.06.008",
    name: "Aditya Saputra",
    gender: "L",
    division: "Divisi Kesekretariatan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.07.001",
    name: "Daffina Hardiyanti Putri",
    gender: "P",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Ketua Divisi",
    isActive: true,
  },
  {
    code: "26.07.002",
    name: "Caskia Dwi Pratiwi",
    gender: "P",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.07.003",
    name: "Hafizzah",
    gender: "P",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.07.004",
    name: "Laila Mukarromah",
    gender: "P",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.07.005",
    name: "Hikaru Rian Putra",
    gender: "L",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.07.006",
    name: "Rizky Akbar",
    gender: "L",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.07.007",
    name: "Fazril Januar",
    gender: "L",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.07.008",
    name: "Rizky Arya Widani",
    gender: "L",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.08.001",
    name: "Dedi Juwanto",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.002",
    name: "Salwa Revtiani",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.003",
    name: "Tuti Apriyani",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.004",
    name: "Indana Zulfa",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.005",
    name: "Sariati Nurfadilah",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.006",
    name: "Rafa Reita",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.007",
    name: "Maryatul Qibitiyah",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.008",
    name: "Rayhan Nadi Agung Wijaya",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.009",
    name: "Dinar Hamzah Azzayat",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.010",
    name: "Sarinih",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.011",
    name: "Linda Permata",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.012",
    name: "Fathan Abid Hafizh",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.013",
    name: "Muhammad Rizky",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.014",
    name: "Mawar",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.015",
    name: "Nazwa Aulia Rahmania Ruhli Syahputri",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.016",
    name: "Izza Jazirah",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.017",
    name: "Gally Cahya Putrawan",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.018",
    name: "M Soni Arsadi",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.019",
    name: "Devita Agustin",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.020",
    name: "M Syuja Aqil",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.021",
    name: "Putri Nabila",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.022",
    name: "Farid Alita",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.023",
    name: "Gadis Apriyani",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.024",
    name: "Putri Nirmala",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.025",
    name: "M Arif Hidayat",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.026",
    name: "Yovanda Alfa Reza",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.027",
    name: "Siti Hajizah",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.028",
    name: "Abdurachman Iskandar",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.029",
    name: "Angga Brhamntyo",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.030",
    name: "Rifqi Maulana",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.031",
    name: "Rizky Hardiansyah",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.032",
    name: "Adi Wibowo",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.033",
    name: "Rafiq Wahid Alifudin",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
];

// ======================== KONSTANTA ========================
const IURAN = 2000;
const TANGGAL_MULAI = new Date(2026, 4, 8);

// ======================== VARIABEL ========================
let members = [],
  transactions = [],
  payments = [],
  chart = null,
  selectedMember = null,
  currentFilter = { start: null, end: null, sort: "date-desc" };
let isProcessingPayment = false; // Flag untuk menghindari double processing

// ======================== MIGRASI DATA LAMA OTOMATIS (TANPA MENGHAPUS DATA LAMA) ========================
function migrateOldData() {
  // Cek apakah sudah ada data di storage baru
  if (localStorage.getItem("irmanufa_final")) {
    return false; // Sudah ada data baru, tidak perlu migrasi
  }

  console.log("🔍 Mencari data lama untuk migrasi...");

  // Daftar semua kemungkinan key lama
  const oldMemberKeys = [
    "irmanufa_members",
    "irmanufa_members_v4",
    "irmanufa_members_v5",
    "irmanufa_members_v6",
    "irmanufa_members_final",
  ];
  const oldTransactionKeys = [
    "irmanufa_transactions",
    "irmanufa_transactions_v4",
    "irmanufa_transactions_v5",
    "irmanufa_transactions_v6",
    "irmanufa_transactions_final",
  ];
  const oldPaymentKeys = [
    "irmanufa_payments",
    "irmanufa_payments_v4",
    "irmanufa_payments_v5",
    "irmanufa_payments_v6",
    "irmanufa_payments_final",
  ];

  let migratedMembers = null,
    migratedTransactions = null,
    migratedPayments = null;

  // Cari data anggota
  for (const key of oldMemberKeys) {
    const data = localStorage.getItem(key);
    if (data) {
      try {
        migratedMembers = JSON.parse(data);
        console.log(
          `✅ Anggota ditemukan di: ${key} (${migratedMembers.length} data)`,
        );
        break;
      } catch (e) {}
    }
  }

  // Cari data transaksi
  for (const key of oldTransactionKeys) {
    const data = localStorage.getItem(key);
    if (data) {
      try {
        migratedTransactions = JSON.parse(data);
        console.log(
          `✅ Transaksi ditemukan di: ${key} (${migratedTransactions.length} data)`,
        );
        break;
      } catch (e) {}
    }
  }

  // Cari data pembayaran
  for (const key of oldPaymentKeys) {
    const data = localStorage.getItem(key);
    if (data) {
      try {
        migratedPayments = JSON.parse(data);
        console.log(
          `✅ Pembayaran ditemukan di: ${key} (${migratedPayments.length} data)`,
        );
        break;
      } catch (e) {}
    }
  }

  // Proses migrasi
  if (migratedMembers) {
    members = migratedMembers.map((m) => ({
      ...m,
      isActive:
        m.isActive !== undefined ? m.isActive : m.division !== "Anggota Pasif",
    }));
  } else {
    members = JSON.parse(JSON.stringify(defaultMembers));
  }

  if (migratedTransactions) {
    transactions = migratedTransactions;
  } else {
    transactions = [];
  }

  if (migratedPayments) {
    payments = migratedPayments;
  } else {
    payments = [];
  }

  // Simpan ke storage baru (data lama tetap utuh di storage lamanya)
  localStorage.setItem("irmanufa_final", JSON.stringify(members));
  localStorage.setItem("irmanufa_trans_final", JSON.stringify(transactions));
  localStorage.setItem("irmanufa_pay_final", JSON.stringify(payments));

  console.log("✅ Migrasi selesai! Data lama tetap tersimpan.");
  return true;
}

function loadData() {
  // Coba ambil dari storage VERSI BARU dulu
  let savedMembers = localStorage.getItem("irmanufa_final");
  let savedTransactions = localStorage.getItem("irmanufa_trans_final");
  let savedPayments = localStorage.getItem("irmanufa_pay_final");

  if (savedMembers && savedTransactions && savedPayments) {
    // Data versi baru ada
    members = JSON.parse(savedMembers);
    transactions = JSON.parse(savedTransactions);
    payments = JSON.parse(savedPayments);
    console.log("📦 Memuat data dari storage baru");
  } else {
    // Tidak ada data versi baru, lakukan migrasi
    migrateOldData();
    savedMembers = localStorage.getItem("irmanufa_final");
    savedTransactions = localStorage.getItem("irmanufa_trans_final");
    savedPayments = localStorage.getItem("irmanufa_pay_final");
    if (savedMembers) members = JSON.parse(savedMembers);
    if (savedTransactions) transactions = JSON.parse(savedTransactions);
    if (savedPayments) payments = JSON.parse(savedPayments);
  }

  // Pastikan semua anggota punya isActive
  members.forEach((m) => {
    if (m.isActive === undefined) m.isActive = m.division !== "Anggota Pasif";
  });

  console.log(
    `📊 Data loaded: ${members.length} anggota, ${transactions.length} transaksi, ${payments.length} pembayaran`,
  );
}

function saveAll() {
  localStorage.setItem("irmanufa_final", JSON.stringify(members));
  localStorage.setItem("irmanufa_trans_final", JSON.stringify(transactions));
  localStorage.setItem("irmanufa_pay_final", JSON.stringify(payments));
  console.log("💾 Data saved ke storage");
}

function resetAll() {
  members = JSON.parse(JSON.stringify(defaultMembers));
  transactions = [];
  payments = [];
  saveAll();
  fullRefresh();
  toast("Semua data direset!", "info");
}

// ======================== HELPER ========================
function rp(amount) {
  return "Rp " + (amount || 0).toLocaleString("id-ID");
}
function now() {
  return new Date().toISOString().slice(0, 19).replace("T", " ");
}
function today() {
  return new Date().toISOString().slice(0, 10);
}
function isActive(m) {
  return m && m.isActive === true;
}
function isArrearsActive() {
  return new Date() >= TANGGAL_MULAI;
}

function getWeekNumber(d) {
  const date = new Date(d),
    year = date.getFullYear(),
    firstJan = new Date(year, 0, 1);
  return Math.ceil(((date - firstJan) / 86400000 + firstJan.getDay() + 1) / 7);
}

function getPassedWeeks() {
  const todayDate = new Date(),
    weeks = [];
  let current = new Date(TANGGAL_MULAI);
  while (current < todayDate) {
    weeks.push({
      date: new Date(current),
      week: getWeekNumber(current),
      year: current.getFullYear(),
    });
    current.setDate(current.getDate() + 7);
  }
  return weeks;
}

function calculateArrears(code) {
  const member = members.find((m) => m.code === code);
  if (!member || !isActive(member) || !isArrearsActive())
    return { total: 0, weeks: 0, paid: true, recommend: IURAN };

  const paidMap = new Map();
  payments
    .filter((p) => p.memberCode === code && new Date(p.date) >= TANGGAL_MULAI)
    .forEach((p) => {
      const key = `${new Date(p.date).getFullYear()}-W${getWeekNumber(p.date)}`;
      paidMap.set(key, (paidMap.get(key) || 0) + p.amount);
    });

  let total = 0,
    count = 0;
  getPassedWeeks().forEach((w) => {
    const paid = paidMap.get(`${w.year}-W${w.week}`) || 0;
    if (paid < IURAN) {
      count++;
      total += IURAN - paid;
    }
  });
  return { total, weeks: count, paid: total === 0, recommend: total + IURAN };
}

function getAllStatus() {
  return members.map((m) => ({
    ...m,
    ...calculateArrears(m.code),
    isActive: isActive(m),
  }));
}
function totalIncome() {
  return transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);
}
function totalExpense() {
  return transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);
}
function totalArrears() {
  return isArrearsActive()
    ? getAllStatus()
        .filter((m) => m.isActive)
        .reduce((s, m) => s + m.total, 0)
    : 0;
}
function arrearsCount() {
  return isArrearsActive()
    ? getAllStatus().filter((m) => m.isActive && m.total > 0).length
    : 0;
}
function avgArrears() {
  const a = getAllStatus().filter((m) => m.isActive && m.total > 0);
  return a.length ? a.reduce((s, m) => s + m.total, 0) / a.length : 0;
}
function activePayers() {
  return new Set(
    payments
      .filter((p) => isActive(members.find((m) => m.code === p.memberCode)))
      .map((p) => p.memberCode),
  ).size;
}

// ======================== PROSES PEMBAYARAN ========================
function processPayment(code, amount, note = "") {
  if (isProcessingPayment) return false;
  isProcessingPayment = true;

  try {
    const member = members.find((m) => m.code === code);
    if (!member) return false;

    const dt = now();
    const curr = calculateArrears(code);
    let txt = "";

    if (isArrearsActive() && isActive(member)) {
      const remain = curr.total - amount;
      if (curr.total > 0) {
        if (remain > 0)
          txt = ` (sisa tunggakan ${rp(remain)} - ${Math.ceil(remain / IURAN)} minggu)`;
        else if (remain === 0) txt = ` (LUNAS semua tunggakan!)`;
        else txt = ` (kelebihan ${rp(Math.abs(remain))})`;
      }
    }

    payments.push({ id: Date.now(), memberCode: code, amount, date: dt, note });
    transactions.push({
      id: Date.now() + Math.random(),
      type: "income",
      amount,
      description: `${member.name} bayar ${rp(amount)}${txt}`,
      date: dt,
      memberCode: code,
    });

    saveAll();
    console.log(`✅ Pembayaran ${member.name} - Rp${amount} berhasil diproses`);

    return true;
  } finally {
    isProcessingPayment = false;
  }
}

// ======================== NOTIFIKASI ========================
function toast(msg, type = "success") {
  const c = document.getElementById("toastNotification");
  if (!c) return;
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  t.innerHTML = `${type === "success" ? '<i class="fas fa-check-circle"></i>' : type === "error" ? '<i class="fas fa-exclamation-circle"></i>' : '<i class="fas fa-info-circle"></i>'}<span>${msg}</span>`;
  c.appendChild(t);
  setTimeout(() => {
    t.style.animation = "slideOutToast 0.3s forwards";
    setTimeout(() => t.remove(), 300);
  }, 3000);
}

function confirmDialog(title, msg, onConfirm, onCancel = null) {
  const modal = document.getElementById("notificationModal");
  document.getElementById("notificationTitle").innerText = title;
  document.getElementById("notificationMessage").innerText = msg;
  modal.classList.add("show");
  const confirm = () => {
    modal.classList.remove("show");
    confirmBtn.removeEventListener("click", confirm);
    cancelBtn.removeEventListener("click", cancel);
    if (onConfirm) onConfirm();
  };
  const cancel = () => {
    modal.classList.remove("show");
    confirmBtn.removeEventListener("click", confirm);
    cancelBtn.removeEventListener("click", cancel);
    if (onCancel) onCancel();
  };
  const confirmBtn = document.getElementById("notificationConfirm");
  const cancelBtn = document.getElementById("notificationCancel");
  confirmBtn.addEventListener("click", confirm);
  cancelBtn.addEventListener("click", cancel);
}

// ======================== DASHBOARD ========================
function getMonthSum() {
  const ym = new Date().toISOString().slice(0, 7);
  const mt = transactions.filter((t) => t.date.startsWith(ym));
  return {
    inc: mt
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0),
    exp: mt
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0),
  };
}
function getMostCompliant() {
  if (!payments.length) return { name: "-", count: 0 };
  const map = new Map();
  payments.forEach((p) =>
    map.set(p.memberCode, (map.get(p.memberCode) || 0) + 1),
  );
  let max = null,
    maxC = 0;
  for (let [c, cnt] of map)
    if (cnt > maxC) {
      maxC = cnt;
      max = c;
    }
  const m = members.find((m) => m.code === max);
  return { name: m ? m.name : "-", count: maxC };
}

function updateDashboard() {
  document.getElementById("totalIncome").innerText = rp(totalIncome());
  document.getElementById("totalExpense").innerText = rp(totalExpense());
  document.getElementById("activeCount").innerText = activePayers();
  const top = getMostCompliant();
  document.getElementById("topMemberName").innerHTML =
    top.name.length > 20 ? top.name.slice(0, 18) + "..." : top.name;
  document.getElementById("topMemberCount").innerText = top.count
    ? `${top.count}x bayar`
    : "";
  const ms = getMonthSum();
  document.getElementById("monthIncome").innerText = rp(ms.inc);
  document.getElementById("monthExpense").innerText = rp(ms.exp);
  document.getElementById("monthBalance").innerText = rp(ms.inc - ms.exp);
  document.getElementById("totalArrears").innerText = rp(totalArrears());
  document.getElementById("membersWithArrears").innerText = arrearsCount();
  document.getElementById("avgArrears").innerText = rp(avgArrears());
  const weeks = getPassedWeeks().length;
  document.getElementById("totalWeeks").innerText = weeks + " minggu";
  const target = weeks * IURAN * members.filter((m) => isActive(m)).length;
  document.getElementById("targetMonthly").innerText = rp(target);
  const compliance =
    target > 0 ? Math.round((totalIncome() / target) * 100) : 0;
  document.getElementById("complianceRate").innerText = compliance + "%";
  const payCount = new Map();
  payments.forEach((p) =>
    payCount.set(p.memberCode, (payCount.get(p.memberCode) || 0) + 1),
  );
  let best = null,
    bestC = 0;
  for (let [c, cnt] of payCount)
    if (cnt > bestC) {
      bestC = cnt;
      best = c;
    }
  const bestMember = members.find((m) => m.code === best);
  document.getElementById("bestMember").innerText = bestMember
    ? bestMember.name
    : "-";
  updateChart();
}

function updateChart() {
  const data = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const ds = d.toISOString().slice(0, 10);
    data.push({
      day: ds.slice(5),
      inc: transactions
        .filter((t) => t.type === "income" && t.date.startsWith(ds))
        .reduce((s, t) => s + t.amount, 0),
      exp: transactions
        .filter((t) => t.type === "expense" && t.date.startsWith(ds))
        .reduce((s, t) => s + t.amount, 0),
    });
  }
  const ctx = document.getElementById("trendChart").getContext("2d");
  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: data.map((d) => d.day),
      datasets: [
        {
          label: "Pemasukan",
          data: data.map((d) => d.inc),
          borderColor: "#16a34a",
          backgroundColor: "rgba(22,163,74,0.1)",
          tension: 0.3,
          fill: true,
          pointRadius: 4,
        },
        {
          label: "Pengeluaran",
          data: data.map((d) => d.exp),
          borderColor: "#dc2626",
          backgroundColor: "rgba(220,38,38,0.1)",
          tension: 0.3,
          fill: true,
          pointRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { position: "top" },
        tooltip: {
          callbacks: { label: (ctx) => ctx.dataset.label + ": " + rp(ctx.raw) },
        },
      },
      scales: {
        y: { ticks: { callback: (v) => "Rp " + v.toLocaleString("id-ID") } },
      },
    },
  });
}

// ======================== RENDER MEMBER LIST ========================
function renderMemberList() {
  const search =
    document.getElementById("searchInput")?.value.toLowerCase() || "";
  const division = document.getElementById("divisionSelect")?.value || "";
  let filtered = members.filter(
    (m) =>
      (m.name.toLowerCase().includes(search) ||
        m.code.toLowerCase().includes(search) ||
        (m.division || "").toLowerCase().includes(search)) &&
      (!division || m.division === division),
  );
  const container = document.getElementById("memberList");
  if (!container) return;
  if (!filtered.length) {
    container.innerHTML =
      '<div style="text-align:center;padding:40px">Tidak ada anggota</div>';
    return;
  }
  const active = isArrearsActive();
  container.innerHTML = filtered
    .map((m) => {
      const activeMem = isActive(m),
        ar = calculateArrears(m.code),
        has = active && activeMem && ar.total > 0;
      let badge = "",
        info = "";
      if (!activeMem) {
        badge =
          '<span style="background:#9ca3af;color:white;padding:4px 10px;border-radius:20px;font-size:11px"><i class="fas fa-bed"></i> Pasif</span>';
        info =
          '<small style="color:#6b7280">Anggota pasif - tidak dihitung tunggakan</small>';
      } else if (!active) {
        badge =
          '<span style="background:#dbeafe;color:#2563eb;padding:4px 10px;border-radius:20px;font-size:11px"><i class="fas fa-hourglass-half"></i> Tenggang</span>';
        info = '<small style="color:#2563eb">Masa tenggang</small>';
      } else if (has) {
        badge = `<span style="background:#fee2e2;color:#dc2626;padding:4px 10px;border-radius:20px;font-size:11px"><i class="fas fa-exclamation-triangle"></i> Tunggak ${rp(ar.total)} (${ar.weeks} minggu)</span>`;
        info = `<small style="color:#dc2626">Rekomendasi: ${rp(ar.recommend)} (tunggakan + minggu ini)</small>`;
      } else {
        badge =
          '<span style="background:#dcfce7;color:#16a34a;padding:4px 10px;border-radius:20px;font-size:11px"><i class="fas fa-check-circle"></i> Lunas</span>';
        info = '<small style="color:#16a34a">Sudah lunas</small>';
      }
      return `<div class="member-item" data-member-code="${m.code}"><div class="member-info" style="flex:1"><div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px"><strong>${m.name}</strong> <span style="color:#2563eb">(${m.code})</span> ${badge}</div><small>${m.division || "Divisi"} - ${m.role || "Anggota"}</small><br>${info}</div><div style="display:flex;gap:8px;flex-wrap:wrap">${activeMem ? `<button class="btn-pay" data-code="${m.code}" data-amount="2000">Rp2.000</button><button class="btn-pay-custom" data-code="${m.code}">Lain</button>` : ""}${has ? `<button class="btn-pay-arrears" data-code="${m.code}" data-amount="${ar.recommend}">Bayar Semua</button>` : ""}${!activeMem ? `<button class="btn-activate" data-code="${m.code}">Aktifkan</button>` : `<button class="btn-deactivate" data-code="${m.code}">Nonaktifkan</button>`}</div></div>`;
    })
    .join("");

  // Hapus semua event listener lama dengan cara clone & replace? Tidak, kita re-attach
  attachMemberListEvents();
}

function attachMemberListEvents() {
  // Tombol bayar 2000
  document.querySelectorAll(".btn-pay").forEach((b) => {
    b.removeEventListener("click", handlePayClick);
    b.addEventListener("click", handlePayClick);
  });

  // Tombol bayar custom
  document.querySelectorAll(".btn-pay-custom").forEach((b) => {
    b.removeEventListener("click", handleCustomClick);
    b.addEventListener("click", handleCustomClick);
  });

  // Tombol bayar semua tunggakan
  document.querySelectorAll(".btn-pay-arrears").forEach((b) => {
    b.removeEventListener("click", handleArrearsClick);
    b.addEventListener("click", handleArrearsClick);
  });

  // Tombol aktifkan
  document.querySelectorAll(".btn-activate").forEach((b) => {
    b.removeEventListener("click", handleActivateClick);
    b.addEventListener("click", handleActivateClick);
  });

  // Tombol nonaktifkan
  document.querySelectorAll(".btn-deactivate").forEach((b) => {
    b.removeEventListener("click", handleDeactivateClick);
    b.addEventListener("click", handleDeactivateClick);
  });
}

function handlePayClick(e) {
  e.stopPropagation();
  const btn = e.currentTarget;
  const amt = parseInt(btn.dataset.amount);
  const code = btn.dataset.code;
  const member = members.find((x) => x.code === code);
  if (member) {
    confirmDialog(
      "Konfirmasi",
      `Bayar ${rp(amt)} untuk ${member.name}?`,
      () => {
        processPayment(code, amt, "");
        fullRefresh();
        toast(`${member.name} berhasil bayar ${rp(amt)}!`);
      },
    );
  }
}

function handleCustomClick(e) {
  e.stopPropagation();
  const btn = e.currentTarget;
  openPaymentModal(btn.dataset.code);
}

function handleArrearsClick(e) {
  e.stopPropagation();
  const btn = e.currentTarget;
  const amt = parseInt(btn.dataset.amount);
  const code = btn.dataset.code;
  const member = members.find((x) => x.code === code);
  if (member) {
    confirmDialog(
      "Bayar Tunggakan",
      `Bayar lunas ${member.name} sebesar ${rp(amt)}?`,
      () => {
        processPayment(code, amt, "Lunas tunggakan");
        fullRefresh();
        toast(`${member.name} lunas!`);
      },
    );
  }
}

function handleActivateClick(e) {
  e.stopPropagation();
  const btn = e.currentTarget;
  const code = btn.dataset.code;
  const member = members.find((x) => x.code === code);
  if (member) {
    confirmDialog("Aktifkan", `Aktifkan ${member.name}?`, () => {
      member.isActive = true;
      member.division = "Divisi Aktif";
      member.role = "Anggota Aktif";
      saveAll();
      fullRefresh();
      toast(`${member.name} diaktifkan!`);
    });
  }
}

function handleDeactivateClick(e) {
  e.stopPropagation();
  const btn = e.currentTarget;
  const code = btn.dataset.code;
  const member = members.find((x) => x.code === code);
  if (member) {
    confirmDialog("Nonaktifkan", `Nonaktifkan ${member.name}?`, () => {
      member.isActive = false;
      member.division = "Anggota Pasif";
      member.role = "Anggota Pasif";
      saveAll();
      fullRefresh();
      toast(`${member.name} dinonaktifkan!`);
    });
  }
}

function openPaymentModal(code) {
  selectedMember = code;
  const mem = members.find((x) => x.code === code),
    ar = calculateArrears(code),
    active = isArrearsActive(),
    activeMem = isActive(mem);
  document.getElementById("customPaymentModal").style.display = "flex";
  document.getElementById("customAmount").value = "";
  document.getElementById("paymentNote").value = "";
  const desc = document.getElementById("paymentModalDesc");
  if (desc) {
    if (!activeMem)
      desc.innerHTML = `<div style="background:#e5e7eb;padding:10px;border-radius:12px"><i class="fas fa-bed"></i> Anggota Pasif</div>`;
    else if (!active)
      desc.innerHTML = `<div style="background:#dbeafe;padding:10px;border-radius:12px"><i class="fas fa-hourglass-half"></i> Masa Tenggang</div>`;
    else if (ar.total > 0)
      desc.innerHTML = `<div style="background:#fee2e2;padding:10px;border-radius:12px"><i class="fas fa-exclamation-triangle"></i> Tunggakan ${rp(ar.total)} (${ar.weeks} minggu)<br><small>Rekomendasi: ${rp(ar.recommend)}</small></div>`;
    else desc.innerHTML = "";
    desc.style.display = activeMem
      ? ar.total > 0 || !active
        ? "block"
        : "none"
      : "block";
  }
}

function closePaymentModal() {
  document.getElementById("customPaymentModal").style.display = "none";
  selectedMember = null;
}
function processCustomPayment() {
  if (!selectedMember) return;
  const amt = parseInt(document.getElementById("customAmount").value);
  if (!amt || isNaN(amt) || amt <= 0) {
    toast("Masukkan nominal valid!", "error");
    return;
  }
  const mem = members.find((x) => x.code === selectedMember);
  if (mem) {
    processPayment(
      selectedMember,
      amt,
      document.getElementById("paymentNote").value,
    );
    closePaymentModal();
    fullRefresh();
    toast(`${mem.name} berhasil bayar ${rp(amt)}!`);
  }
}

// ======================== CRUD ========================
function renderMembersCrud() {
  const c = document.getElementById("membersList");
  if (!c) return;
  if (!members.length) {
    c.innerHTML =
      '<div style="text-align:center;padding:40px">Belum ada anggota</div>';
    return;
  }
  const stats = getAllStatus(),
    active = isArrearsActive();
  c.innerHTML = stats
    .map(
      (m) =>
        `<div class="crud-item" data-member-code="${m.code}"><div><strong>${m.name}</strong><br><small style="color:#2563eb">${m.code}</small><br><small>${m.division || "Divisi"} - ${m.role || "Anggota"}</small>${!m.isActive ? '<br><small style="color:#6b7280"><i class="fas fa-bed"></i> Anggota Pasif</small>' : !active ? '<br><small style="color:#2563eb"><i class="fas fa-hourglass-half"></i> Masa Tenggang</small>' : !m.paid ? `<br><small style="color:#dc2626"><i class="fas fa-exclamation-triangle"></i> Tunggak: ${rp(m.total)} (${m.weeks} minggu)</small>` : '<br><small style="color:#16a34a"><i class="fas fa-check"></i> Lunas</small>'}</div><div><button class="btn-edit" data-code="${m.code}">Edit</button><button class="btn-delete" data-code="${m.code}">Hapus</button>${!m.isActive ? `<button class="btn-activate-crud" data-code="${m.code}">Aktifkan</button>` : `<button class="btn-deactivate-crud" data-code="${m.code}">Nonaktifkan</button>`}</div></div>`,
    )
    .join("");

  document
    .querySelectorAll(".btn-edit")
    .forEach((b) =>
      b.addEventListener("click", () => openEditModal(b.dataset.code)),
    );
  document
    .querySelectorAll(".btn-delete")
    .forEach((b) =>
      b.addEventListener("click", () => deleteMember(b.dataset.code)),
    );
  document.querySelectorAll(".btn-activate-crud").forEach((b) =>
    b.addEventListener("click", () => {
      const mem = members.find((x) => x.code === b.dataset.code);
      if (mem)
        confirmDialog("Aktifkan", `Aktifkan ${mem.name}?`, () => {
          mem.isActive = true;
          mem.division = "Divisi Aktif";
          mem.role = "Anggota Aktif";
          saveAll();
          fullRefresh();
          toast(`${mem.name} diaktifkan!`);
        });
    }),
  );
  document.querySelectorAll(".btn-deactivate-crud").forEach((b) =>
    b.addEventListener("click", () => {
      const mem = members.find((x) => x.code === b.dataset.code);
      if (mem)
        confirmDialog("Nonaktifkan", `Nonaktifkan ${mem.name}?`, () => {
          mem.isActive = false;
          mem.division = "Anggota Pasif";
          mem.role = "Anggota Pasif";
          saveAll();
          fullRefresh();
          toast(`${mem.name} dinonaktifkan!`);
        });
    }),
  );
}

function generateCode() {
  let max = 0;
  members.forEach((m) => {
    const n = parseInt(m.code.split(".")[2]);
    if (n > max) max = n;
  });
  return `26.08.${String(max + 1).padStart(3, "0")}`;
}
function openAddModal() {
  document.getElementById("modalTitle").innerText = "Tambah Anggota";
  document.getElementById("editCode").value = "";
  document.getElementById("memberName").value = "";
  document.getElementById("memberGender").value = "L";
  document.getElementById("memberDivision").value = "";
  document.getElementById("memberRole").value = "";
  document.getElementById("memberModal").style.display = "flex";
}
function openEditModal(code) {
  const m = members.find((x) => x.code === code);
  if (m) {
    document.getElementById("modalTitle").innerText = "Edit Anggota";
    document.getElementById("editCode").value = m.code;
    document.getElementById("memberName").value = m.name;
    document.getElementById("memberGender").value = m.gender;
    document.getElementById("memberDivision").value = m.division;
    document.getElementById("memberRole").value = m.role || "";
    document.getElementById("memberModal").style.display = "flex";
  }
}
function deleteMember(code) {
  confirmDialog("Hapus Anggota", "Yakin ingin menghapus anggota ini?", () => {
    members = members.filter((m) => m.code !== code);
    saveAll();
    fullRefresh();
    toast("Anggota dihapus!");
  });
}
function setupMemberForm() {
  document.getElementById("memberForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const code = document.getElementById("editCode").value,
      name = document.getElementById("memberName").value,
      gender = document.getElementById("memberGender").value,
      div = document.getElementById("memberDivision").value,
      role = document.getElementById("memberRole").value;
    if (!name || !div) {
      toast("Nama dan Divisi wajib!", "error");
      return;
    }
    if (code) {
      const idx = members.findIndex((m) => m.code === code);
      if (idx !== -1)
        members[idx] = {
          ...members[idx],
          name,
          gender,
          division: div,
          role: role || "Anggota",
        };
    } else
      members.push({
        code: generateCode(),
        name,
        gender,
        division: div,
        role: role || "Anggota",
        isActive: div !== "Anggota Pasif",
      });
    saveAll();
    document.getElementById("memberModal").style.display = "none";
    fullRefresh();
    toast(code ? "Anggota diupdate!" : "Anggota ditambahkan!");
  });
}

// ======================== TRANSAKSI ========================
function renderTransactions() {
  let filtered = [...transactions];
  if (currentFilter.start)
    filtered = filtered.filter((t) => t.date >= currentFilter.start);
  if (currentFilter.end)
    filtered = filtered.filter(
      (t) => t.date <= currentFilter.end + " 23:59:59",
    );
  switch (currentFilter.sort) {
    case "date-asc":
      filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
      break;
    case "amount-desc":
      filtered.sort((a, b) => b.amount - a.amount);
      break;
    case "amount-asc":
      filtered.sort((a, b) => a.amount - b.amount);
      break;
    default:
      filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  const c = document.getElementById("transactionsList");
  if (!c) return;
  if (!filtered.length) {
    c.innerHTML =
      '<div style="text-align:center;padding:40px">Tidak ada transaksi</div>';
    return;
  }
  c.innerHTML = filtered
    .map(
      (t) =>
        `<div class="transaction-item" style="border-left-color:${t.type === "income" ? "#16a34a" : "#dc2626"}"><div><strong style="color:${t.type === "income" ? "#16a34a" : "#dc2626"}">${t.type === "income" ? "💰 PEMASUKAN" : "📤 PENGELUARAN"}</strong><br><small>${t.description}</small><br><small>${t.date}</small></div><div><div style="font-weight:700;color:${t.type === "income" ? "#16a34a" : "#dc2626"}">${t.type === "income" ? "+" : "-"} ${rp(t.amount)}</div><button class="delete-transaction-btn" data-id="${t.id}"><i class="fas fa-trash"></i> Hapus</button></div></div>`,
    )
    .join("");
  document
    .querySelectorAll(".delete-transaction-btn")
    .forEach((b) =>
      b.addEventListener("click", () =>
        deleteTransaction(parseFloat(b.dataset.id)),
      ),
    );
}

function deleteTransaction(id) {
  confirmDialog(
    "Hapus Transaksi",
    "Yakin ingin menghapus transaksi ini?",
    () => {
      const del = transactions.find((t) => t.id === id);
      transactions = transactions.filter((t) => t.id !== id);
      if (del?.type === "income" && del?.memberCode)
        payments = payments.filter(
          (p) =>
            !(
              p.memberCode === del.memberCode &&
              p.date === del.date &&
              p.amount === del.amount
            ),
        );
      saveAll();
      fullRefresh();
      toast("Transaksi dihapus!");
    },
  );
}

function setupTransactionFilters() {
  document
    .getElementById("sortTransaction")
    ?.addEventListener("change", (e) => {
      currentFilter.sort = e.target.value;
      renderTransactions();
    });
  document.getElementById("applyFilterBtn")?.addEventListener("click", () => {
    currentFilter.start = document.getElementById("filterStartDate").value;
    currentFilter.end = document.getElementById("filterEndDate").value;
    renderTransactions();
    toast("Filter diterapkan!");
  });
  document.getElementById("resetFilterBtn")?.addEventListener("click", () => {
    currentFilter = { start: null, end: null, sort: "date-desc" };
    document.getElementById("filterStartDate").value = "";
    document.getElementById("filterEndDate").value = "";
    document.getElementById("sortTransaction").value = "date-desc";
    renderTransactions();
    toast("Filter direset!");
  });
}

// ======================== PENGELUARAN ========================
function setupExpenseForm() {
  document.getElementById("expenseForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const desc = document.getElementById("expenseDesc").value,
      amt = parseInt(document.getElementById("expenseAmount").value),
      rec = document.getElementById("expenseRecipient").value || "-";
    if (!desc || amt <= 0) {
      toast("Isi keterangan dan nominal!", "error");
      return;
    }
    transactions.push({
      id: Date.now() + Math.random(),
      type: "expense",
      amount: amt,
      description: `${desc} (Penerima: ${rec})`,
      date: now(),
    });
    saveAll();
    toast(`Pengeluaran ${rp(amt)} dicatat!`);
    document.getElementById("expenseForm").reset();
    fullRefresh();
  });
}

// ======================== LAPORAN PDF ========================
function setupReport() {
  const sel = document.getElementById("monthSelect");
  for (let i = 0; i < 12; i++) {
    const o = document.createElement("option");
    o.value = `${new Date().getFullYear()}-${String(i + 1).padStart(2, "0")}`;
    o.text = `${["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Ags", "Sep", "Okt", "Nov", "Des"][i]} ${new Date().getFullYear()}`;
    sel.appendChild(o);
  }
  sel.value = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, "0")}`;
  document
    .getElementById("printReportBtn")
    .addEventListener("click", () => generatePDF());
}
async function generatePDF() {
  const [year, month] = document.getElementById("monthSelect").value.split("-"),
    monthName = [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Mei",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ][parseInt(month) - 1];
  const filtered = transactions.filter((t) =>
    t.date.startsWith(`${year}-${month}`),
  );
  const inc = filtered
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0),
    exp = filtered
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);
  const stats = getAllStatus(),
    totalAr = stats.filter((m) => m.isActive).reduce((s, m) => s + m.total, 0),
    arMembers = stats.filter((m) => m.isActive && m.total > 0);
  const { jsPDF } = window.jspdf,
    doc = new jsPDF();
  doc.setFontSize(18);
  doc.text("LAPORAN KAS IRMANUFA", 105, 20, { align: "center" });
  doc.setFontSize(12);
  doc.text(`Periode: ${monthName} ${year}`, 105, 30, { align: "center" });
  doc.text("Ikatan Remaja Masjid Jami Nurul Falah", 105, 38, {
    align: "center",
  });
  doc.setFontSize(11);
  doc.text(`Pemasukan: ${rp(inc)}`, 20, 55);
  doc.text(`Pengeluaran: ${rp(exp)}`, 20, 63);
  doc.text(`Saldo: ${rp(inc - exp)}`, 20, 71);
  doc.text(
    isArrearsActive()
      ? `Total Tunggakan: ${rp(totalAr)}`
      : "Tunggakan: Mulai 8 Mei 2026",
    20,
    79,
  );
  doc.line(20, 88, 190, 88);
  doc.text("Rincian Transaksi:", 20, 98);
  let y = 108;
  filtered.slice(0, 18).forEach((t) => {
    if (y < 270) {
      doc.text(
        `${t.date.slice(0, 10)} - ${t.type === "income" ? "Pemasukan" : "Pengeluaran"} - ${t.description.substring(0, 35)} - ${rp(t.amount)}`,
        20,
        y,
      );
      y += 7;
    }
  });
  if (arMembers.length) {
    y += 5;
    doc.text("Daftar Tunggakan:", 20, y);
    y += 7;
    arMembers.slice(0, 10).forEach((m) => {
      doc.text(`${m.name} - ${rp(m.total)} (${m.weeks} minggu)`, 25, y);
      y += 6;
    });
  }
  doc.text(`Dicetak: ${now()}`, 20, y + 10);
  doc.line(20, y + 20, 190, y + 20);
  doc.text("Mengetahui,", 140, y + 35);
  doc.text("Ketua Umum,", 140, y + 55);
  doc.text("Bendahara I,", 20, y + 55);
  doc.text("Bendahara II,", 80, y + 55);
  doc.text("(Agung Ubaidillah)", 140, y + 65);
  doc.text("(Nursiva Salsabila)", 20, y + 65);
  doc.text("(Fahri Maulana)", 80, y + 65);
  doc.save(`Laporan_Kas_IRMANUFA_${monthName}_${year}.pdf`);
  toast("PDF berhasil diunduh!");
}

// ======================== WHATSAPP ========================
function setupWhatsApp() {
  document
    .getElementById("waPeriod")
    .addEventListener(
      "change",
      () =>
        (document.getElementById("customDateGroup").style.display =
          document.getElementById("waPeriod").value === "custom"
            ? "block"
            : "none"),
    );
  document.getElementById("sendWABtn").addEventListener("click", sendWA);
  document
    .getElementById("yearlyReportBtn")
    ?.addEventListener("click", sendYearlyReport);
}

function getTransByPeriod(period, s, e) {
  const n = new Date();
  let sd, ed;
  switch (period) {
    case "today":
      sd = new Date(n.setHours(0, 0, 0, 0));
      ed = new Date(n.setHours(23, 59, 59, 999));
      break;
    case "yesterday":
      sd = new Date(n.setDate(n.getDate() - 1));
      sd.setHours(0, 0, 0, 0);
      ed = new Date(sd);
      ed.setHours(23, 59, 59, 999);
      break;
    case "week":
      sd = new Date(n);
      sd.setDate(n.getDate() - n.getDay());
      sd.setHours(0, 0, 0, 0);
      ed = new Date(sd);
      ed.setDate(sd.getDate() + 6);
      ed.setHours(23, 59, 59, 999);
      break;
    case "month":
      sd = new Date(n.getFullYear(), n.getMonth(), 1);
      ed = new Date(n.getFullYear(), n.getMonth() + 1, 0);
      ed.setHours(23, 59, 59, 999);
      break;
    case "custom":
      sd = new Date(s);
      ed = new Date(e);
      ed.setHours(23, 59, 59, 999);
      break;
    default:
      return [];
  }
  return transactions.filter((t) => {
    const td = new Date(t.date);
    return td >= sd && td <= ed;
  });
}
function getPayersByPeriod(period, s, e) {
  const p = payments.filter((p) =>
    getTransByPeriod(period, s, e).some((t) => t.date === p.date),
  );
  const map = new Map();
  p.forEach((p) => {
    const m = members.find((m) => m.code === p.memberCode);
    if (m && isActive(m)) {
      const ex = map.get(p.memberCode) || { name: m.name, total: 0, count: 0 };
      ex.total += p.amount;
      ex.count++;
      map.set(p.memberCode, ex);
    }
  });
  return Array.from(map.values());
}

function sendWA() {
  const num = document.getElementById("waNumber").value.trim();
  if (!num) {
    toast("Masukkan nomor WhatsApp!", "error");
    return;
  }
  let clean = num.replace(/[^0-9]/g, "");
  if (clean.startsWith("0")) clean = "62" + clean.substring(1);
  if (!clean.startsWith("62")) clean = "62" + clean;
  const period = document.getElementById("waPeriod").value,
    type = document.getElementById("waReportType").value,
    cs = document.getElementById("customStartDate")?.value,
    ce = document.getElementById("customEndDate")?.value;
  const trans = getTransByPeriod(period, cs, ce),
    inc = trans
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0),
    exp = trans
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);
  let periodText = {
    today: "HARI INI",
    yesterday: "KEMARIN",
    week: "MINGGU INI",
    month: "BULAN INI",
    custom: `${cs} s/d ${ce}`,
  }[period];
  let msg = `📊 *LAPORAN KAS IRMANUFA*\n📅 Periode: ${periodText}\n🏷️ Kabinet Golden Generation\n━━━━━━━━━━━━━━━━━━━━\n\n`;
  if (type === "summary" || type === "full")
    msg += `💰 *RINGKASAN KAS*\n├ Pemasukan: ${rp(inc)}\n├ Pengeluaran: ${rp(exp)}\n└ Saldo: ${rp(inc - exp)}\n\n`;
  if (type === "payers" || type === "full") {
    const p = getPayersByPeriod(period, cs, ce);
    msg += `👥 *DAFTAR ANGGOTA YANG BAYAR*\n`;
    if (!p.length) msg += `└ Tidak ada pembayar\n\n`;
    else {
      p.forEach(
        (pl, idx) =>
          (msg += `${idx + 1}. ${pl.name} - ${rp(pl.total)} (${pl.count}x)\n`),
      );
      msg += `\n`;
    }
  }
  if (type === "arrears") {
    const active = isArrearsActive(),
      stats = getAllStatus(),
      ar = stats.filter((m) => m.isActive && m.total > 0);
    if (!active)
      msg += `⚠️ *DATA TUNGGAKAN*\n└ Sistem tunggakan AKTIF MULAI 8 MEI 2026\n\n`;
    else {
      msg += `⚠️ *DATA TUNGGAKAN*\n├ Total: ${rp(ar.reduce((s, m) => s + m.total, 0))}\n├ Anggota: ${ar.length} orang\n├ Rata-rata: ${rp(avgArrears())}\n\n`;
      if (ar.length)
        ar.forEach(
          (m, idx) =>
            (msg += `${idx + 1}. ${m.name} - ${rp(m.total)} (${m.weeks} minggu)\n`),
        );
      msg += `\n`;
    }
  }
  if (type === "full") {
    msg += `📋 *RINCIAN TRANSAKSI*\n`;
    if (!trans.length) msg += `└ Tidak ada transaksi\n`;
    else
      trans
        .slice(0, 30)
        .forEach(
          (t) =>
            (msg += `└ ${t.date.slice(0, 10)} ${t.type === "income" ? "+" : "-"} ${rp(t.amount)} - ${t.description.substring(0, 40)}\n`),
        );
    if (trans.length > 30) msg += `└ ... dan ${trans.length - 30} lainnya\n`;
  }
  msg += `\n━━━━━━━━━━━━━━━━━━━━\n📱 IRMANUFA Kas Digital\n_Dicetak: ${now()}_`;
  window.open(
    `https://wa.me/${clean}?text=${encodeURIComponent(msg)}`,
    "_blank",
  );
  toast("Membuka WhatsApp...");
}

function sendYearlyReport() {
  const tahun = new Date().getFullYear(),
    num = document.getElementById("waNumber").value.trim();
  if (!num) {
    toast("Masukkan nomor WhatsApp!", "error");
    return;
  }
  let clean = num.replace(/[^0-9]/g, "");
  if (clean.startsWith("0")) clean = "62" + clean.substring(1);
  const transTahun = transactions.filter((t) => t.date.startsWith(tahun));
  const inc = transTahun
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);
  const exp = transTahun
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);
  let msg = `📊 *LAPORAN TAHUNAN IRMANUFA ${tahun}*\n━━━━━━━━━━━━━━━━━━━━\n\n💰 *RINGKASAN TAHUNAN*\n├ Pemasukan: ${rp(inc)}\n├ Pengeluaran: ${rp(exp)}\n└ Saldo: ${rp(inc - exp)}\n\n📈 *PER BULAN*\n`;
  for (let i = 1; i <= 12; i++) {
    const bln = `${tahun}-${String(i).padStart(2, "0")}`;
    const blnTrans = transactions.filter((t) => t.date.startsWith(bln));
    const incBln = blnTrans
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);
    const expBln = blnTrans
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);
    msg += `${["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Ags", "Sep", "Okt", "Nov", "Des"][i - 1]}: +${rp(incBln)} / -${rp(expBln)}\n`;
  }
  msg += `\n━━━━━━━━━━━━━━━━━━━━\n📱 IRMANUFA Kas Digital\n_Dicetak: ${now()}_`;
  window.open(
    `https://wa.me/${clean}?text=${encodeURIComponent(msg)}`,
    "_blank",
  );
}

// ======================== RESET DATA ========================
function updateResetStats() {
  const td = today();
  const inc = transactions.filter(
      (t) => t.type === "income" && t.date.startsWith(td),
    ),
    exp = transactions.filter(
      (t) => t.type === "expense" && t.date.startsWith(td),
    );
  document.getElementById("todayTransCount").innerText =
    inc.length + exp.length;
  document.getElementById("todayIncomeTotal").innerText = rp(
    inc.reduce((s, t) => s + t.amount, 0),
  );
  document.getElementById("todayExpenseTotal").innerText = rp(
    exp.reduce((s, t) => s + t.amount, 0),
  );
  document.getElementById("todayPayersCount").innerText = new Set(
    payments.filter((p) => p.date.startsWith(td)).map((p) => p.memberCode),
  ).size;
}
function setupDailyReset() {
  document
    .getElementById("confirmReset")
    ?.addEventListener(
      "change",
      () =>
        (document.getElementById("resetDailyBtn").disabled =
          !document.getElementById("confirmReset").checked),
    );
  document.getElementById("resetDailyBtn")?.addEventListener("click", () => {
    const td = today();
    const inc = transactions.filter(
        (t) => t.type === "income" && t.date.startsWith(td),
      ),
      exp = transactions.filter(
        (t) => t.type === "expense" && t.date.startsWith(td),
      ),
      pay = payments.filter((p) => p.date.startsWith(td));
    if (!inc.length && !exp.length && !pay.length) {
      toast("Tidak ada data hari ini!", "info");
      return;
    }
    confirmDialog(
      "Reset Hari Ini",
      `Hapus ${inc.length} pemasukan, ${exp.length} pengeluaran, ${pay.length} pembayaran?`,
      () => {
        transactions = transactions.filter((t) => !t.date.startsWith(td));
        payments = payments.filter((p) => !p.date.startsWith(td));
        saveAll();
        fullRefresh();
        toast("Data hari ini dihapus!");
        document.getElementById("confirmReset").checked = false;
        document.getElementById("resetDailyBtn").disabled = true;
      },
    );
  });
  document
    .getElementById("confirmResetAll")
    ?.addEventListener(
      "change",
      () =>
        (document.getElementById("resetAllBtn").disabled =
          !document.getElementById("confirmResetAll").checked),
    );
  document.getElementById("resetAllBtn")?.addEventListener("click", () =>
    confirmDialog(
      "Reset Semua Data",
      "⚠️ SEMUA DATA AKAN DIHAPUS! Tidak bisa dikembalikan!",
      () => {
        resetAll();
        document.getElementById("confirmResetAll").checked = false;
        document.getElementById("resetAllBtn").disabled = true;
        toast("Semua data dihapus!");
      },
    ),
  );
}

// ======================== NAVIGASI ========================
function setupNav() {
  document.querySelectorAll(".nav-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      const page = `page-${btn.dataset.page}`;
      document
        .querySelectorAll(".page")
        .forEach((p) => p.classList.remove("active"));
      document.getElementById(page).classList.add("active");
      document
        .querySelectorAll(".nav-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (btn.dataset.page === "payment") renderMemberList();
      if (btn.dataset.page === "members") renderMembersCrud();
      if (btn.dataset.page === "transactions") renderTransactions();
      if (btn.dataset.page === "dashboard") updateDashboard();
      if (btn.dataset.page === "dailyreset") updateResetStats();
    }),
  );
  document.getElementById("mobileHamburger")?.addEventListener("click", () => {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("overlay").style.display = "block";
  });
  document.getElementById("overlay")?.addEventListener("click", () => {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("overlay").style.display = "none";
  });
}
function updateClock() {
  const c = document.getElementById("liveClock");
  if (c) {
    const u = () =>
      (c.innerText =
        new Date().toLocaleDateString("id-ID") +
        " | " +
        new Date().toLocaleTimeString("id-ID"));
    u();
    setInterval(u, 1000);
  }
}

// ======================== FULL REFRESH (FORCE UPDATE SEMUA TAMPILAN) ========================
function fullRefresh() {
  renderMemberList();
  renderMembersCrud();
  renderTransactions();
  updateDashboard();
  updateResetStats();
  console.log("✅ FULL REFRESH - Semua tampilan telah diperbarui!");

  // Tampilkan toast notifikasi bahwa data sudah terupdate
  toast("Data telah diperbarui!", "info");
}

// ======================== EXPORT IMPORT ========================
function exportData() {
  const data = {
    version: "2.0",
    date: now(),
    members,
    transactions,
    payments,
    stats: {
      income: totalIncome(),
      expense: totalExpense(),
      arrears: totalArrears(),
    },
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `irmanufa_backup_${new Date().toISOString().slice(0, 19).replace(/:/g, "-")}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast("Data berhasil diexport!");
}
function setupImport() {
  document
    .getElementById("exportDataBtn")
    ?.addEventListener("click", exportData);
  const importZone = document.getElementById("importZone"),
    fileInput = document.getElementById("importFileInput"),
    importModal = document.getElementById("importModal");
  document
    .getElementById("importDataBtn")
    ?.addEventListener("click", () => (importModal.style.display = "flex"));
  document
    .getElementById("closeImportModal")
    ?.addEventListener("click", () => (importModal.style.display = "none"));
  importZone?.addEventListener("click", () => fileInput.click());
  fileInput?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (data.members && data.transactions && data.payments) {
          document.getElementById("importPreview").innerHTML =
            `<div style="background:#dcfce7;padding:10px;border-radius:12px">✅ Data valid! Anggota: ${data.members.length}, Transaksi: ${data.transactions.length}</div>`;
          confirmDialog(
            "Konfirmasi Import",
            "Data yang ada akan diganti? Pastikan sudah backup!",
            () => {
              members = data.members;
              transactions = data.transactions;
              payments = data.payments;
              saveAll();
              fullRefresh();
              toast("Import data berhasil!");
              importModal.style.display = "none";
              fileInput.value = "";
              document.getElementById("importPreview").innerHTML = "";
            },
          );
        } else throw new Error("Format tidak valid");
      } catch (err) {
        document.getElementById("importPreview").innerHTML =
          `<div style="background:#fee2e2;padding:10px;border-radius:12px;color:#dc2626">❌ ${err.message}</div>`;
      }
    };
    reader.readAsText(file);
  });
}

// ======================== INIT ========================
document.addEventListener("DOMContentLoaded", () => {
  loadData();
  setupNav();
  setupExpenseForm();
  setupMemberForm();
  setupReport();
  setupWhatsApp();
  setupDailyReset();
  setupTransactionFilters();
  setupImport();
  updateClock();
  fullRefresh(); // Initial refresh

  document
    .getElementById("addMemberBtn")
    ?.addEventListener("click", openAddModal);
  document
    .getElementById("searchInput")
    ?.addEventListener("input", () => renderMemberList());
  document
    .getElementById("divisionSelect")
    ?.addEventListener("change", () => renderMemberList());
  document
    .getElementById("closePaymentModal")
    ?.addEventListener("click", closePaymentModal);
  document
    .getElementById("confirmPaymentBtn")
    ?.addEventListener("click", processCustomPayment);
  document
    .getElementById("clearAllTransactionsBtn")
    ?.addEventListener("click", () => {
      if (!transactions.length) {
        toast("Tidak ada transaksi!", "info");
        return;
      }
      confirmDialog(
        "Hapus Semua",
        `Hapus ${transactions.length} transaksi?`,
        () => {
          transactions = [];
          payments = [];
          saveAll();
          fullRefresh();
          toast("Semua transaksi dihapus!");
        },
      );
    });
  document
    .querySelectorAll(".preset-btn")
    .forEach((btn) =>
      btn.addEventListener(
        "click",
        () =>
          (document.getElementById("customAmount").value = btn.dataset.amount),
      ),
    );
  document
    .querySelector(".modal-close")
    ?.addEventListener(
      "click",
      () => (document.getElementById("memberModal").style.display = "none"),
    );
  window.addEventListener("click", (e) => {
    if (e.target === document.getElementById("memberModal"))
      document.getElementById("memberModal").style.display = "none";
    if (e.target === document.getElementById("customPaymentModal"))
      closePaymentModal();
    if (e.target === document.getElementById("importModal"))
      document.getElementById("importModal").style.display = "none";
  });
});
