let saldo = 1000000;

function PROSESATM() {
    let menu = document.getElementById("menu").value;
    let jumlah = Number(document.getElementById("Jumlah").value) || 0;
    let hasil = "";

    if (menu === "cek") {
        hasil = "Saldo anda: Rp" + saldo;
    } else if (menu === "tarik") {
        if (jumlah > 0 && jumlah <= saldo) {
            saldo -= jumlah;
            hasil = "Penarikan berhasil. Saldo sekarang: Rp" + saldo;
        } else {
            hasil = "Saldo tidak cukup atau jumlah tidak valid.";
        }
    } else if (menu === "setor") {
        if (jumlah > 0) {
            saldo += jumlah;
            hasil = "Setoran berhasil. Saldo sekarang: Rp" + saldo;
        } else {
            hasil = "Jumlah tidak valid.";
        }
    }

    document.getElementById("hasil").innerText = hasil;
}
