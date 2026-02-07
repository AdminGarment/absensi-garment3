let html5QrCode;

function startQR() {
  const qrRegion = document.getElementById("reader");

  html5QrCode = new Html5Qrcode("reader");

  const config = {
    fps: 10,
    qrbox: { width: 250, height: 250 }
  };

  html5QrCode.start(
    { facingMode: "environment" }, // kamera belakang
    config,
    onScanSuccess,
    onScanError
  );
}

function onScanSuccess(decodedText) {
  html5QrCode.stop().then(() => {
    window.location.href = "scan.html?token=" + encodeURIComponent(decodedText);
  });
}

function onScanError(error) {
  // sengaja dikosongkan biar ringan
  // console.log(error);
}

document.addEventListener("DOMContentLoaded", startQR);
