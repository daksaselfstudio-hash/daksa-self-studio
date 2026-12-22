function salinRekening() {
  const norek = document.getElementById("norek-bni").innerText;
  const tombol = document.getElementById("btn-salin");

  navigator.clipboard.writeText(norek).then(() => {
    tombol.innerText = "Tersalin!";
    tombol.classList.add("copied");

    setTimeout(() => {
      tombol.innerText = "Salin";
      tombol.classList.remove("copied");
    }, 2000);
  });
}

function kirimFixBooking() {
  const nama = document.getElementById("fb-nama").value.trim() || "-";
  const jadwal = document.getElementById("fb-jadwal").value.trim() || "-";
  const bg = document.getElementById("fb-bg").value.trim() || "-";
  const paket = document.getElementById("fb-paket").value.trim() || "-";
  const orang = document.getElementById("fb-orang").value.trim() || "-";
  const tambahan = document.getElementById("fb-tambahan").value.trim() || "-";

  const pesan =
    `Halo Admin @daksa.studio_, berikut data Fix Booking saya:\n\n` +
    `Nama : ${nama}\n` +
    `Tanggal/Jam booking : ${jadwal}\n` +
    `Warna background : ${bg}\n` +
    `Paket yang di ambil : ${paket}\n` +
    `Jumlah orang : ${orang}\n` +
    `Tambahan diluar paket : ${tambahan}\n\n` +
    `Berikut saya lampirkan bukti pembayaran DP 50% / konfirmasi bayar di studio:`;

  const nomorWA = "6285163107510";
  
const domainWA = "https://wa" + ".me/";
  const url = domainWA + nomorWA + "?text=" + encodeURIComponent(pesan);
  window.location.href = url;
}