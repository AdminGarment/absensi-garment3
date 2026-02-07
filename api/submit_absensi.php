<?php
include "config.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!$data['token']) {
  echo json_encode(["message"=>"QR tidak valid"]);
  exit;
}

$payload = [
  "nik" => $data['nik'],
  "nama" => $data['nama'],
  "departemen" => $data['departemen'],
  "line" => $data['line'],
  "lat" => $data['lat'],
  "lng" => $data['lng'],
  "time" => date("Y-m-d H:i:s")
];

$options = [
  "http" => [
    "header" => "Content-Type: application/json",
    "method" => "POST",
    "content" => json_encode($payload)
  ]
];

file_get_contents(SPREADSHEET_URL, false, stream_context_create($options));

echo json_encode(["message"=>"Absensi berhasil"]);
