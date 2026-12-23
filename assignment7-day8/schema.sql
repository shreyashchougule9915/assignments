CREATE DATABASE IF NOT EXISTS course_management_db;
USE course_management_db;

DROP TABLE IF EXISTS modules;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    designation VARCHAR(100),
    role VARCHAR(50) NOT NULL DEFAULT 'FACULTY',
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE courses (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(150) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_planned_hours INT NOT NULL DEFAULT 0,
    status VARCHAR(20) NOT NULL DEFAULT 'PLANNED',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE modules (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    module_name VARCHAR(150) NOT NULL,
    description TEXT,
    planned_hours INT NOT NULL DEFAULT 0,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_modules_course
        FOREIGN KEY (course_id) REFERENCES courses(id)
        ON DELETE CASCADE
);

INSERT INTO users (name, email, password, phone, designation, role, status) VALUES
('Admin User', 'admin@example.com', 'admin@123', '9876500001', 'Program Director', 'ADMIN', 'ACTIVE'),
('Nilesh Ghule', 'nilesh@example.com', 'nilesh@123', '9876500002', 'Senior Trainer', 'FACULTY', 'ACTIVE'),
('Nitin Kudale', 'nitin@example.com', 'nitin@123', '9876500003', 'Trainer', 'FACULTY', 'ACTIVE');

INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours, status) VALUES
('MERN Stack Development', 'Full-stack web development using MongoDB, Express, React, and Node.js', '2027-01-05', '2027-03-31', 240, 'PLANNED'),
('Core Java & Spring Boot', 'Enterprise backend development with Java and Spring Boot', '2026-11-01', '2027-01-31', 200, 'ONGOING');

INSERT INTO modules (course_id, module_name, description, planned_hours, status) VALUES
(1, 'JavaScript & Async Programming', 'ES6+, promises, async/await, and event loop', 40, 'COMPLETED'),
(1, 'Node.js & MySQL Connectivity', 'mysql2/promise, pools, and parameterized CRUD queries', 35, 'ONGOING'),
(1, 'React Frontend', 'Components, hooks, routing, and API integration', 60, 'PENDING'),
(2, 'Core Java Fundamentals', 'OOP, collections, streams, and exception handling', 70, 'COMPLETED');