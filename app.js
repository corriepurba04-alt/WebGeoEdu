/* ===================================================
   GLOBAL GEOPOLITICS ENERGY DASHBOARD
   Application Logic
   =================================================== */

// ——— DATA ———
const iranData = [
  { id: 1, name: "China",    value: 90.8, color: "#dc2626" },
  { id: 2, name: "Suriah",   value: 3.3,  color: "#f97316" },
  { id: 3, name: "UEA",      value: 2.0,  color: "#f59e0b" },
  { id: 4, name: "Irak",     value: 0.9,  color: "#eab308" },
  { id: 5, name: "Turki",    value: 0.6,  color: "#84cc16" },
  { id: 6, name: "Malaysia", value: 0.4,  color: "#22c55e" },
  { id: 7, name: "Oman",     value: 0.3,  color: "#10b981" },
];

const usData = [
  { id: 1,  name: "Kanada",     value: 63.5, color: "#2563eb" },
  { id: 2,  name: "Meksiko",    value: 8.0,  color: "#3b82f6" },
  { id: 3,  name: "Arab Saudi", value: 4.4,  color: "#06b6d4" },
  { id: 4,  name: "Guyana",     value: 4.0,  color: "#22d3ee" },
  { id: 5,  name: "Brasil",     value: 3.8,  color: "#0ea5e9" },
  { id: 6,  name: "Venezuela",  value: 3.8,  color: "#38bdf8" },
  { id: 7,  name: "Kolombia",   value: 3.5,  color: "#14b8a6" },
  { id: 8,  name: "Irak",       value: 3.3,  color: "#2dd4bf" },
  { id: 9,  name: "Nigeria",    value: 2.5,  color: "#818cf8" },
  { id: 10, name: "Argentina",  value: 1.5,  color: "#a5b4fc" },
];

// ——— RENDER COUNTRY LISTS ———
function renderCountryList(containerId, data, labelPrefix) {
  const container = document.getElementById(containerId);
  container.innerHTML = data
    .map(
      (item) => `
    <div class="country-item">
      <span class="country-dot" style="background:${item.color}"></span>
      <div>
        <p class="country-name">${item.name}</p>
        <p class="country-value">${labelPrefix}: ${item.id <= 2 ? "" : "~"}${item.value.toFixed(1)}%</p>
      </div>
    </div>`
    )
    .join("");
}

renderCountryList("iran-country-list", iranData, "Pangsa Ekspor");
renderCountryList("us-country-list", usData, "Pangsa Impor");

// ——— PANEL TOGGLE ———
function setupToggle(buttonId, panelId) {
  const btn = document.getElementById(buttonId);
  const panel = document.getElementById(panelId);
  btn.addEventListener("click", () => {
    panel.classList.toggle("collapsed");
  });
}
setupToggle("toggle-iran", "panel-iran");
setupToggle("toggle-us", "panel-us");

// ——— LEARNING MODAL ———
const modalOverlay = document.getElementById("modal-overlay");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");

