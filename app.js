// Nilai dummy contoh
let saldoTotalHariIni = 2500000;
let totalMasuk = 3200000;
let totalKeluar = 700000;

function animateValue(id, start, end, duration) {
    const obj = document.getElementById(id);
    let startTime = null;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        obj.innerText = Math.floor(progress * (end - start) + start).toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}

// Run animasinya saat load
window.onload = () => {
    animateValue("saldoHariIni", 0, saldoTotalHariIni, 1300);
    animateValue("pemasukan", 0, totalMasuk, 1300);
    animateValue("pengeluaran", 0, totalKeluar, 1300);
};
