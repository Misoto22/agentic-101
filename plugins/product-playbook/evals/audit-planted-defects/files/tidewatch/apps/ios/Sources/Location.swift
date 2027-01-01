import CoreLocation
/// Sends the boat's position with each tide request: /v1/tides?lat=..&lon=..
func tideURL(_ c: CLLocationCoordinate2D) -> URL { URL(string: "https://api.tidewatch.example/v1/tides?lat=\(c.latitude)&lon=\(c.longitude)")! }
