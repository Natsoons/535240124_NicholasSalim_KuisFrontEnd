document.addEventListener('DOMContentLoaded', function() {
    
    // Data produk (harus sama dengan di file JS lainnya)
    const products = [
        { id: 1, name: "Asuransi Kesehatan", type: "Kesehatan" },
        { id: 2, name: "Asuransi Mobil", type: "Otomotif" },
        { id: 3, name: "Asuransi Jiwa", type: "Jiwa" }
    ];

    // Ambil elemen dari HTML
    const namaProdukEl = document.getElementById('nama-produk');
    const hargaPremiEl = document.getElementById('harga-premi');
    const tombolBayar = document.getElementById('tombol-bayar');

    // Baca ID dan Premi dari URL
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    const premi = parseFloat(params.get('premi'));
    
    // Cari produk dan tampilkan detailnya
    const product = products.find(p => p.id == productId);
    if (product) {
        namaProdukEl.textContent = product.name;
        hargaPremiEl.textContent = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(premi);
    } else {
        namaProdukEl.textContent = "Produk tidak valid";
        hargaPremiEl.textContent = "Rp 0";
    }

    // Event listener untuk tombol bayar
    tombolBayar.addEventListener('click', function() {
        // 1. Ambil histori yang sudah ada dari localStorage, atau buat array kosong
        let histori = JSON.parse(localStorage.getItem('historiPembelian')) || [];

        // 2. Buat objek pembelian baru
        const pembelianBaru = {
            namaProduk: product.name,
            jenis: product.type,
            tanggal: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
            harga: premi,
            status: 'Lunas'
        };

        // 3. Tambahkan pembelian baru ke array histori
        histori.push(pembelianBaru);

        // 4. Simpan kembali array histori ke localStorage
        localStorage.setItem('historiPembelian', JSON.stringify(histori));

        // 5. Beri notifikasi dan arahkan ke halaman histori
        alert('Pembayaran berhasil! Anda akan diarahkan ke halaman histori pembelian.');
        window.location.href = 'histori.html';
    });
});