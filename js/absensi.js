const urlParams = new URLSearchParams(window.location.search);
document.getElementById("token").value = urlParams.get("token");

document.getElementById("absenForm").addEventListener("submit", function(e){
  e.preventDefault();

  getLocation((lat, lng) => {
    fetch("api/submit_absensi.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token: document.getElementById("token").value,
        nik: nik.value,
        nama: nama.value,
        departemen: departemen.value,
        line: line.value,
        lat: lat,
        lng: lng
      })
    })
    .then(res => res.json())
    .then(res => {
      document.getElementById("status").innerText = res.message;
    });
  });
});
