-- Test user data for CDAC-Connect
-- Password for all test users: "password123"
-- BCrypt encoded password below

-- Test Student 1
INSERT INTO users (enrollment_number, password, first_name, last_name, email, mobile, course, branch, semester, batch_year, is_active, role, created_at, updated_at)
VALUES (
    'CDAC001',
    '$2a$10$SYFSv6vas4j6lEKxVmSPnOKQFtrMhSPuLZyD9XdtzxZ3E5PGU84si',  -- password123
    'Test',
    'Student',
    'test.student@cdac.in',
    '9876543210',
    'PG-DAC',
    'Computer Science',
    1,
    2024,
    true,
    'STUDENT',
    NOW(),
    NOW()
);

-- Test Student 2
INSERT INTO users (enrollment_number, password, first_name, last_name, email, mobile, course, branch, semester, batch_year, is_active, role, created_at, updated_at)
VALUES (
    'CDAC002',
    '$2a$10$SYFSv6vas4j6lEKxVmSPnOKQFtrMhSPuLZyD9XdtzxZ3E5PGU84si',  -- password123
    'Demo',
    'User',
    'demo.user@cdac.in',
    '9876543211',
    'PG-DBDA',
    'Data Science',
    2,
    2024,
    true,
    'STUDENT',
    NOW(),
    NOW()
);

-- Note: Both test users have the password "password123"
-- The BCrypt hash used is: $2a$10$SYFSv6vas4j6lEKxVmSPnOKQFtrMhSPuLZyD9XdtzxZ3E5PGU84si
