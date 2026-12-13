UPDATE room_types
SET max_guests = 4,
    description = 'A private two-bedroom villa with a king bedroom, a twin bedroom, a comfortable living area, a private pool, tropical garden views, and breakfast for four.'
WHERE room_type = 'Deluxe Double';

UPDATE hotel_rooms
SET capacity = 4
WHERE room_type = 'Deluxe Double';
