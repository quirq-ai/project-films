-- One customer's two orders, as the public test stores them (tau2-bench v2.0.0, retail, db.json).
-- The shop, the customer and the orders are made up by the test. Names and addresses are left out.
CREATE TABLE orders (id TEXT PRIMARY KEY, paid_with TEXT, status TEXT, refund_to TEXT);
CREATE TABLE items  (order_id TEXT, item TEXT, price REAL, coming_back INTEGER DEFAULT 0);
INSERT INTO orders VALUES ('W5490111', 'credit card', 'delivered', NULL),
                          ('W7387996', 'paypal',      'delivered', NULL);
INSERT INTO items (order_id, item, price) VALUES
  ('W5490111', 'water bottle',  54.85),
  ('W5490111', 'keyboard',     268.77),
  ('W5490111', 'camera',       481.50),
  ('W5490111', 'backpack',     218.04),
  ('W7387996', 'mouse',        158.89);
