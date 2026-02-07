<?php
include "../api/generate_token.php";
$data = json_decode(ob_get_clean(), true);

$url = "https://yourdomain.com/scan.html?token=".$data['token'];

echo "<h3>QR Absensi</h3>";
echo "<img src='https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=$url'>";
