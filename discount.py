from decimal import Decimal, ROUND_HALF_UP


def apply_discount(price, percent):
    price = Decimal(str(price))
    percent = Decimal(str(percent))
    if percent < 0 or percent > 100:
        raise ValueError("Discount percent must be between 0 and 100")
    discounted_price = price * (Decimal("100") - percent) / Decimal("100")
    return float(discounted_price.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))
