document.addEventListener('DOMContentLoaded', function() {

    const products = [
        {
            id: 1,
            name: "Asuransi Kesehatan",
            description: `
                <h1>Kenapa Beli Asuransi Kesehatan di AwakAsuransi?</h1>
                <p>Di AwakAsuransi, Di Lifepal, kamu bisa dengan mudah membandingkan polis asuransi kesehatan dari berbagai perusahaan asuransi tepercaya secara online. Temukan perlindungan terbaik dengan premi terjangkau. Cukup isi formulir di atas dan cek premi asuransi kesehatan yang sesuai dengan profilmu.</p><br>
                <strong>Apa Saja yang Ditanggung dan Tidak Ditanggung Asuransi Kesehatan?</strong><br>
                <strong>Yang Ditanggung:</strong>
                <ul>
                    <li>Biaya rawat inap di rumah sakit.</li>
                    <li>Biaya pembedahan dan operasi.</li>
                    <li>Biaya rawat jalan pre & post rawat inap.</li>
                </ul>
                <strong>Yang Tidak Ditanggung:</strong>
                <ul>
                    <li>Pre-existing condition (kondisi kesehatan yang sudah ada sebelumnya).</li>
                    <li>Prosedur estetika (kecantikan).</li>
                    <li>Pengobatan alternatif.</li>
                </ul>`
        },
        {
            id: 2,
            name: "Asuransi Mobil",
            description: `
                <h2>Kenapa Beli Asuransi Mobil?</h1>
                <p>Membandingkan produk dari puluhan perusahaan asuransi mobil yang tersedia di Indonesia dapat memakan waktu banyak. Lifepal hadir untuk memberikan kemudahan dalam membandingkan sejumlah perusahaan asuransi mobil online secara cepat, dan praktis, dengan proses aktivasi polis yang sederhana.</p><br>
                <p>Dalam memberikan rekomendasi produk, tim asuransi Lifepal mempertimbangkan sejumlah faktor, seperti kepuasan pelanggan, premi terbaik, hingga manfaat polis untuk membantumu menemukan asuransi mobil yang benar-benar sesuai kebutuhanmu.</p><br>
                <strong>Cara klaim asuransi mobil:</strong>
                <ul>
                    <li>Buat laporan ke perushaan asuransi</li>
                    <li>Siapkan dokumen yang diperlukan</li>
                    <li>Survei dan analisis</li>
                    <li>Penyelesaian klaim</li>
                </ul>`
        },
        {
            id: 3,
            name: "Asuransi Jiwa",
            description: `
                <h1>Kenapa Beli Asuransi Jiwa?</h1>
                <p>Asuransi jiwa adalah produk perlindungan finansial yang memberikan sejumlah besar uang tunai (disebut Uang Pertanggungan) kepada keluarga yang Anda tunjuk (ahli waris), jika Anda meninggal dunia.</p><br>
                <p>Sederhananya, ini adalah payung finansial yang Anda siapkan hari ini untuk melindungi masa depan orang-orang yang Anda cintai dari kesulitan ekonomi jika Anda sudah tiada.</p><br>
                <strong>Apa Saja yang Ditanggung dan Tidak Ditanggung Asuransi Jiwa?</strong><br>
                <strong>Yang Ditanggung:</strong>
                <ul>
                    <li>Meninggal dunia karena kecelakaan atau sakit</li>
                    <li>Meninggal dunia karena usia tua.</li>
                </ul>
                <strong>Yang Tidak Ditanggung:</strong>
                <ul>
                    <li>Bunuh diri.</li>
                    <li>Akitivitas beresiko tinggi.</li>
                </ul>`
        }
    ];

    function displayProductDetails() {
        const params = new URLSearchParams(window.location.search);
        const productId = params.get('id');
        const product = products.find(p => p.id == productId);

        const productName = document.getElementById('product-name');
        const productType = document.getElementById('product-type');
        const productDescription = document.getElementById('product-description');
        const buyButton = document.getElementById('buy-button');

        if (product) {
            productName.textContent = product.name;
            productDescription.innerHTML = product.description;
            
            if (productType) {
                productType.style.display = 'none';
            }

            buyButton.href = `pembelian.html?id=${product.id}`;
        }
    }

    displayProductDetails();
});