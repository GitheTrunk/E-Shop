import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Testimonails from "@/components/Testimonails";

export default function Home() {
  return (
   <main className="flex min-h-screen flex-col items-center justify-between p-20">
    <Hero />
    <Products />
    <Testimonails />
    </main>
  );
}
