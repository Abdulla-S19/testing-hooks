import unittest

from discount import apply_discount


class ApplyDiscountTests(unittest.TestCase):
    def test_applies_percentage_discount(self):
        self.assertEqual(apply_discount(100, 25), 75)

    def test_zero_percent_leaves_price_unchanged(self):
        self.assertEqual(apply_discount(42.50, 0), 42.50)

    def test_full_discount_returns_zero(self):
        self.assertEqual(apply_discount(42.50, 100), 0)

    def test_rounds_result_to_two_decimal_places(self):
        self.assertEqual(apply_discount(19.99, 15), 16.99)

    def test_rejects_percent_outside_valid_range(self):
        with self.assertRaisesRegex(ValueError, "between 0 and 100"):
            apply_discount(100, 101)


if __name__ == "__main__":
    unittest.main()
