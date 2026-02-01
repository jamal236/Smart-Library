let no = 1;

function tambahBuku() {
    let judul = document.getElementById("judul").value;
    let penulis = document.getElementById("penulis").value;

    if (judul === "" || penulis === "") {
        alert("Judul dan Penulis tidak boleh kosong!");
        return;
    }

    let tabel = document.getElementById("daftarBuku");
    let baris = tabel.insertRow();

    baris.insertCell(0).innerHTML = no++;
    baris.insertCell(1).innerHTML = judul;
    baris.insertCell(2).innerHTML = penulis;

    document.getElementById("judul").value = "";
    document.getElementById("penulis").value = "";
}
