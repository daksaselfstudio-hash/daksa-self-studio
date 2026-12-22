function bukaKategori(idTab, tombolAktif) {
  const semuaPanel = document.querySelectorAll('.tab-panel');
  semuaPanel.forEach(panel => {
    panel.classList.remove('active');
  });

  const semuaTombol = document.querySelectorAll('.pill-btn');
  semuaTombol.forEach(btn => {
    btn.classList.remove('active');
  });

  const targetPanel = document.getElementById(idTab);
  if (targetPanel) {
    targetPanel.classList.add('active');
  }

  if (tombolAktif) {
    tombolAktif.classList.add('active');
  }
}