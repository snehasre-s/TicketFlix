-- =====================================================
-- Add Shows for Current Date (Dec 2, 2025)
-- Purpose: Fix "no shows available" issue when users
--          select today's date in the frontend
-- =====================================================

-- First, let's check what movies we have
-- You should see movies with IDs 1 (Inception) and 2 (The Dark Knight)

-- Add shows for TODAY (December 2, 2025)
-- We'll add multiple showtimes across different theaters

-- INCEPTION - Today's Shows
-- Theater 1, Screen 1 - Multiple showtimes
INSERT INTO shows (movie_id, screen_id, show_date, show_time, end_time, available_seats, base_price, is_active, created_at, updated_at)
VALUES 
  (1, 1, '2025-12-02', '21:00:00', '23:30:00', 100, 250.00, 1, NOW(), NOW()),
  (1, 1, '2025-12-02', '22:30:00', '01:00:00', 100, 250.00, 1, NOW(), NOW());

-- Theater 1, Screen 2 - Evening shows
INSERT INTO shows (movie_id, screen_id, show_date, show_time, end_time, available_seats, base_price, is_active, created_at, updated_at)
VALUES 
  (1, 2, '2025-12-02', '21:15:00', '23:45:00', 120, 300.00, 1, NOW(), NOW()),
  (1, 2, '2025-12-02', '23:00:00', '01:30:00', 120, 300.00, 1, NOW(), NOW());

-- Theater 2, Screen 3 - Late evening shows
INSERT INTO shows (movie_id, screen_id, show_date, show_time, end_time, available_seats, base_price, is_active, created_at, updated_at)
VALUES 
  (1, 3, '2025-12-02', '21:30:00', '00:00:00', 100, 250.00, 1, NOW(), NOW()),
  (1, 3, '2025-12-02', '22:45:00', '01:15:00', 100, 250.00, 1, NOW(), NOW());

-- THE DARK KNIGHT - Today's Shows
-- Theater 1, Screen 3 - Late shows
INSERT INTO shows (movie_id, screen_id, show_date, show_time, end_time, available_seats, base_price, is_active, created_at, updated_at)
VALUES 
  (2, 3, '2025-12-02', '21:00:00', '23:35:00', 100, 250.00, 1, NOW(), NOW()),
  (2, 3, '2025-12-02', '22:30:00', '01:05:00', 100, 250.00, 1, NOW(), NOW());

-- Theater 2, Screen 4 - Evening shows
INSERT INTO shows (movie_id, screen_id, show_date, show_time, end_time, available_seats, base_price, is_active, created_at, updated_at)
VALUES 
  (2, 4, '2025-12-02', '21:15:00', '23:50:00', 120, 300.00, 1, NOW(), NOW()),
  (2, 4, '2025-12-02', '23:00:00', '01:35:00', 120, 300.00, 1, NOW(), NOW());

-- =====================================================
-- Verification Query
-- Run this to check if shows were added successfully:
-- =====================================================
-- SELECT s.id, m.title, t.name as theater, sc.name as screen, 
--        s.show_date, s.show_time, s.available_seats, s.is_active
-- FROM shows s
-- JOIN movies m ON s.movie_id = m.id
-- JOIN screens sc ON s.screen_id = sc.id
-- JOIN theaters t ON sc.theater_id = t.id
-- WHERE s.show_date = '2025-12-02'
-- ORDER BY m.title, s.show_time;
