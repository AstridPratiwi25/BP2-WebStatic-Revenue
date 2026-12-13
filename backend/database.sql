
CREATE DATABASE IF NOT EXISTS revenue_tracker
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE revenue_tracker;

CREATE TABLE IF NOT EXISTS reservations (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    property_name VARCHAR(150) NOT NULL,
    booking_date DATE NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    guest_name VARCHAR(150) NOT NULL,
    guest_email VARCHAR(190) NOT NULL,
    guest_phone VARCHAR(40) NOT NULL,
    guest_count TINYINT UNSIGNED NOT NULL DEFAULT 1,
    ota VARCHAR(80) NOT NULL,
    room_type VARCHAR(100) NOT NULL,
    rooms INT UNSIGNED NOT NULL DEFAULT 1,
    room_revenue DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    booking_status ENUM(
        'Pending',
        'Confirmed',
        'Checked-in',
        'Checked-out',
        'Cancelled',
        'No-show'
    ) NOT NULL DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT chk_reservation_dates
        CHECK (check_out > check_in),

    INDEX idx_check_in (check_in),
    INDEX idx_ota (ota),
    INDEX idx_booking_status (booking_status)
);

CREATE TABLE IF NOT EXISTS room_types (
    room_type VARCHAR(100) PRIMARY KEY,
    description VARCHAR(500) NOT NULL DEFAULT '',
    max_guests TINYINT UNSIGNED NOT NULL DEFAULT 2,
    base_rate DECIMAL(12,2) UNSIGNED NOT NULL DEFAULT 0.00,
    inventory_count SMALLINT UNSIGNED NOT NULL DEFAULT 1,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO room_types (room_type, description, max_guests, base_rate, inventory_count, is_active) VALUES
    ('Standard Twin', 'Modern Balinese-style room with natural wood accents, a mini living area, two separate single beds, and breakfast for two.', 2, 900000, 1, TRUE),
    ('Standard Double', 'Modern Balinese-style room with natural wood accents, a mini living area, one large bed, and breakfast for two.', 2, 900000, 1, TRUE),
    ('Superior Double', 'Comfortable room with a queen bed.', 2, 1200000, 1, TRUE),
    ('Deluxe Double', 'A private two-bedroom villa with a king bedroom, a twin bedroom, a comfortable living area, a private pool, tropical garden views, and breakfast for four.', 4, 1600000, 1, TRUE),
    ('Executive Double', 'A spacious two-bedroom villa with a king-bed master bedroom, a second bedroom with three single beds, a generous living area, dining space, a fully equipped mini kitchen, a private pool, tropical garden views, and breakfast for five.', 5, 2000000, 1, TRUE),
    ('Junior Suite Double', 'A premium three-bedroom villa with a king-bed master room, a twin bedroom, a bunk bedroom, an expansive living area, dining space, a full mini kitchen, a private billiard room, laundry and ironing rooms, a private pool, tropical garden views, and breakfast for up to six.', 6, 2500000, 1, TRUE)
ON DUPLICATE KEY UPDATE room_type = VALUES(room_type);

CREATE TABLE IF NOT EXISTS hotel_rooms (
    room_number VARCHAR(20) PRIMARY KEY,
    room_type VARCHAR(100) NOT NULL,
    capacity TINYINT UNSIGNED NOT NULL DEFAULT 2,
    operational_status ENUM('Active','Maintenance','Inactive') NOT NULL DEFAULT 'Active',
    housekeeping_status ENUM('Clean','Needs cleaning','In progress','Inspection') NOT NULL DEFAULT 'Clean',
    housekeeping_note VARCHAR(500) NOT NULL DEFAULT '',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_hotel_room_type_status (room_type, operational_status)
);

INSERT INTO hotel_rooms (room_number, room_type, capacity, operational_status) VALUES
    ('101', 'Standard Twin', 2, 'Active'),
    ('102', 'Standard Double', 2, 'Active'),
    ('201', 'Superior Double', 2, 'Active'),
    ('202', 'Deluxe Double', 4, 'Active'),
    ('301', 'Executive Double', 5, 'Active'),
    ('302', 'Junior Suite Double', 6, 'Active')
ON DUPLICATE KEY UPDATE room_number = VALUES(room_number);

CREATE TABLE IF NOT EXISTS hotel_settings (
    id TINYINT UNSIGNED PRIMARY KEY,
    property_name VARCHAR(150) NOT NULL,
    tax_percent DECIMAL(5,2) UNSIGNED NOT NULL DEFAULT 11.00,
    ota_commission_percent DECIMAL(5,2) UNSIGNED NOT NULL DEFAULT 15.00,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO hotel_settings (id, property_name, tax_percent, ota_commission_percent)
VALUES (1, 'Villa & Sanctuary by Astrid', 11.00, 15.00)
ON DUPLICATE KEY UPDATE id = VALUES(id);

CREATE TABLE IF NOT EXISTS admin_users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(64) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    last_login_at TIMESTAMP NULL DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admin_login_attempts (
    ip_hash CHAR(64) PRIMARY KEY,
    attempts TINYINT UNSIGNED NOT NULL DEFAULT 0,
    window_started_at DATETIME NOT NULL,
    blocked_until DATETIME NULL DEFAULT NULL
);

CREATE TABLE IF NOT EXISTS booking_rate_limits (
    ip_hash CHAR(64) PRIMARY KEY,
    attempts SMALLINT UNSIGNED NOT NULL DEFAULT 0,
    window_started_at DATETIME NOT NULL
);
