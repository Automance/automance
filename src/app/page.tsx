import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { Problems } from "@/components/sections/problems";
import { Services } from "@/components/sections/services";
import { Process } from "@/components/sections/process";
import { Industries } from "@/components/sections/industries";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Page() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Problems />
      <Services />
      <Process />
      <Industries />
      <Contact />
      <Footer />
    </main>
  );
}
