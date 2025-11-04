// Menjalankan kode setelah semua konten HTML dimuat
document.addEventListener('DOMContentLoaded', function () {
    
    // --- Logika Halaman Login (index.html) ---
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault(); 
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            let userFound = false;
            for (let i = 0; i < dataPengguna.length; i++) {
                if (dataPengguna[i].email === email && dataPengguna[i].password === password) {
                    userFound = true;
                    break;
                }
            }

            if (userFound) {
                alert('Login Berhasil!');
                window.location.href = 'dashboard.html';
            } else {
                alert('Email/password yang anda masukkan salah');
            }
        });
    }

    // --- Logika Modal (Lupa Password & Daftar) ---
    const modalLinks = document.querySelectorAll('.modal-link');
    const closeButtons = document.querySelectorAll('.close-btn');
    const modalOverlays = document.querySelectorAll('.modal-overlay');

    modalLinks.forEach(link => {
        link.addEventListener('click', function () {
            const modalId = this.getAttribute('data-modal-id');
            document.getElementById(modalId).style.display = 'flex';
        });
    });

    closeButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            this.closest('.modal-overlay').style.display = 'none';
        });
    });

    modalOverlays.forEach(overlay => {
        overlay.addEventListener('click', function (e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });
    });


    // --- Logika Halaman Dashboard (dashboard.html) ---
    const greetingElement = document.getElementById('greeting');
    if (greetingElement) {
        const jam = new Date().getHours();
        let sapaan = '';

        if (jam < 11) {
            sapaan = 'Selamat Pagi';
        } else if (jam < 15) {
            sapaan = 'Selamat Siang';
        } else if (jam < 18) {
            sapaan = 'Selamat Sore';
        } else {
            sapaan = 'Selamat Malam';
        }
        greetingElement.textContent = sapaan + ', Selamat Datang!';
    }


    // --- Logika Halaman Stok (stok.html) ---
    const katalogTbody = document.getElementById('katalog-tbody');
    
    // Fungsi untuk menampilkan data katalog ke tabel
    function tampilkanKatalog() {
        if (!katalogTbody) return; 
        
        katalogTbody.innerHTML = ''; 
        
        dataKatalogBuku.forEach(buku => {
            const baris = `
                <tr>
                    <td><img src="${buku.cover}" alt="${buku.namaBarang}"></td>
                    <td>${buku.kodeBarang}</td>
                    <td>${buku.namaBarang}</td>
                    <td>${buku.jenisBarang}</td>
                    <td>${buku.edisi}</td>
                    <td>${buku.stok}</td>
                    <td>${buku.harga}</td>
                    <td>
                        <button class="btn btn-beli" data-kode="${buku.kodeBarang}">Beli</button>
                    </td>
                </tr>
            `;
            katalogTbody.innerHTML += baris;
        });
    }
    
    tampilkanKatalog();

    if (katalogTbody) {
        katalogTbody.addEventListener('click', function(e) {
            if (e.target.classList.contains('btn-beli')) {
                const kodeBarang = e.target.getAttribute('data-kode');
                const bukuDibeli = dataKatalogBuku.find(buku => buku.kodeBarang === kodeBarang);
                
                if (bukuDibeli) {
                    let keranjang = localStorage.getItem('keranjang');
                    keranjang = keranjang ? JSON.parse(keranjang) : [];
                    keranjang.push(bukuDibeli);
                    localStorage.setItem('keranjang', JSON.stringify(keranjang));
                    alert(`${bukuDibeli.namaBarang} telah ditambahkan ke keranjang!`);
                }
            }
        });
    }

    // Logika untuk menambah baris stok baru
    const formTambahStok = document.getElementById('form-tambah-stok');
    if (formTambahStok) {
        formTambahStok.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const kode = document.getElementById('kodeBarang').value;
            const nama = document.getElementById('namaBarang').value;
            const jenis = document.getElementById('jenisBarang').value;
            const edisi = document.getElementById('edisi').value;
            const stok = document.getElementById('stok').value;
            const harga = document.getElementById('harga').value;
            
            const barisBaru = document.createElement('tr');
            barisBaru.innerHTML = `
                <td>(Baru)</td>
                <td>${kode}</td>
                <td>${nama}</td>
                <td>${jenis}</td>
                <td>${edisi}</td>
                <td>${stok}</td>
                <td>${harga}</td>
                <td>(N/A)</td> 
            `;
            
            katalogTbody.appendChild(barisBaru);
            formTambahStok.reset();
        });
    }


    // --- Logika Halaman Tracking (tracking.html) ---
    const formTracking = document.getElementById('form-tracking');
    const hasilTracking = document.getElementById('hasil-tracking');

    function getCombinedTrackingData() {
        let dataGabungan = { ...dataTracking }; 
        const dataLokal = localStorage.getItem('dataTrackingLokal');
        
        if (dataLokal) {
            dataGabungan = { ...dataGabungan, ...JSON.parse(dataLokal) };
        }
        return dataGabungan;
    }

    if (formTracking) {
        const dataTrackingLokal = getCombinedTrackingData();

        formTracking.addEventListener('submit', function (e) {
            e.preventDefault(); 
            
            const nomorDO = document.getElementById('nomor-do').value;
            const data = dataTrackingLokal[nomorDO]; 
            
            if (data) {
                document.getElementById('nama-pemesan').textContent = data.nama; 
                document.getElementById('status-pengiriman').textContent = data.status; 
                document.getElementById('ekspedisi').textContent = data.ekspedisi; 
                document.getElementById('tgl-kirim').textContent = data.tanggalKirim; 
                document.getElementById('paket').textContent = data.paket; 
                document.getElementById('total').textContent = data.total; 
                
                const listPerjalanan = document.getElementById('list-perjalanan');
                listPerjalanan.innerHTML = ''; 
                
                data.perjalanan.forEach(item => {
                    const li = `
                        <li>
                            <span class="waktu">${item.waktu}</span>
                            <span class="keterangan">${item.keterangan}</span>
                        </li>
                    `;
                    listPerjalanan.innerHTML += li;
                });

                hasilTracking.style.display = 'block';
            } else {
                alert('Nomor Delivery Order tidak ditemukan.');
                hasilTracking.style.display = 'none'; 
            }
        });
    }

    // --- Logika Halaman Checkout (checkout.html) ---
    const formCheckout = document.getElementById('form-checkout');
    const ringkasanItems = document.getElementById('ringkasan-items');

    function tampilkanRingkasanPesanan() {
        const totalHargaElem = document.getElementById('total-harga');
        if (!ringkasanItems) return; 

        let keranjang = localStorage.getItem('keranjang');
        keranjang = keranjang ? JSON.parse(keranjang) : [];

        if (keranjang.length === 0) {
            ringkasanItems.innerHTML = '<p>Keranjang Anda kosong.</p>';
            totalHargaElem.textContent = 'Rp 0';
            return;
        }

        ringkasanItems.innerHTML = ''; 
        let totalHarga = 0;

        keranjang.forEach((item, index) => {
            const itemHTML = `
                <div class="ringkasan-item">
                    <span>${item.namaBarang}</span>
                    <span>${item.harga}</span>
                    <button class="btn-hapus" data-index="${index}">Hapus</button>
                </div>
            `;
            ringkasanItems.innerHTML += itemHTML;
            
            let harga = item.harga.replace('Rp ', '').replace(/\./g, ''); 
            totalHarga += parseInt(harga);
        });
        
        const formatter = new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        });
        
        totalHargaElem.textContent = formatter.format(totalHarga).replace('Rp', 'Rp ');
    }
    
    tampilkanRingkasanPesanan();

    if (ringkasanItems) {
        ringkasanItems.addEventListener('click', function(e) {
            if (e.target.classList.contains('btn-hapus')) {
                const indexToRemove = parseInt(e.target.getAttribute('data-index'), 10);
                let keranjang = JSON.parse(localStorage.getItem('keranjang'));
                keranjang.splice(indexToRemove, 1);
                localStorage.setItem('keranjang', JSON.stringify(keranjang));
                tampilkanRingkasanPesanan();
            }
        });
    }


    if (formCheckout) {
        formCheckout.addEventListener('submit', function(e) {
            e.preventDefault();

            const namaPemesan = document.getElementById('nama').value;
            if (!namaPemesan) {
                alert('Harap isi Nama Lengkap.');
                return;
            }
            
            let keranjang = localStorage.getItem('keranjang');
            keranjang = keranjang ? JSON.parse(keranjang) : [];

            if (keranjang.length === 0) {
                alert('Keranjang Anda kosong. Silakan pilih buku terlebih dahulu.');
                return;
            }

            const nomorDOBaru = "2023" + Math.floor(Math.random() * 9000 + 1000);
            const totalHarga = document.getElementById('total-harga').textContent;
            
            const pesananBaru = {
                nomorDO: nomorDOBaru,
                nama: namaPemesan,
                status: "Pesanan Diproses",
                ekspedisi: "JNT",
                tanggalKirim: new Date().toISOString().split('T')[0],
                paket: "REGULLER",
                total: totalHarga, 
                perjalanan: [
                    {
                        waktu: new Date().toLocaleString(),
                        keterangan: "Pesanan baru telah dibuat oleh pemesan."
                    }
                ]
            };

            let dataLokal = localStorage.getItem('dataTrackingLokal');
            dataLokal = dataLokal ? JSON.parse(dataLokal) : {};

            dataLokal[nomorDOBaru] = pesananBaru;
            localStorage.setItem('dataTrackingLokal', JSON.stringify(dataLokal));
            localStorage.removeItem('keranjang');
            
            alert(`Pesanan Berhasil Dibuat!\n\nNomor Delivery Order Anda adalah: ${nomorDOBaru}\n\nGunakan nomor ini di halaman Tracking.`);

            formCheckout.reset();
            tampilkanRingkasanPesanan(); 
        });
    }
    
    // --- BARU: Logika Halaman History (history.html) ---
    const historyTbody = document.getElementById('history-tbody');
    
    // Fungsi untuk menampilkan history
    function tampilkanHistory() {
        if (!historyTbody) return; // Hanya jalankan di halaman history
        
        historyTbody.innerHTML = ''; // Kosongkan tabel
        
        const dataGabungan = getCombinedTrackingData(); // Ambil semua data tracking (asli + lokal)
        const dataLokal = JSON.parse(localStorage.getItem('dataTrackingLokal') || '{}');

        // Balik urutan agar pesanan terbaru di atas (Opsional tapi bagus)
        const allOrders = Object.values(dataGabungan).reverse();
        
        allOrders.forEach(order => {
            // Cek apakah order ini ada di localStorage (berarti bisa dihapus)
            let tombolHapus = '';
            if (dataLokal[order.nomorDO]) {
                tombolHapus = `<button class="btn-hapus" data-do="${order.nomorDO}">Hapus</button>`;
            }

            const baris = `
                <tr>
                    <td>${order.nomorDO}</td>
                    <td>${order.nama}</td>
                    <td>${order.tanggalKirim}</td>
                    <td>${order.total}</td>
                    <td>${order.status}</td>
                    <td>${tombolHapus}</td>
                </tr>
            `;
            historyTbody.innerHTML += baris;
        });
    }
    
    // Panggil fungsi saat halaman history dimuat
    tampilkanHistory();
    
    // Tambahkan event listener untuk hapus history
    if (historyTbody) {
        historyTbody.addEventListener('click', function(e) {
            // Cek jika tombol hapus diklik
            if (e.target.classList.contains('btn-hapus')) {
                const nomorDO = e.target.getAttribute('data-do');
                
                // Ambil data dari localStorage
                let dataLokal = JSON.parse(localStorage.getItem('dataTrackingLokal'));
                
                // Hapus data berdasarkan nomor DO
                delete dataLokal[nomorDO];
                
                // Simpan kembali data yang sudah diubah
                localStorage.setItem('dataTrackingLokal', JSON.stringify(dataLokal));
                
                // Muat ulang (refresh) tabel
                tampilkanHistory(); 
            }
        });
    }

});