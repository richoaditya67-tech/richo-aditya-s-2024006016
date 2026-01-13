// Jawaban benar per soal
const jawabanBenar = {
  1: "B",
  2: "B",
  3: "C",
  4: "B",
  5: "A",
  6: "A",
  7: "B",
  8: "B",
  9: "B",
  10: "A"
};

function jawab(noSoal, pilihan) {
  let hasil = document.getElementById("hasil" + noSoal);

  if (jawabanBenar[noSoal] === pilihan) {
    hasil.innerHTML = "✅ Benar!";
    hasil.style.color = "green";
  } else {
    hasil.innerHTML = "❌ Salah!";
    hasil.style.color = "red";
  }
}

// Scroll materi
function scrollMateri() {
  document.getElementById("materi").scrollIntoView({ behavior: "smooth" });
}
