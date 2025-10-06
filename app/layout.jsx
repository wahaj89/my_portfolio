import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
{/* components*/ }
import  {Header}  from "../components/Header";
import StairsTransition from "@/components/StairsTransition"
import  PageTransition  from "@/components/pageTransition";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={jetbrainsMono.variable}>
        <Header />
        <StairsTransition/>
        <PageTransition> {children}</PageTransition>
       
      </body>
    </html>
  );
}
