<?php
$serverName = "localhost\MSSQLSERVER02";
$database = "affiliate_dashboard";
$username = "tapfiliate";
$password = "leyla123";

try {
    $conn = new PDO("sqlsrv:Server=$serverName;Database=$database", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
   
} catch (PDOException $e) {
    die("Connection failed: " . $e->getMessage());
}
?>