-- Create Database
CREATE DATABASE IF NOT EXISTS edu_case_schools;
USE edu_case_schools;

-- Create Schools Table
CREATE TABLE IF NOT EXISTS schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(500) NOT NULL,
  latitude FLOAT NOT NULL,
  longitude FLOAT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  -- Indexes for better query performance
  INDEX idx_name (name),
  INDEX idx_location (latitude, longitude),
  INDEX idx_created_at (created_at)
);

-- Sample Data (Optional)
INSERT INTO schools (name, address, latitude, longitude) VALUES
('Delhi Public School', 'Sector 45, Noida, Uttar Pradesh', 28.5355, 77.3910),
('Apex School', 'Sector 62, Noida, Uttar Pradesh', 28.5746, 77.3891),
('St. Marys Public School', 'Dwarka, New Delhi', 28.5921, 77.0460),
('Ryan International School', 'Sector 10, Noida', 28.5845, 77.3456),
('Cambridge International School', 'Greater Noida', 28.4250, 77.5256),
('DAV Public School', 'Sector 12, Noida', 28.5567, 77.3789),
('Scholars Academy', 'Ghaziabad, Uttar Pradesh', 28.6692, 77.4209),
('Mahaveer International School', 'Ecotech Extn I, Greater Noida', 28.4500, 77.5400),
('Vidyapith Public School', 'Sector 14, Noida', 28.5900, 77.3600),
('Pioneer Public School', 'Phase 1, Noida', 28.5500, 77.3700);

-- Verify table creation
SELECT * FROM schools LIMIT 5;
