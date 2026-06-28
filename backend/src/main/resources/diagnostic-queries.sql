-- Diagnostic queries for CDAC-Connect login issues
-- Run these queries to check your database state

-- 1. Check if users table exists and view structure
SHOW TABLES LIKE 'users';
DESCRIBE users;

-- 2. Count total users
SELECT COUNT(*) as total_users FROM users;

-- 3. List all users (without showing passwords)
SELECT 
    id,
    enrollment_number,
    first_name,
    last_name,
    email,
    course,
    branch,
    semester,
    is_active,
    role,
    CASE 
        WHEN password LIKE '$2a$%' THEN 'BCrypt Encoded ✓'
        ELSE 'Plain Text ✗ (PROBLEM!)'
    END as password_status,
    created_at
FROM users
ORDER BY id;

-- 4. Check for specific enrollment number (replace CDAC001 with your enrollment)
SELECT 
    enrollment_number,
    first_name,
    last_name,
    email,
    is_active,
    CASE 
        WHEN password LIKE '$2a$%' THEN 'BCrypt Encoded ✓'
        ELSE 'Plain Text ✗'
    END as password_status
FROM users 
WHERE enrollment_number = 'CDAC001';

-- 5. Find users with plain text passwords (SECURITY ISSUE!)
SELECT 
    enrollment_number,
    first_name,
    last_name,
    'Password needs BCrypt encoding!' as issue
FROM users 
WHERE password NOT LIKE '$2a$%';

-- ============================================
-- FIX SCRIPTS (Use these if you find issues)
-- ============================================

-- Fix #1: Update a specific user's password to BCrypt encoded "password123"
-- Uncomment and run if needed:
/*
UPDATE users 
SET password = '$2a$10$SYFSv6vas4j6lEKxVmSPnOKQFtrMhSPuLZyD9XdtzxZ3E5PGU84si'
WHERE enrollment_number = 'YOUR_ENROLLMENT_NUMBER';
*/

-- Fix #2: Activate a user if they're inactive
-- Uncomment and run if needed:
/*
UPDATE users 
SET is_active = true
WHERE enrollment_number = 'YOUR_ENROLLMENT_NUMBER';
*/

-- Fix #3: Delete test users (if you want to start fresh)
-- Uncomment and run if needed:
/*
DELETE FROM users WHERE enrollment_number IN ('CDAC001', 'CDAC002');
*/
