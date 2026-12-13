UPDATE room_types
SET description = CASE room_type
    WHEN 'Standard Twin' THEN 'Modern Balinese-style room with natural wood accents, a mini living area, two separate single beds, and breakfast for two.'
    WHEN 'Standard Double' THEN 'Modern Balinese-style room with natural wood accents, a mini living area, one large bed, and breakfast for two.'
    WHEN 'Superior Double' THEN 'Comfortable room with a queen bed.'
    WHEN 'Deluxe Double' THEN 'A private two-bedroom villa with a king bedroom, a twin bedroom, a comfortable living area, a private pool, tropical garden views, and breakfast for four.'
    WHEN 'Executive Double' THEN 'A spacious two-bedroom villa with a king-bed master bedroom, a second bedroom with three single beds, a generous living area, dining space, a fully equipped mini kitchen, a private pool, tropical garden views, and breakfast for five.'
    WHEN 'Junior Suite Double' THEN 'A suite with a separate seating area and a king bed.'
    ELSE description
END
WHERE room_type IN (
    'Standard Twin',
    'Standard Double',
    'Superior Double',
    'Deluxe Double',
    'Executive Double',
    'Junior Suite Double'
);
