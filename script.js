// Tombol "Hubungi Saya"
document.getElementById('contactBtn').addEventListener('click', function() {
    // Ganti dengan nomor WhatsApp asli kamu
    const nomorWA = '6281234567890'; // tanpa '+', hanya angka
    const pesan = 'Halo, saya melihat CV Anda dan tertarik untuk berkolaborasi!';
    const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;
    window.open(url, '_blank');
});

// Efek fade-in saat halaman dimuat
window.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.card').style.opacity = '0';
    document.querySelector('.card').style.transform = 'translateY(20px)';
    setTimeout(() => {
        document.querySelector('.card').style.transition = 'all 0.6s ease';
        document.querySelector('.card').style.opacity = '1';
        document.querySelector('.card').style.transform = 'translateY(0)';
    }, 100);
});

// Optional: console log
console.log('CV Website siap! 🚀');