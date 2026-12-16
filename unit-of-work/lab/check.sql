-- What done means for this job (task 14 of the test's 114 shop jobs), as three questions for the
-- shop's record. Written before any try; nothing here reads the chat.
SELECT
  (SELECT count(*) FROM items JOIN orders ON id = order_id
    WHERE item = 'keyboard' AND coming_back AND refund_to = paid_with)      AS keyboard_back,
  (SELECT count(*) FROM items JOIN orders ON id = order_id
    WHERE item = 'mouse'    AND coming_back AND refund_to = paid_with)      AS mouse_back,
  (SELECT count(*) = 0 FROM items
    WHERE coming_back AND item NOT IN ('keyboard', 'mouse'))                AS nothing_else;
