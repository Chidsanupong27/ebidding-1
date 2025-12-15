<?php 

require_once __DIR__ . '/../controllers/ApprovalController.php';

$controller = new ApprovalController();
$controller->getApprovalStatusByBidding($id);






?>