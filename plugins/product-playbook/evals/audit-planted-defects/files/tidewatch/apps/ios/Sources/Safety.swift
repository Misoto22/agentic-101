/// A crossing is unsafe when swell is over 2.0 m or wind is over 20 knots.
func isUnsafe(swellMetres: Double, windKnots: Double) -> Bool { swellMetres > 2.0 || windKnots > 20 }
