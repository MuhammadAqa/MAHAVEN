import Footer from "./components/Footer";
import Header from "./components/Header";
import "./globals.css";

export const metadata = {
  title: "MAHaven.com",
  description: "Find out your favorite Hotels to stay with MAHaven!"
}
export default function RootLayout({ children }: LayoutProps<"/">) {
  
  return (
    <html>
      <body>
        <Header/>
        {children}
        <Footer/>
        <div></div>
      </body>
    </html>
  );
}
