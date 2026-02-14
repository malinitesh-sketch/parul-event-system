/* =====================================================
   DATABASE CREATION
===================================================== */
CREATE DATABASE IF NOT EXISTS parul_event_system;
USE parul_event_system;

/* =====================================================
   TABLE: colleges
===================================================== */
CREATE TABLE colleges (
    college_id INT AUTO_INCREMENT PRIMARY KEY,
    college_name VARCHAR(150) NOT NULL,
    address TEXT,
    contact_email VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

/* =====================================================
   TABLE: events
===================================================== */
CREATE TABLE events (
    event_id INT AUTO_INCREMENT PRIMARY KEY,
    event_name VARCHAR(150) NOT NULL,
    event_date DATE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

/* =====================================================
   TABLE: students
===================================================== */
CREATE TABLE students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    mobile VARCHAR(15) NOT NULL,
    college_id INT NOT NULL,
    event_id INT NOT NULL,
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_student_college
        FOREIGN KEY (college_id)
        REFERENCES colleges(college_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_student_event
        FOREIGN KEY (event_id)
        REFERENCES events(event_id)
        ON DELETE CASCADE
);

/* =====================================================
   INDEXES (PERFORMANCE OPTIMIZATION)
===================================================== */
CREATE INDEX idx_student_email ON students(email);
CREATE INDEX idx_student_mobile ON students(mobile);

/* =====================================================
   TABLE: admin
===================================================== */
CREATE TABLE admin (
    admin_id INT AUTO_INCREMENT PRIMARY KEY,
    admin_name VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

/* =====================================================
   STORED PROCEDURE: ADD STUDENT
===================================================== */
DELIMITER $$

CREATE PROCEDURE add_student (
    IN p_name VARCHAR(100),
    IN p_email VARCHAR(100),
    IN p_mobile VARCHAR(15),
    IN p_college_id INT,
    IN p_event_id INT
)
BEGIN
    INSERT INTO students 
    (student_name, email, mobile, college_id, event_id)
    VALUES 
    (p_name, p_email, p_mobile, p_college_id, p_event_id);
END $$

DELIMITER ;

/* =====================================================
   SAMPLE DATA (PROJECT DEMO)
===================================================== */

INSERT INTO colleges (college_name, address, contact_email)
VALUES 
('Parul University', 'Vadodara, Gujarat', 'info@paruluniversity.ac.in');

INSERT INTO events (event_name, event_date, description)
VALUES 
('Annual Tech Fest 2026', '2026-03-15', 'Technical and cultural event');

INSERT INTO admin (admin_name)
VALUES ('Main Admin');

/* =====================================================
   TEST JOIN QUERY (ADMIN DASHBOARD)
===================================================== */
SELECT 
    s.student_id,
    s.student_name,
    s.email,
    s.mobile,
    c.college_name,
    e.event_name,
    s.registered_at
FROM students s
JOIN colleges c ON s.college_id = c.college_id
JOIN events e ON s.event_id = e.event_id;

CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
