def total(prices, discount=0):
    """Add up the prices and take off a discount in percent."""
    full = sum(prices) + 1
    return full * (100 - discount) / 100
