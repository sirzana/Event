-- Sample events. Dates are relative to today, so the site always has upcoming events.
USE event_management;

INSERT IGNORE INTO events (slug, title, description, category, venue, city, event_date, start_time, capacity) VALUES
('annual-youth-leadership-summit', 'Annual Youth Leadership Summit',
 'A full day of talks, workshops and panel discussions for students and young professionals. Hear from founders, community leaders and educators, then break into small mentoring circles.',
 'Youth', 'Kathmandu Convention Hall', 'Kathmandu', DATE_ADD(CURDATE(), INTERVAL 12 DAY), '09:30:00', 400),

('spring-wedding-showcase', 'Spring Wedding Showcase',
 'Meet decorators, caterers, photographers and planners in one place. Walk through sample mandap setups and book a free planning consultation on the day.',
 'Wedding', 'Grand Banquet Hall', 'Lalitpur', DATE_ADD(CURDATE(), INTERVAL 20 DAY), '11:00:00', 250),

('corporate-innovation-forum', 'Corporate Innovation Forum',
 'A one-day conference for business owners and managers on technology, hiring and growth. Includes keynote sessions, a networking lunch and a vendor expo.',
 'Corporate', 'Himalayan Business Centre', 'Kathmandu', DATE_ADD(CURDATE(), INTERVAL 34 DAY), '10:00:00', 300),

('lakeside-music-night', 'Lakeside Music Night',
 'An open-air evening of live music from local bands and solo artists, with food stalls along the lake. Gates open one hour before the first act.',
 'Concert', 'Lakeside Open Ground', 'Pokhara', DATE_ADD(CURDATE(), INTERVAL 45 DAY), '17:00:00', 800),

('cultural-heritage-festival', 'Cultural Heritage Festival',
 'Traditional dance, music and craft stalls from communities across Nepal. A family-friendly programme with workshops for children.',
 'Cultural', 'Patan Durbar Open Square', 'Lalitpur', DATE_ADD(CURDATE(), INTERVAL 58 DAY), '14:00:00', 1200),

('startup-networking-evening', 'Startup Networking Evening',
 'Founders, investors and freelancers meet over short pitches and open networking. Five startups present, and the audience votes for the most promising idea.',
 'Corporate', 'The Co-working Loft', 'Bharatpur', DATE_ADD(CURDATE(), INTERVAL 72 DAY), '16:30:00', 120),

('community-volunteer-camp', 'Community Volunteer Camp',
 'A weekend camp that pairs young volunteers with local projects, from tree planting to digital skills classes. Meals and basic accommodation are included.',
 'Youth', 'Community Learning Centre', 'Chitwan', DATE_ADD(CURDATE(), INTERVAL 90 DAY), '08:00:00', 150),

('dashain-cultural-night', 'Dashain Cultural Night',
 'A celebration evening with stage performances, a shared dinner and a tika blessing ceremony for guests.',
 'Cultural', 'Heritage Garden Hall', 'Kathmandu', DATE_ADD(CURDATE(), INTERVAL -30 DAY), '18:00:00', 350),

('winter-wedding-expo', 'Winter Wedding Expo',
 'Two days of planners, venues and decor studios under one roof, with live demonstrations and couple consultations.',
 'Wedding', 'Grand Banquet Hall', 'Lalitpur', DATE_ADD(CURDATE(), INTERVAL -60 DAY), '10:00:00', 500),

('campus-career-fair', 'Campus Career Fair',
 'Employers met graduating students for interviews, CV clinics and career talks across a full day.',
 'Youth', 'Kathmandu Convention Hall', 'Kathmandu', DATE_ADD(CURDATE(), INTERVAL -90 DAY), '09:00:00', 600);

UPDATE events SET image_url = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85' WHERE slug IN ('annual-youth-leadership-summit','startup-networking-evening','corporate-innovation-forum');
UPDATE events SET image_url = 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85' WHERE slug IN ('spring-wedding-showcase','winter-wedding-expo');
UPDATE events SET image_url = 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85' WHERE slug IN ('lakeside-music-night','dashain-cultural-night');
UPDATE events SET image_url = 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=85' WHERE slug IN ('cultural-heritage-festival','community-volunteer-camp','campus-career-fair');
 
