<?php
// Database setup script for Jom Jom Hotel & Restaurant

require_once 'config/database.php';

echo "<h1>Jom Jom Hotel & Restaurant - Database Setup</h1>";

try {
    $database = new Database();
    
    echo "<p>Setting up database...</p>";
    $database->createDatabase();
    
    echo "<p><strong>Database setup completed successfully!</strong></p>";
    
    echo "<h2>Default Admin Credentials:</h2>";
    echo "<p><strong>Username:</strong> admin</p>";
    echo "<p><strong>Password:</strong> admin123</p>";
    
    echo "<h2>Database Information:</h2>";
    echo "<p><strong>Database Name:</strong> jom_jom_hotel</p>";
    echo "<p><strong>Tables Created:</strong></p>";
    echo "<ul>";
    echo "<li>categories - Menu categories</li>";
    echo "<li>menu_items - Food items</li>";
    echo "<li>orders - Customer orders</li>";
    echo "<li>order_items - Order details</li>";
    echo "<li>admin_users - Admin users</li>";
    echo "</ul>";
    
    echo "<h2>Sample Data Inserted:</h2>";
    echo "<ul>";
    echo "<li>5 Categories (Breakfast, Snacks, Main Course, Beverages, Sweets)</li>";
    echo "<li>20 Menu Items</li>";
    echo "<li>1 Admin User</li>";
    echo "</ul>";
    
    echo "<h2>API Endpoints:</h2>";
    echo "<p><strong>Base URL:</strong> backend/api/</p>";
    echo "<ul>";
    echo "<li><strong>Auth:</strong> auth.php (POST)</li>";
    echo "<li><strong>Orders:</strong> orders.php (GET, POST, PUT, DELETE)</li>";
    echo "<li><strong>Menu:</strong> menu.php (GET, POST, PUT, DELETE)</li>";
    echo "</ul>";
    
    echo "<h2>Next Steps:</h2>";
    echo "<ol>";
    echo "<li>Make sure your web server supports PHP and MySQL</li>";
    echo "<li>Update database credentials in config/database.php if needed</li>";
    echo "<li>Place images in the images/ folder</li>";
    echo "<li>Access admin panel at admin/login.html</li>";
    echo "</ol>";
    
    echo "<p><a href='../index.html' style='background: #ff6b35; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;'>Go to Website</a></p>";
    echo "<p><a href='../admin/login.html' style='background: #2c3e50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;'>Go to Admin Panel</a></p>";
    
} catch(Exception $e) {
    echo "<p style='color: red;'><strong>Error:</strong> " . $e->getMessage() . "</p>";
    
    echo "<h2>Troubleshooting:</h2>";
    echo "<ul>";
    echo "<li>Make sure MySQL server is running</li>";
    echo "<li>Check database credentials in config/database.php</li>";
    echo "<li>Ensure PHP has PDO MySQL extension enabled</li>";
    echo "<li>Make sure the database user has CREATE privileges</li>";
    echo "</ul>";
}
?>

<!DOCTYPE html>
<html lang="bn">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Database Setup - Jom Jom Hotel</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            background: #f8f9fa;
        }
        h1 {
            color: #ff6b35;
            text-align: center;
        }
        h2 {
            color: #2c3e50;
            border-bottom: 2px solid #ff6b35;
            padding-bottom: 10px;
        }
        p, li {
            line-height: 1.6;
        }
        ul, ol {
            padding-left: 30px;
        }
        strong {
            color: #2c3e50;
        }
        .success {
            background: #d4edda;
            color: #155724;
            padding: 15px;
            border-radius: 5px;
            border: 1px solid #c3e6cb;
        }
        .error {
            background: #f8d7da;
            color: #721c24;
            padding: 15px;
            border-radius: 5px;
            border: 1px solid #f5c6cb;
        }
    </style>
</head>
<body>
</body>
</html>
