<?php
$server = "127.0.0.1,14331";
$db = "test_php";
$user = "sa";
$pass = "Sa@12345678"; // ใช้รหัสที่คุณ reset ล่าสุด

try {
    $pdo = new PDO(
        "sqlsrv:Server=$server;Database=$db;TrustServerCertificate=true",
        $user,
        $pass
    );
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    echo " CONNECT OK<br>";

    $stmt = $pdo->query("SELECT * FROM hello");
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo "<pre>";
    print_r($rows);
    echo "</pre>";

} catch (PDOException $e) {
    echo "ERROR: " . $e->getMessage();
}
