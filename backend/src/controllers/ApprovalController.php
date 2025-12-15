<?php
require_once __DIR__ . '/../../services/db.php';

class ApprovalController
{
    public function getApprovalStatusByBidding($biddingId)
    {
        global $conn;

        
        if (!$conn) {
            http_response_code(500);
            echo json_encode([
                "error" => true,
                "message" => "Database connection not found"
            ]);
            exit;
        }

        try {
            $sql = "
                SELECT 
                    s.Stage_Name,
                    bas.ApproveResult,
                    bas.Updated_At,
                    bas.Updated_By
                FROM dbo.Bidding_ApprovalStage bas
                INNER JOIN dbo.Approval_Stage s
                    ON bas.ApprovalStatus_ID = s.ApprovalStatus_ID
                WHERE bas.Bidding_ID = :id
                ORDER BY s.Stage_Order
            ";

            $stmt = $conn->prepare($sql);
            $stmt->execute([
                ':id' => $biddingId
            ]);

            $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

            // ✅ ส่ง JSON โครงสร้างชัดเจนให้ frontend
            echo json_encode([
                "biddingId" => $biddingId,
                "stages" => $rows
            ]);

        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                "error" => true,
                "message" => $e->getMessage()
            ]);
        }
    }
}
