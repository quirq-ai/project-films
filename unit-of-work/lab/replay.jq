# The calls of one try that changed the shop, as SQL. The test's own tool does the same two things:
# it marks the order "return requested" and lists the items that are coming back.
.tries[] | select(.try == $n) | .returns[] |
  "UPDATE orders SET status = 'return requested', refund_to = '" + .refund_to + "' WHERE id = '" + .order + "' AND status = 'delivered';",
  "UPDATE items SET coming_back = 1 WHERE order_id = '" + .order + "' AND item IN ('" + (.items | join("', '")) + "');"
