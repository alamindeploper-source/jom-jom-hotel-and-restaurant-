<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require_once '../config/database.php';

class MenuAPI {
    private $db;
    private $connection;
    
    public function __construct() {
        $this->db = new Database();
        $this->connection = $this->db->getConnection();
    }
    
    // Get all menu items
    public function getAllMenuItems() {
        try {
            $query = "SELECT m.*, c.name as category_name, c.name_bn as category_name_bn 
                     FROM menu_items m 
                     LEFT JOIN categories c ON m.category_id = c.id 
                     WHERE m.status = 'active' 
                     ORDER BY c.id, m.name";
            
            $stmt = $this->connection->prepare($query);
            $stmt->execute();
            
            $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            return [
                'success' => true,
                'data' => $items
            ];
            
        } catch(Exception $e) {
            return [
                'success' => false,
                'message' => 'Error fetching menu items: ' . $e->getMessage()
            ];
        }
    }
    
    // Get menu items by category
    public function getMenuItemsByCategory($categoryName) {
        try {
            $query = "SELECT m.* 
                     FROM menu_items m 
                     LEFT JOIN categories c ON m.category_id = c.id 
                     WHERE c.name = :category_name AND m.status = 'active' 
                     ORDER BY m.name";
            
            $stmt = $this->connection->prepare($query);
            $stmt->bindParam(':category_name', $categoryName);
            $stmt->execute();
            
            $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            return [
                'success' => true,
                'data' => $items
            ];
            
        } catch(Exception $e) {
            return [
                'success' => false,
                'message' => 'Error fetching menu items: ' . $e->getMessage()
            ];
        }
    }
    
    // Create new menu item
    public function createMenuItem($data) {
        try {
            // Get category ID from category name
            $categoryQuery = "SELECT id FROM categories WHERE name = :category_name";
            $categoryStmt = $this->connection->prepare($categoryQuery);
            $categoryStmt->bindParam(':category_name', $data['category']);
            $categoryStmt->execute();
            $categoryResult = $categoryStmt->fetch(PDO::FETCH_ASSOC);
            
            if (!$categoryResult) {
                return [
                    'success' => false,
                    'message' => 'Invalid category'
                ];
            }
            
            $categoryId = $categoryResult['id'];
            
            $query = "INSERT INTO menu_items (category_id, name, description, price, image) 
                     VALUES (:category_id, :name, :description, :price, :image)";
            
            $stmt = $this->connection->prepare($query);
            
            $stmt->bindParam(':category_id', $categoryId);
            $stmt->bindParam(':name', $data['name']);
            $stmt->bindParam(':description', $data['description']);
            $stmt->bindParam(':price', $data['price']);
            $stmt->bindParam(':image', $data['image']);
            
            if ($stmt->execute()) {
                return [
                    'success' => true,
                    'message' => 'Menu item created successfully',
                    'item_id' => $this->connection->lastInsertId()
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Failed to create menu item'
                ];
            }
            
        } catch(Exception $e) {
            return [
                'success' => false,
                'message' => 'Error creating menu item: ' . $e->getMessage()
            ];
        }
    }
    
    // Update menu item
    public function updateMenuItem($itemId, $data) {
        try {
            // Get category ID from category name
            $categoryQuery = "SELECT id FROM categories WHERE name = :category_name";
            $categoryStmt = $this->connection->prepare($categoryQuery);
            $categoryStmt->bindParam(':category_name', $data['category']);
            $categoryStmt->execute();
            $categoryResult = $categoryStmt->fetch(PDO::FETCH_ASSOC);
            
            if (!$categoryResult) {
                return [
                    'success' => false,
                    'message' => 'Invalid category'
                ];
            }
            
            $categoryId = $categoryResult['id'];
            
            $query = "UPDATE menu_items 
                     SET category_id = :category_id, name = :name, description = :description, 
                         price = :price, image = :image, updated_at = CURRENT_TIMESTAMP 
                     WHERE id = :item_id";
            
            $stmt = $this->connection->prepare($query);
            
            $stmt->bindParam(':category_id', $categoryId);
            $stmt->bindParam(':name', $data['name']);
            $stmt->bindParam(':description', $data['description']);
            $stmt->bindParam(':price', $data['price']);
            $stmt->bindParam(':image', $data['image']);
            $stmt->bindParam(':item_id', $itemId);
            
            if ($stmt->execute()) {
                return [
                    'success' => true,
                    'message' => 'Menu item updated successfully'
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Failed to update menu item'
                ];
            }
            
        } catch(Exception $e) {
            return [
                'success' => false,
                'message' => 'Error updating menu item: ' . $e->getMessage()
            ];
        }
    }
    
    // Delete menu item
    public function deleteMenuItem($itemId) {
        try {
            $query = "UPDATE menu_items SET status = 'inactive' WHERE id = :item_id";
            
            $stmt = $this->connection->prepare($query);
            $stmt->bindParam(':item_id', $itemId);
            
            if ($stmt->execute()) {
                return [
                    'success' => true,
                    'message' => 'Menu item deleted successfully'
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Failed to delete menu item'
                ];
            }
            
        } catch(Exception $e) {
            return [
                'success' => false,
                'message' => 'Error deleting menu item: ' . $e->getMessage()
            ];
        }
    }
    
    // Get all categories
    public function getAllCategories() {
        try {
            $query = "SELECT * FROM categories WHERE status = 'active' ORDER BY id";
            
            $stmt = $this->connection->prepare($query);
            $stmt->execute();
            
            $categories = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            return [
                'success' => true,
                'data' => $categories
            ];
            
        } catch(Exception $e) {
            return [
                'success' => false,
                'message' => 'Error fetching categories: ' . $e->getMessage()
            ];
        }
    }
}

// Handle request
$menuAPI = new MenuAPI();
$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        if (isset($_GET['category'])) {
            echo json_encode($menuAPI->getMenuItemsByCategory($_GET['category']));
        } elseif (isset($_GET['categories'])) {
            echo json_encode($menuAPI->getAllCategories());
        } else {
            echo json_encode($menuAPI->getAllMenuItems());
        }
        break;
        
    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode($menuAPI->createMenuItem($data));
        break;
        
    case 'PUT':
        $data = json_decode(file_get_contents("php://input"), true);
        if (isset($_GET['id'])) {
            echo json_encode($menuAPI->updateMenuItem($_GET['id'], $data));
        } else {
            echo json_encode(['success' => false, 'message' => 'Item ID required']);
        }
        break;
        
    case 'DELETE':
        if (isset($_GET['id'])) {
            echo json_encode($menuAPI->deleteMenuItem($_GET['id']));
        } else {
            echo json_encode(['success' => false, 'message' => 'Item ID required']);
        }
        break;
        
    default:
        echo json_encode(['success' => false, 'message' => 'Method not allowed']);
        break;
}
?>
