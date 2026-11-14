import "./globals.css";

import Header from "./components/common/Header";
import Footer from "./components/common/Footer";

export const metadata = {
  title: "CareerHub | Find Your Dream Job",
  description:
    "Explore job opportunities and find your next career opportunity with CareerHub.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />

        {children}

        <Footer />
      </body>
    </html>
  );
}
