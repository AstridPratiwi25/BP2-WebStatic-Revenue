UPDATE room_types
SET max_guests = 5,
    description = 'A spacious two-bedroom villa with a king-bed master bedroom, a second bedroom with three single beds, a generous living area, dining space, a fully equipped mini kitchen, a private pool, tropical garden views, and breakfast for five.'
WHERE room_type = 'Executive Double';

UPDATE hotel_rooms
SET capacity = 5
WHERE room_type = 'Executive Double';
