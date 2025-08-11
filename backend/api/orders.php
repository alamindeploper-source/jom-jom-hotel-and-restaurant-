<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require_once '../config/database.php';

class OrderAPI {
    private $db;
    private $connection;
    
    public function __construct() {
        $this->db = new Database();
        $this->connection = $this->db->getConnection();
    }
    
    // Create new order
    public function createOrder($data) {
        try {
            // Start transaction
            $this->connection->beginTransaction();
            
            // Insert order
            $query = "INSERT INTO orders (customer_name, customer_email, customer_phone, customer_address, total_amount) 
                     VALUES (:customer_name, :customer_email, :customer_phone, :customer_address, :total_amount)";
            
            $stmt = $this->connection->prepare($query);
            
            $stmt->bindParam(':customer_name', $data['customerName']);
            $stmt->bindParam(':customer_email', $data['email']);
            $stmt->bindParam(':customer_phone', $data['phone']);
            $stmt->bindParam(':customer_address', $data['location']);
            
            // Extract price from totalPrice string (remove ৳ symbol)
            $totalAmount = floatval(str_replace('৳', '', $data['totalPrice']));
            $stmt->bindParam(':total_amount', $totalAmount);
            
            $stmt->execute();
            $orderId = $this->connection->lastInsertId();
            
            // Insert order item
            $itemQuery = "INSERT INTO order_items (order_id, menu_item_id, item_name, item_price, quantity, subtotal) 
                         VALUES (:order_id, :menu_item_id, :item_name, :item_price, :quantity, :subtotal)";
            
            $itemStmt = $this->connection->prepare($itemQuery);
            
            // For now, we'll use 1 as menu_item_id since we don't have the actual item ID
            $menuItemId = 1;
            $itemPrice = $totalAmount / intval($data['quantity']);
            $subtotal = $totalAmount;
            
            $itemStmt->bindParam(':order_id', $orderId);
            $itemStmt->bindParam(':menu_item_id', $menuItemId);
            $itemStmt->bindParam(':item_name', $data['itemName']);
            $itemStmt->bindParam(':item_price', $itemPrice);
            $itemStmt->bindParam(':quantity', $data['quantity']);
            $itemStmt->bindParam(':subtotal', $subtotal);
            
            $itemStmt->execute();
            
            // Commit transaction
            $this->connection->commit();
            
            return [
                'success' => true,
                'message' => 'Order created successfully',
                'order_id' => $orderId
            ];
            
        } catch(Exception $e) {
            // Rollback transaction
            $this->connection->rollback();
            
            return [
                'success' => false,
                'message' => 'Error creating order: ' . $e->getMessage()
            ];
        }
    }
    
    // Get all orders
    public function getAllOrders() {
        try {
            $query = "SELECT o.*, GROUP_CONCAT(CONCAT(oi.item_name, ' x', oi.quantity) SEPARATOR ', ') as items
                     FROM orders o 
                     LEFT JOIN order_items oi ON o.id = oi.order_id 
                     GROUP BY o.id 
                     ORDER BY o.created_at DESC";
            
            $stmt = $this->connection->prepare($query);
            $stmt->execute();
            
            $orders = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            return [
                'success' => true,
                'data' => $orders
            ];
            
        } catch(Exception $e) {
            return [
                'success' => false,
                'message' => 'Error fetching orders: ' . $e->getMessage()
            ];
        }
    }
    
    // Update order status
    public function updateOrderStatus($orderId, $status) {
        try {
            $query = "UPDATE orders SET status = :status, updated_at = CURRENT_TIMESTAMP WHERE id = :order_id";
            
            $stmt = $this->connection->prepare($query);
            $stmt->bindParam(':status', $status);
            $stmt->bindParam(':order_id', $orderId);
            
            if ($stmt->execute()) {
                return [
                    'success' => true,
                    'message' => 'Order status updated successfully'
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Failed to update order status'
                ];
            }
            
        } catch(Exception $e) {
            return [
                'success' => false,
                'message' => 'Error updating order status: ' . $e->getMessage()
            ];
        }
    }
    
    // Delete order
    public function deleteOrder($orderId) {
        try {
            $query = "DELETE FROM orders WHERE id = :order_id";
            
            $stmt = $this->connection->prepare($query);
            $stmt->bindParam(':order_id', $orderId);
            
            if ($stmt->execute()) {
                return [
                    'success' => true,
                    'message' => 'Order deleted successfully'
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Failed to delete order'
                ];
            }
            
        } catch(Exception $e) {
            return [
                'success' => false,
                'message' => 'Error deleting order: ' . $e->getMessage()
            ];
        }
    }
}

// Handle request
$orderAPI = new OrderAPI();
$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        echo json_encode($orderAPI->getAllOrders());
        break;
        
    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode($orderAPI->createOrder($data));
        break;
        
    case 'PUT':
        $data = json_decode(file_get_contents("php://input"), true);
        if (isset($data['order_id']) && isset($data['status'])) {
            echo json_encode($orderAPI->updateOrderStatus($data['order_id'], $data['status']));
        } else {
            echo json_encode(['success' => false, 'message' => 'Missing required parameters']);
        }
        break;
        
    case 'DELETE':
        if (isset($_GET['id'])) {
            echo json_encode($orderAPI->deleteOrder($_GET['id']));
        } else {
            echo json_encode(['success' => false, 'message' => 'Order ID required']);
        }
        break;
        
    default:
        echo json_encode(['success' => false, 'message' => 'Method not allowed']);
        break;
}
?>
