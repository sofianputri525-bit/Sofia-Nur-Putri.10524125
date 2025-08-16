document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-transaksi");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const nama = form.querySelector("#nama").value.trim();
        const alamat = form.querySelector("#alamat").value.trim();
        
        const varianWangi = Array.from(form.querySelectorAll("input[name='varianWangi']:checked")).map(c => c.value);
        const varianUkuranCheckboxes = Array.from(form.querySelectorAll("input[name='varianUkuranKemasan']:checked"));
        const kategori = Array.from(form.querySelectorAll("input[name='kategori']:checked")).map(c => c.value);

        const pesananList = [];
        let totalBayar = 0;
        let totalJumlahItem = 0;

        if (!nama || !alamat || varianWangi.length === 0 || kategori.length === 0) {
            alert("Harap lengkapi semua data: Nama, Alamat, dan pilih minimal satu Kategori dan satu Varian Wangi.");
            return;
        }

        varianUkuranCheckboxes.forEach(ukuranCheckbox => {
            const jumlahInputId = `jumlah_${ukuranCheckbox.id}`;
            const jumlahInput = document.getElementById(jumlahInputId);
            const jumlah = parseInt(jumlahInput?.value) || 0;
            
            if (jumlah > 0) {
                const harga = Number(ukuranCheckbox.dataset.harga);
                const namaUkuran = ukuranCheckbox.labels[0].textContent.split(' Rp')[0];
                const subtotal = harga * jumlah;

                pesananList.push(`${namaUkuran} (${jumlah} botol) = Rp ${subtotal.toLocaleString('id-ID')}`);
                totalBayar += subtotal;
                totalJumlahItem += jumlah;
            }
        });
        
        if (totalJumlahItem === 0) {
            alert("Harap masukkan jumlah pesanan lebih dari 0 untuk setidaknya satu varian ukuran.");
            return;
        }

        pesananList.unshift(`Kategori: ${kategori.join(", ")}`, `Varian Wangi: ${varianWangi.join(", ")}`);

        const query = new URLSearchParams({
            nama,
            alamat,
            pesanan: pesananList.join(" || "),
            total: totalBayar
        });

        window.location.href = `invoice.html?${query.toString()}`;
    });
});
