<?php
// Database configuration for Jom Jom Hotel & Restaurant

class Database {
    private $host = 'localhost';
    private $database = 'jom_jom_hotel';
    private $username = 'root';
    private $password = '';
    private $connection;

    // Get database connection
    public function getConnection() {
        $this->connection = null;
        
        try {
            $this->connection = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->database,
                $this->username,
                $this->password
            );
            $this->connection->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $this->connection->exec("set names utf8");
        } catch(PDOException $e) {
            echo "Connection error: " . $e->getMessage();
        }
        
        return $this->connection;
    }
    
    // Create database and tables if not exist
    public function createDatabase() {
        try {
            // Connect without database name first
            $conn = new PDO(
                "mysql:host=" . $this->host,
                $this->username,
                $this->password
            );
            $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $conn->exec("set names utf8");
            
            // Create database
            $conn->exec("CREATE DATABASE IF NOT EXISTS `{$this->database}` CHARACTER SET utf8 COLLATE utf8_general_ci");
            
            // Use the database
            $conn->exec("USE `{$this->database}`");
            
            // Create categories table
            $conn->exec("
                CREATE TABLE IF NOT EXISTS categories (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    name VARCHAR(100) NOT NULL,
                    name_bn VARCHAR(100) NOT NULL,
                    description TEXT,
                    image VARCHAR(255),
                    status ENUM('active', 'inactive') DEFAULT 'active',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8
            ");
            
            // Create menu_items table
            $conn->exec("
                CREATE TABLE IF NOT EXISTS menu_items (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    category_id INT NOT NULL,
                    name VARCHAR(100) NOT NULL,
                    description TEXT,
                    price DECIMAL(10,2) NOT NULL,
                    image VARCHAR(255),
                    status ENUM('active', 'inactive') DEFAULT 'active',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8
            ");
            
            // Create orders table
            $conn->exec("
                CREATE TABLE IF NOT EXISTS orders (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    customer_name VARCHAR(100) NOT NULL,
                    customer_email VARCHAR(100),
                    customer_phone VARCHAR(20) NOT NULL,
                    customer_address TEXT NOT NULL,
                    status ENUM('pending', 'processing', 'completed', 'cancelled') DEFAULT 'pending',
                    total_amount DECIMAL(10,2) NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8
            ");
            
            // Create order_items table
            $conn->exec("
                CREATE TABLE IF NOT EXISTS order_items (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    order_id INT NOT NULL,
                    menu_item_id INT NOT NULL,
                    item_name VARCHAR(100) NOT NULL,
                    item_price DECIMAL(10,2) NOT NULL,
                    quantity INT NOT NULL,
                    subtotal DECIMAL(10,2) NOT NULL,
                    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
                    FOREIGN KEY (menu_item_id) REFERENCES menu_items(id) ON DELETE CASCADE
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8
            ");
            
            // Create admin_users table
            $conn->exec("
                CREATE TABLE IF NOT EXISTS admin_users (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    username VARCHAR(50) UNIQUE NOT NULL,
                    password VARCHAR(255) NOT NULL,
                    email VARCHAR(100),
                    full_name VARCHAR(100),
                    role ENUM('admin', 'manager') DEFAULT 'admin',
                    status ENUM('active', 'inactive') DEFAULT 'active',
                    last_login TIMESTAMP NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8
            ");
            
            // Insert default admin user
            $defaultPassword = password_hash('admin123', PASSWORD_DEFAULT);
            $conn->exec("
                INSERT IGNORE INTO admin_users (username, password, email, full_name) 
                VALUES ('admin', '$defaultPassword', 'alamindeveloper@gmail.com', 'Admin User')
            ");
            
            // Insert default categories
            $conn->exec("
                INSERT IGNORE INTO categories (id, name, name_bn, description) VALUES
                (1, 'breakfast', 'সকালের নাস্তা', 'পরোটা, ভাজি, চা ও আরও অনেক কিছু'),
                (2, 'snacks', 'বিকেলের নাস্তা', 'সিঙ্গারা, সমুচা, চপ ও আরও'),
                (3, 'main-course', 'দুপুর/রাতের খাবার', 'ভাত, মাছ, মাংস, ডাল ও তরকারি'),
                (4, 'beverages', 'চা / কফি', 'গরম চা, কফি, শরবত ও জুস'),
                (5, 'sweets', 'বিভিন্ন ধরনের মিষ্টি', 'রসগোল্লা, সন্দেশ, মিষ্টি দই ও আরও')
            ");
            
            // Insert sample menu items
            $conn->exec("
                INSERT IGNORE INTO menu_items (id, category_id, name, description, price, image) VALUES
                (1, 1, 'পরোটা ও ভাজি', 'গরম পরোটা সাথে সবজি ভাজি', 50.00, 'images/parota-bhaji.jpg'),
                (2, 1, 'চা ও বিস্কুট', 'দেশি চা সাথে বিস্কুট', 25.00, 'images/tea-biscuit.jpg'),
                (3, 1, 'ডিম ভাজি', 'তাজা ডিম ভাজি', 35.00, 'images/egg-fry.jpg'),
                (4, 1, 'হালুয়া পুরি', 'মিষ্টি হালুয়া সাথে পুরি', 60.00, 'images/halua-puri.jpg'),
                (5, 2, 'সিঙ্গারা', 'ক্রিস্পি সিঙ্গারা গরম গরম', 15.00, 'images/singara.jpg'),
                (6, 2, 'সমুচা', 'মসলাদার সমুচা', 20.00, 'images/samucha.jpg'),
                (7, 2, 'চপ', 'সবজি চপ', 25.00, 'images/chop.jpg'),
                (8, 2, 'ফুচকা', 'ঝাল ফুচকা', 30.00, 'images/fuchka.jpg'),
                (9, 3, 'ভাত ও মাছের তরকারি', 'সাদা ভাত সাথে মাছের ঝোল', 120.00, 'images/rice-fish.jpg'),
                (10, 3, 'মুরগির বিরিয়ানি', 'বাসমতি চাল দিয়ে তৈরি বিরিয়ানি', 200.00, 'images/chicken-biryani.jpg'),
                (11, 3, 'খিচুড়ি', 'ডাল ভাত একসাথে রান্না', 80.00, 'images/khichuri.jpg'),
                (12, 3, 'গরুর মাংস', 'মসলাদার গরুর মাংস', 250.00, 'images/beef-curry.jpg'),
                (13, 4, 'দেশি চা', 'লাল চা', 15.00, 'images/tea.jpg'),
                (14, 4, 'কফি', 'ব্ল্যাক কফি', 25.00, 'images/coffee.jpg'),
                (15, 4, 'লেবুর শরবত', 'তাজা লেবুর শরবত', 35.00, 'images/lemon-juice.jpg'),
                (16, 4, 'লাস্সি', 'মিষ্টি দই এর লাস্সি', 40.00, 'images/lassi.jpg'),
                (17, 5, 'রসগোল্লা', 'নরম রসগোল্লা', 25.00, 'images/rasgulla.jpg'),
                (18, 5, 'সন্দেশ', 'মিষ্টি সন্দেশ', 30.00, 'images/sandesh.jpg'),
                (19, 5, 'মিষ্টি দই', 'ঘন মিষ্টি দই', 35.00, 'images/sweet-yogurt.jpg'),
                (20, 5, 'গুলাব জামুন', 'গরম গুলাব জামুন', 40.00, 'images/gulab-jamun.jpg')
            ");
            
            echo "Database and tables created successfully!";
            
        } catch(PDOException $e) {
            echo "Database creation error: " . $e->getMessage();
        }
    }
}
?>