const learningContent = {
  pendahuluan: `
    <h2>📘 Pendahuluan: Geopolitik Energi</h2>
    <p>Geopolitik energi adalah kajian tentang bagaimana sumber daya energi — khususnya minyak bumi dan gas alam — memengaruhi hubungan kekuasaan antarnegara. Dalam konteks ini, kita mempelajari bagaimana <strong>rantai pasok energi global</strong> membentuk peta kekuatan dunia.</p>
    <h3>Mengapa Ini Penting?</h3>
    <p>Lebih dari <strong>80% energi dunia</strong> masih bergantung pada bahan bakar fosil. Negara-negara yang mengendalikan produksi dan jalur distribusi memiliki pengaruh geopolitik luar biasa. Konflik, embargo, dan blokade jalur laut dapat mengguncang ekonomi global dalam hitungan hari.</p>
    <h3>Tujuan Pembelajaran</h3>
    <ul>
      <li>Memahami konsep dasar <strong>keamanan energi</strong> (energy security).</li>
      <li>Mengidentifikasi aktor utama dalam geopolitik energi global.</li>
      <li>Menganalisis kerentanan rantai pasok energi melalui peta interaktif.</li>
      <li>Membandingkan strategi ketahanan energi antara poros AS dan poros Iran.</li>
    </ul>
    <div class="modal-info-box">
      <strong>💡 Catatan:</strong> Dashboard ini menggunakan data simulasi untuk keperluan pembelajaran. Gunakan peta interaktif di atas untuk mengeksplorasi visualisasi spasial.
    </div>
  `,

  selatHormuz: `
    <h2>🚢 Selat Hormuz: Chokepoint Kritis Dunia</h2>
    <p>Selat Hormuz adalah selat sempit yang menghubungkan <strong>Teluk Persia</strong> dengan <strong>Laut Oman</strong> dan Samudra Hindia. Dengan lebar hanya sekitar <strong>33 km</strong> di titik tersempit, selat ini menjadi jalur pelayaran paling strategis di dunia.</p>
    <h3>Fakta Kunci</h3>
    <ul>
      <li>Sekitar <strong>20–21 juta barel minyak per hari</strong> melewati Selat Hormuz.</li>
      <li>Ini setara dengan sekitar <strong>20% dari konsumsi minyak global</strong>.</li>
      <li>Negara-negara pengekspor utama melalui selat ini: Iran, Irak, Kuwait, Arab Saudi, UEA, Qatar.</li>
      <li>Jalur pelayaran dibagi menjadi <strong>dua alur searah</strong>, masing-masing selebar ~3 km.</li>
    </ul>
    <div class="modal-highlight">
      <strong>⚠ Skenario Kritis:</strong> Jika terjadi blokade militer di Selat Hormuz, harga minyak global dapat melonjak <strong>lebih dari 100%</strong> dalam hitungan minggu. Negara-negara yang bergantung pada impor minyak dari Teluk Persia akan mengalami krisis energi akut.
    </div>
    <h3>Posisi Strategis</h3>
    <p>Iran menguasai pantai utara Selat Hormuz, sementara Oman dan UEA menguasai pantai selatan. Posisi geografis ini memberi Iran <strong>kemampuan untuk mengancam jalur pelayaran</strong> sebagai alat negosiasi geopolitik — dikenal sebagai <em>"Hormuz card"</em>.</p>
  `,

  porosIran: `
    <h2>🔴 Poros Iran: Rantai Pasok Ekspor Minyak</h2>
    <p>Iran merupakan salah satu produsen minyak terbesar dunia, namun akibat <strong>sanksi internasional</strong> yang diberlakukan oleh AS dan Uni Eropa, pasar ekspornya sangat terbatas dan terkonsentrasi.</p>
    <h3>Dominasi China (90.8%)</h3>
    <p>Data menunjukkan bahwa <strong>China menyerap hampir seluruh ekspor minyak Iran</strong> — sekitar 90.8%. Ini menciptakan hubungan ketergantungan bilateral yang unik:</p>
    <ul>
      <li>China mendapatkan minyak dengan <strong>harga diskon</strong> karena sanksi membatasi opsi Iran.</li>
      <li>Iran mendapatkan <strong>satu-satunya pembeli besar</strong> yang bersedia mengabaikan tekanan AS.</li>
      <li>Hubungan ini memperkuat <strong>poros geopolitik China-Iran</strong> sebagai penyeimbang hegemoni AS.</li>
    </ul>
    <h3>Negara Tujuan Lainnya</h3>
    <p>Sisanya terdistribusi ke Suriah (3.3%), UEA (2.0%), Irak (0.9%), Turki (0.6%), Malaysia (0.4%), dan Oman (0.3%). Negara-negara ini umumnya membeli minyak Iran melalui <strong>mekanisme barter atau kanal tidak resmi</strong>.</p>
    <div class="modal-highlight">
      <strong>⚠ Kerentanan:</strong> Konsentrasi ekspor yang sangat tinggi ke satu negara menciptakan kerentanan strategis. Jika China mengurangi impor (karena tekanan diplomatik atau diversifikasi), Iran kehilangan hampir seluruh pendapatan devisanya.
    </div>
  `,

  porosAS: `
    <h2>🔵 Poros AS: Ketahanan Energi Melalui Proksimitas</h2>
    <p>Berbeda dengan Iran, Amerika Serikat memiliki <strong>rantai pasok energi yang sangat terdiversifikasi</strong> dan didominasi oleh negara-negara tetangga di benua yang sama.</p>
    <h3>Dominasi Kanada & Meksiko (~71.5%)</h3>
    <p>Lebih dari dua pertiga impor minyak AS berasal dari <strong>Kanada (63.5%)</strong> dan <strong>Meksiko (8.0%)</strong>. Keunggulan strategi ini:</p>
    <ul>
      <li><strong>Proksimitas geografis:</strong> Distribusi via pipa darat, menghindari risiko jalur laut.</li>
      <li><strong>Stabilitas politik:</strong> Kanada dan Meksiko adalah sekutu ekonomi dalam perjanjian USMCA.</li>
      <li><strong>Efisiensi biaya:</strong> Transportasi darat jauh lebih murah dan aman dibanding tanker laut.</li>
    </ul>
    <h3>Diversifikasi Global</h3>
    <p>Sisanya didiversifikasi ke berbagai wilayah: Arab Saudi (4.4%), Guyana (4.0%), Brasil (3.8%), Venezuela (3.8%), Kolombia (3.5%), Irak (3.3%), Nigeria (2.5%), dan Argentina (1.5%).</p>
    <div class="modal-info-box">
      <strong>💡 Poin Pembelajaran:</strong> Strategi <em>continental proxiemity</em> (kedekatan benua) membuat AS relatif kebal terhadap gangguan geopolitik di Timur Tengah. Ini menjelaskan mengapa AS lebih leluasa dalam politik luar negerinya terkait Selat Hormuz.
    </div>
  `,

  dampak: `
    <h2>⚡ Dampak Geopolitik: Skenario Krisis</h2>
    <p>Apa yang terjadi jika ketegangan antara AS dan Iran meningkat hingga ke titik konflik terbuka? Bagian ini menganalisis skenario dan dampaknya.</p>
    <h3>Skenario 1: Blokade Selat Hormuz</h3>
    <ul>
      <li>Harga minyak global melonjak 80–150% dalam hitungan minggu.</li>
      <li>China — sebagai importir terbesar minyak Iran — mengalami <strong>tekanan pasokan akut</strong>.</li>
      <li>Negara-negara Eropa dan Asia Timur mengalami krisis energi tidak langsung.</li>
      <li>AS relatif terlindungi berkat dominasi impor dari Kanada-Meksiko.</li>
    </ul>
    <h3>Skenario 2: Eskalasi Sanksi</h3>
    <ul>
      <li>China dipaksa mengurangi impor minyak Iran karena <strong>tekanan sanksi sekunder</strong> AS.</li>
      <li>Iran kehilangan 90%+ pendapatan ekspor minyaknya.</li>
      <li>Instabilitas domestik di Iran meningkat, potensi perubahan rezim.</li>
    </ul>
    <h3>Skenario 3: Perang Proxy di Teluk Persia</h3>
    <ul>
      <li>Serangan terhadap infrastruktur minyak (fasilitas Aramco, terminal ekspor).</li>
      <li>Gangguan jalur pipa dan pelabuhan di wilayah konflik.</li>
      <li>Premi risiko asuransi pelayaran meningkat drastis.</li>
    </ul>
    <div class="modal-highlight">
      <strong>⚠ Kesimpulan Strategis:</strong> Dalam semua skenario, negara-negara dengan <strong>diversifikasi rantai pasok</strong> dan <strong>proksimitas geografis</strong> terhadap pemasok memiliki ketahanan yang jauh lebih tinggi. Peta interaktif di dashboard menggambarkan kerentanan spasial ini.
    </div>
  `,

  kesimpulan: `
    <h2>📊 Kesimpulan &amp; Refleksi</h2>
    <h3>Temuan Utama</h3>
    <ul>
      <li><strong>Geografi menentukan kerentanan:</strong> Negara yang bergantung pada jalur laut sempit (chokepoint) memiliki risiko geopolitik lebih tinggi.</li>
      <li><strong>Diversifikasi adalah kunci ketahanan:</strong> AS menunjukkan model ketahanan energi melalui diversifikasi pemasok dan proksimitas benua.</li>
      <li><strong>Konsentrasi pemasok menciptakan ketergantungan:</strong> Iran yang bergantung pada China sebagai pembeli tunggal menciptakan kerentanan bilateral.</li>
      <li><strong>Selat Hormuz tetap kritis:</strong> Sekitar 20% pasokan minyak global melewati titik ini — menjadikannya variabel geopolitik paling berbahaya.</li>
    </ul>
    <h3>Pertanyaan Refleksi untuk Diskusi</h3>
    <ul>
      <li>Bagaimana transisi energi ke sumber terbarukan akan mengubah dinamika geopolitik energi global?</li>
      <li>Apakah ketergantungan China pada minyak Iran merupakan kekuatan atau kelemahan bagi China?</li>
      <li>Jika Selat Hormuz diblokade selama 3 bulan, negara mana yang paling terdampak dan mengapa?</li>
      <li>Bandingkan strategi ketahanan energi Indonesia dengan AS — apa pelajaran yang bisa diambil?</li>
    </ul>
    <div class="modal-info-box">
      <strong>💡 Tugas:</strong> Gunakan peta interaktif pada dashboard untuk mengidentifikasi setidaknya 3 rute pelayaran minyak kritis yang melewati chokepoint. Catat kerentanan spasial masing-masing rute dan diskusikan dalam kelompok.
    </div>
  `,
};

function openModal(key) {
  if (!learningContent[key]) return;
  modalBody.innerHTML = learningContent[key];
  modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// ——— ENTRANCE ANIMATIONS ———
document.addEventListener("DOMContentLoaded", () => {
  // Animate learning cards on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".learning-card").forEach((card, i) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(24px)";
    card.style.transition = `opacity .5s ease ${i * .08}s, transform .5s ease ${i * .08}s`;
    observer.observe(card);
  });
});
