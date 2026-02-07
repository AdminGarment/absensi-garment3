function getLocation(callback) {
  if (!navigator.geolocation) {
    alert("GPS tidak didukung");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    pos => {
      callback(pos.coords.latitude, pos.coords.longitude);
    },
    () => alert("GPS wajib diaktifkan")
  );
}
