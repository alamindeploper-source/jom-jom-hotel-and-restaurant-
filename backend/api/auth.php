<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require_once '../config/database.php';

class AuthAPI {
    private $db;
    private $connection;
    
    public function __construct() {
        $this->db = new Database();
        $this->connection = $this->db->getConnection();
    }
    
    // Admin login
    public function login($username, $password) {
        try {
            $query = "SELECT id, username, password, email, full_name, role, status 
                     FROM admin_users 
                     WHERE username = :username AND status = 'active'";
            
            $stmt = $this->connection->prepare($query);
            $stmt->bindParam(':username', $username);
            $stmt->execute();
            
            $user = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if ($user && password_verify($password, $user['password'])) {
                // Update last login
                $updateQuery = "UPDATE admin_users SET last_login = CURRENT_TIMESTAMP WHERE id = :user_id";
                $updateStmt = $this->connection->prepare($updateQuery);
                $updateStmt->bindParam(':user_id', $user['id']);
                $updateStmt->execute();
                
                // Remove password from response
                unset($user['password']);
                
                return [
                    'success' => true,
                    'message' => 'Login successful',
                    'user' => $user,
                    'token' => $this->generateToken($user['id'])
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Invalid username or password'
                ];
            }
            
        } catch(Exception $e) {
            return [
                'success' => false,
                'message' => 'Login error: ' . $e->getMessage()
            ];
        }
    }
    
    // Generate simple token (in production, use JWT)
    private function generateToken($userId) {
        return base64_encode($userId . ':' . time() . ':' . mt_rand());
    }
    
    // Verify token (basic implementation)
    public function verifyToken($token) {
        try {
            $decoded = base64_decode($token);
            $parts = explode(':', $decoded);
            
            if (count($parts) === 3) {
                $userId = $parts[0];
                $timestamp = $parts[1];
                
                // Check if token is not older than 24 hours
                if ((time() - $timestamp) < 86400) {
                    return [
                        'success' => true,
                        'user_id' => $userId
                    ];
                }
            }
            
            return [
                'success' => false,
                'message' => 'Invalid or expired token'
            ];
            
        } catch(Exception $e) {
            return [
                'success' => false,
                'message' => 'Token verification error: ' . $e->getMessage()
            ];
        }
    }
    
    // Change password
    public function changePassword($userId, $oldPassword, $newPassword) {
        try {
            // Verify old password
            $query = "SELECT password FROM admin_users WHERE id = :user_id";
            $stmt = $this->connection->prepare($query);
            $stmt->bindParam(':user_id', $userId);
            $stmt->execute();
            
            $user = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if (!$user || !password_verify($oldPassword, $user['password'])) {
                return [
                    'success' => false,
                    'message' => 'Current password is incorrect'
                ];
            }
            
            // Update password
            $hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);
            $updateQuery = "UPDATE admin_users SET password = :password WHERE id = :user_id";
            $updateStmt = $this->connection->prepare($updateQuery);
            $updateStmt->bindParam(':password', $hashedPassword);
            $updateStmt->bindParam(':user_id', $userId);
            
            if ($updateStmt->execute()) {
                return [
                    'success' => true,
                    'message' => 'Password changed successfully'
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Failed to change password'
                ];
            }
            
        } catch(Exception $e) {
            return [
                'success' => false,
                'message' => 'Password change error: ' . $e->getMessage()
            ];
        }
    }
}

// Handle request
$authAPI = new AuthAPI();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (isset($data['action'])) {
        switch($data['action']) {
            case 'login':
                if (isset($data['username']) && isset($data['password'])) {
                    echo json_encode($authAPI->login($data['username'], $data['password']));
                } else {
                    echo json_encode(['success' => false, 'message' => 'Username and password required']);
                }
                break;
                
            case 'verify_token':
                if (isset($data['token'])) {
                    echo json_encode($authAPI->verifyToken($data['token']));
                } else {
                    echo json_encode(['success' => false, 'message' => 'Token required']);
                }
                break;
                
            case 'change_password':
                if (isset($data['user_id']) && isset($data['old_password']) && isset($data['new_password'])) {
                    echo json_encode($authAPI->changePassword($data['user_id'], $data['old_password'], $data['new_password']));
                } else {
                    echo json_encode(['success' => false, 'message' => 'All password fields required']);
                }
                break;
                
            default:
                echo json_encode(['success' => false, 'message' => 'Invalid action']);
                break;
        }
    } else {
        echo json_encode(['success' => false, 'message' => 'Action required']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
}
?>
