<?php
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}

$adminUsername = $argv[1] ?? '';
if (!preg_match('/^[A-Za-z0-9._-]{3,64}$/', $adminUsername)) {
    fwrite(STDERR, "Pemakaian: php reset_admin_password.php <username>\n");
    exit(1);
}

require_once __DIR__ . '/../config/database.php';

$find = $pdo->prepare('SELECT id FROM admin_users WHERE username = ? AND is_active = 1 LIMIT 1');
$find->execute([$adminUsername]);
$adminId = $find->fetchColumn();
if ($adminId === false) {
    $databaseName = (string) $pdo->query('SELECT DATABASE()')->fetchColumn();
    fwrite(STDERR, "Akun admin aktif '$adminUsername' tidak ditemukan di database '$databaseName'.\n");
    exit(1);
}

fwrite(STDOUT, "Password baru (minimal 12 karakter; input terlihat di terminal): ");
$password = fgets(STDIN);
fwrite(STDOUT, "Ulangi password: ");
$confirmation = fgets(STDIN);
if ($password === false || $confirmation === false) {
    fwrite(STDERR, "Password dan konfirmasi wajib diisi melalui input standar.\n");
    exit(1);
}
$password = rtrim($password, "\r\n");
$confirmation = rtrim($confirmation, "\r\n");
if (strlen($password) < 12 || !hash_equals($password, $confirmation)) {
    fwrite(STDERR, "Password harus minimal 12 karakter dan kedua input harus sama.\n");
    exit(1);
}

$update = $pdo->prepare('UPDATE admin_users SET password_hash = ? WHERE id = ?');
$update->execute([password_hash($password, PASSWORD_DEFAULT), $adminId]);
fwrite(STDOUT, "Password admin berhasil direset.\n");
