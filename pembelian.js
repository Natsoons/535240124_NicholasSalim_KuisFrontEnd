document.addEventListener('DOMContentLoaded', function() {

    const products = [
        { id: 1, name: "Asuransi Kesehatan", formId: "form-asuransi-kesehatan" },
        { id: 2, name: "Asuransi Mobil", formId: "form-asuransi-mobil" },
        { id: 3, name: "Asuransi Jiwa", formId: "form-asuransi-jiwa" }
    ];

    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    const product = products.find(p => p.id == productId);
    const pageTitle = document.getElementById('page-title');

    if (product) {
        pageTitle.textContent = `Formulir Pembelian ${product.name}`;
        const formToShow = document.getElementById(product.formId);
        if (formToShow) {
            formToShow.style.display = 'block';
        }
    } else {
        pageTitle.textContent = "Produk Tidak Ditemukan";
    }

    function formatRupiah(angka) {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
    }

    //Asuransi Mobil
    if (productId == 2) {
        const tahunInput = document.getElementById('tahun-pembuatan');
        const hargaInput = document.getElementById('harga-mobil');
        const premiDisplay = document.getElementById('harga-premi-mobil');
        const checkoutButton = document.querySelector('#form-asuransi-mobil .button');

        function hitungPremiMobil() {
            const tahunPembuatan = parseInt(tahunInput.value);
            const hargaMobil = parseInt(hargaInput.value);
            if (isNaN(tahunPembuatan) || isNaN(hargaMobil) || hargaMobil <= 0) {
                premiDisplay.textContent = 'Rp 0';
                return;
            }
            const umurMobil = new Date().getFullYear() - tahunPembuatan;
            let faktor = 0;
            if (umurMobil >= 0 && umurMobil <= 3) { faktor = 0.025; }
            else if (umurMobil > 3 && umurMobil <= 5) { faktor = (hargaMobil < 200000000) ? 0.04 : 0.03; }
            else if (umurMobil > 5) { faktor = 0.05; }
            
            const hargaPremi = hargaMobil * faktor;
            premiDisplay.textContent = formatRupiah(hargaPremi);
            checkoutButton.href = `checkout.html?id=${productId}&premi=${hargaPremi}`;
        }

        tahunInput.addEventListener('input', hitungPremiMobil);
        hargaInput.addEventListener('input', hitungPremiMobil);
    }

    // Asuransi Kesehatan
    if (productId == 1) {
        const tglLahirInput = document.getElementById('tanggal-lahir-kesehatan');
        const merokokInput = document.getElementById('merokok-input');
        const hipertensiInput = document.getElementById('hipertensi-input');
        const diabetesInput = document.getElementById('diabetes-input');
        const formKesehatan = document.getElementById('purchase-form-kesehatan');
        const premiDisplay = document.getElementById('harga-premi-kesehatan');
        const checkoutButton = document.querySelector('#form-asuransi-kesehatan .button');

        function hitungPremiKesehatan() {
            const jawabanMerokok = merokokInput.value.toLowerCase().trim();
            const jawabanHipertensi = hipertensiInput.value.toLowerCase().trim();
            const jawabanDiabetes = diabetesInput.value.toLowerCase().trim();

            const k1 = (jawabanMerokok === 'ya') ? 1 : 0;
            const k2 = (jawabanHipertensi === 'ya') ? 1 : 0;
            const k3 = (jawabanDiabetes === 'ya') ? 1 : 0;
            
            const tglLahir = new Date(tglLahirInput.value);
            if (isNaN(tglLahir.getTime())) {
                premiDisplay.textContent = 'Rp 0';
                return;
            }
            
            const umur = new Date().getFullYear() - tglLahir.getFullYear();
            let m = 0;
            if (umur <= 20) { m = 0.1; }
            else if (umur <= 35) { m = 0.2; }
            else if (umur <= 50) { m = 0.25; }
            else { m = 0.4; }

            const P = 2000000;
            const hargaPremi = P + (m * P) + (k1 * 0.5 * P) + (k2 * 0.4 * P) + (k3 * 0.5 * P);
            
            premiDisplay.textContent = formatRupiah(hargaPremi);
            checkoutButton.href = `checkout.html?id=${productId}&premi=${hargaPremi}`;
        }
        
        formKesehatan.addEventListener('input', hitungPremiKesehatan);
    }
    
    //Asuransi Jiwa
    if (productId == 3) {
        const formJiwa = document.getElementById('purchase-form-jiwa');
        const tglLahirInput = document.getElementById('tanggal-lahir-jiwa');
        const pertanggunganInput = document.getElementById('besaran-pertanggungan');
        const premiDisplay = document.getElementById('harga-premi-jiwa');
        const checkoutButton = document.querySelector('#form-asuransi-jiwa .button');

        function hitungPremiJiwa() {
            const t = parseFloat(pertanggunganInput.value);
            const tglLahir = new Date(tglLahirInput.value);

            if (isNaN(t) || isNaN(tglLahir.getTime())) {
                premiDisplay.textContent = 'Rp 0';
                return;
            }

            const umur = new Date().getFullYear() - tglLahir.getFullYear();
            let m = 0;
            if (umur <= 30) { m = 0.002; }
            else if (umur <= 50) { m = 0.004; }
            else { m = 0.01; }

            const hargaPremi = m * t;
            
            premiDisplay.textContent = formatRupiah(hargaPremi);
            checkoutButton.href = `checkout.html?id=${productId}&premi=${hargaPremi}`;
        }
        
        formJiwa.addEventListener('input', hitungPremiJiwa);
    }
});