UPDATE room_types
SET base_rate = 900000,
    description = CASE room_type
        WHEN 'Standard Twin' THEN 'Kamar praktis dengan dua tempat tidur single, termasuk sarapan untuk 2 orang.'
        WHEN 'Standard Double' THEN 'Kamar nyaman dengan satu tempat tidur double, termasuk sarapan untuk 2 orang.'
    END
WHERE room_type IN ('Standard Twin', 'Standard Double');
