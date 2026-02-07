<?php
$token = bin2hex(random_bytes(8));
$expire = time() + (5 * 60);

echo json_encode([
  "token" => $token,
  "expire" => $expire
]);
