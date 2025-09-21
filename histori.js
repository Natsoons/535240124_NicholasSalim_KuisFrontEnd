document.addEventListener('DOMContentLoaded', function() {
    
    const histori = JSON.parse(localStorage.getItem('historiPembelian')) || [];
    
    const tabelBody = document.getElementById('histori-body');
    const pesanKosong = document.getElementById('pesan-kosong');

    if (histori.length === 0) {
        pesanKosong.style.display = 'block';
    } else {
        histori.forEach(item => {
            const baris = document.createElement('tr');
            
            baris.innerHTML = `
                <td>${item.namaProduk}</td>
                <td>${item.jenis}</td>
                <td>${item.tanggal}</td>
                <td>${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(item.harga)}</td>
                <td><span class="status-lunas">${item.status}</span></td>
            `;
            
            tabelBody.appendChild(baris);
        });
    }
});