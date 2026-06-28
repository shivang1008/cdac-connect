-- Get User ID for Archita Saxena (enrollment 250820520070)
SET @userId = (SELECT id FROM users WHERE enrollment_number = '250820520070');

-- Clear existing data for this user to avoid duplicates if re-run
DELETE FROM courses WHERE user_id = @userId;
DELETE FROM attendance WHERE user_id = @userId;

-- Insert 8 Courses (Total 90 Credits)
INSERT INTO courses (user_id, subject_code, subject_name, faculty_name, credits, semester) VALUES 
(@userId, 'CS201', 'Advanced Java', 'Mrs. Anu Mehra', 10, 1),
(@userId, 'CS202', 'Web Programming (MERN)', 'Mrs. Diksha', 15, 1),
(@userId, 'CS203', 'Database Technologies', 'Mrs- Yogita', 10, 1),
(@userId, 'CS204', 'Operating Systems', 'Mrs. Himani Dhooper', 8, 1),
(@userId, 'CS205', 'Software Engineering', 'Mrs. Anu Mehra', 12, 1),
(@userId, 'CS206', 'General Aptitude', 'Mrs. Himani Dhooper', 8, 1),
(@userId, 'CS207', 'Effective Communication', 'Mrs. Diksha', 7, 1),
(@userId, 'CS208', 'Major Project', 'Mrs- Yogita', 20, 1);

-- Insert Attendance Records (Avg ~83%)
INSERT INTO attendance (user_id, subject_code, subject_name, total_classes, attended_classes, percentage) VALUES
(@userId, 'CS201', 'Advanced Java', 40, 34, 85.00),
(@userId, 'CS202', 'Web Programming (MERN)', 50, 40, 80.00),
(@userId, 'CS203', 'Database Technologies', 35, 31, 88.57),
(@userId, 'CS204', 'Operating Systems', 30, 24, 80.00),
(@userId, 'CS205', 'Software Engineering', 32, 29, 90.62),
(@userId, 'CS206', 'General Aptitude', 20, 15, 75.00),
(@userId, 'CS207', 'Effective Communication', 15, 12, 80.00),
(@userId, 'CS208', 'Major Project', 10, 8, 80.00);
