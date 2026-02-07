<?php
$data = json_decode(file_get_contents("php://input"), true);

if (empty($data['token'])) {
  echo json_encode(["valid" => false]);
  exit;
}

echo json_encode(["valid" => true]);
