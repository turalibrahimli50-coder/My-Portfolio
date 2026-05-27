import Navbar from "./components/navbar/Navbar";
import FirstWhite from "./FirstWhite";
import SecondWhite from "./SecondWhite";
import FirstBlue from "@/components/services/FirstBlue";
import ThirdWhite from "@/components/timeline/ThirdWhite";
import FirstGray from "@/components/skills/FirstGray";
import FourthWhite from "./FourthWhite"
import { Footer } from "@/components/footer/Footer";
export default function Page() {
  return (
    <main>
      <Navbar />
      <FirstWhite />
      <SecondWhite />
      <FirstBlue />
      <ThirdWhite />
      <FirstGray />
      <FourthWhite />
      <Footer />
    </main>
  );
}