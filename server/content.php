<?php // Upload next to api.php and db.php. Set the admin password below.
const ADMIN_PASSWORD = '1234';
header('Access-Control-Allow-Origin: *');  header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;
require_once 'db.php';
if (($_POST['action'] ?? '') === 'upload') {
  $bad = function ($m) { echo json_encode(['success' => false, 'message' => $m]); exit; };
  if (ADMIN_PASSWORD === '' || !hash_equals(ADMIN_PASSWORD, (string)($_POST['password'] ?? ''))) $bad('Wrong password');
  $f = $_FILES['photo'] ?? null;
  if (!$f || $f['error'] !== UPLOAD_ERR_OK || $f['size'] > 3000000) $bad('Choose a photo under 3 MB');
  $info = getimagesize($f['tmp_name']);
  $ext = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'][$info['mime'] ?? ''] ?? null;
  if (!$ext) $bad('Only JPG, PNG or WEBP');
  $dir = __DIR__ . '/../images/uploads/';   // website images folder
  if (!is_dir($dir)) mkdir($dir, 0755, true);
  $name = bin2hex(random_bytes(8)) . '.' . $ext;
  if (!move_uploaded_file($f['tmp_name'], $dir . $name)) $bad('Could not save the photo');
  echo json_encode(['success' => true, 'url' => '/images/uploads/' . $name]); exit;
}
$in = json_decode(file_get_contents('php://input'), true) ?: [];
$action = $in['action'] ?? '';
function reply($d) { echo json_encode($d); exit; }
if ($action === 'enquiry') {
  $conn->query('CREATE TABLE IF NOT EXISTS enquiries (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100), mobile VARCHAR(10), email VARCHAR(150), message TEXT, created TIMESTAMP DEFAULT CURRENT_TIMESTAMP)');
  if (!empty($in['website']) || empty($in['name']) || !preg_match('/^[6-9]\d{9}$/', $in['mobile'] ?? '')) reply(['success' => false, 'message' => 'Check your details']);
  $s = $conn->prepare('INSERT INTO enquiries (name, mobile, email, message) VALUES (?, ?, ?, ?)');
  $email = $in['email'] ?? '';  $message = $in['message'] ?? '';
  $s->bind_param('ssss', $in['name'], $in['mobile'], $email, $message);
  reply(['success' => $s->execute()]);
}
$conn->query('CREATE TABLE IF NOT EXISTS site_content (id TINYINT PRIMARY KEY, data LONGTEXT)');
if ($action === 'save') {
  if (ADMIN_PASSWORD === '' || !hash_equals(ADMIN_PASSWORD, (string)($in['password'] ?? ''))) reply(['success' => false, 'message' => 'Wrong password']);
  $json = json_encode($in['data']);
  $s = $conn->prepare('REPLACE INTO site_content VALUES (1, ?)');
  $s->bind_param('s', $json);
  reply(['success' => $s->execute()]);
}
$row = $conn->query('SELECT data FROM site_content WHERE id = 1')->fetch_row();
reply(['data' => $row ? json_decode($row[0]) : null]);