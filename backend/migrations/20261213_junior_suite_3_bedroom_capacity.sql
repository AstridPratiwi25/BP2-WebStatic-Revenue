UPDATE room_types
SET max_guests = 6,
    description = 'A premium three-bedroom villa with a king-bed master room, a twin bedroom, a bunk bedroom, an expansive living area, dining space, a full mini kitchen, a private billiard room, laundry and ironing rooms, a private pool, tropical garden views, and breakfast for up to six.'
WHERE room_type = 'Junior Suite Double';

UPDATE hotel_rooms
SET capacity = 6
WHERE room_type = 'Junior Suite Double';
