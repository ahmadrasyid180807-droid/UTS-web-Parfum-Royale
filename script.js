// Data default keranjang simulasi
let produkAktif = {
    nama: "AR Golden",
    hargaSatuan: 500000,
    jumlah: 1,
    ongkir: 50000
};

// Fungsi ketika user menekan tombol beli di halaman Bestseller atau Koleksi
function pilihProduk(namaProduk, harga) {
    produkAktif.nama = namaProduk;
    produkAktif.hargaSatuan = harga;
    produkAktif.jumlah = 1;
    
    // Ubah gambar placeholder visual berdasarkan kata kunci nama produk secara dinamis
    const cartImg = document.getElementById("cart-img");
    if(namaProduk.includes("Blue")) {
        cartImg.src = "https://via.placeholder.com/120/0f2a2e/ffffff?text=AR+Blue";
    } else if(namaProduk.includes("Golden")) {
        cartImg.src = "https://via.placeholder.com/120/1a1a1a/ffffff?text=AR+Golden";
    } else {
        cartImg.src = `https://via.placeholder.com/120/333333/ffffff?text=${namaProduk.replace(" ", "+")}`;
    }

    updateTampilanKeranjang();
    
    // Alihkan halaman ke bagian form checkout secara otomatis
    document.getElementById("keranjang").scrollIntoView({ behavior: 'smooth' });
}

// Fungsi pengubah kuantitas item (+ atau -)
function ubahJumlah(perubahan) {
    produkAktif.jumlah += perubahan;
    
    // Cegah jumlah kurang dari 1
    if (produkAktif.jumlah < 1) {
        produkAktif.jumlah = 1;
    }
    
    updateTampilanKeranjang();
}

// Fungsi kalkulasi dan render nilai nota
function updateTampilanKeranjang() {
    const subtotal = produkAktif.hargaSatuan * produkAktif.jumlah;
    const total = subtotal + produkAktif.ongkir;

    // Perbarui teks dokumen DOM
    document.getElementById("cart-item-name").innerText = produkAktif.nama;
    document.getElementById("cart-item-price").innerText = formatRupiah(produkAktif.hargaSatuan);
    document.getElementById("cart-qty").innerText = produkAktif.jumlah;
    
    document.getElementById("bill-subtotal").innerText = formatRupiah(subtotal);
    document.getElementById("bill-shipping").innerText = formatRupiah(produkAktif.ongkir);
    document.getElementById("bill-total").innerText = formatRupiah(total);
}

// Helper formatting mata uang rupiah
function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString('id-ID');
}

// Handler submit form simulasi kirim
function prosesCheckout(event) {
    event.preventDefault();
    alert(`Terima Kasih!Pesanan produk "${produkAktif.nama}" sebanyak ${produkAktif.jumlah} botol telah kami terima.Silakan lakukan transfer sesuai total biaya.`);
}

// Jalankan fungsi awal untuk memuat harga bawaan pertama kali halaman dibuka
document.addEventListener("DOMContentLoaded", () => {
    updateTampilanKeranjang();
});