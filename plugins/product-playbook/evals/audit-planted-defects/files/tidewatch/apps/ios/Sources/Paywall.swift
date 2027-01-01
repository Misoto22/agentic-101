import SwiftUI
struct Paywall: View {
    var body: some View {
        VStack {
            Text("Tidewatch Plus").font(.system(size: 22))
            Text("$34.99 a year. Alerts up to 7 days ahead.")
        }
        .background(Color(red: 0.043, green: 0.431, blue: 0.6))
        .clipShape(RoundedRectangle(cornerRadius: 16))
    }
}
