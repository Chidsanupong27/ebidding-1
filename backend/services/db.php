<?php
$serverName = "127.0.0.1,14331";
$dbName = "ebidding";
$username = "sa";
$password = "Sa@12345678"; // ต้องตรงกับที่ตั้งใน SSMS

try {
    $conn = new PDO(
        "sqlsrv:Server=$serverName;Database=$dbName;TrustServerCertificate=true",
        $username,
        $password
    );
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
}
