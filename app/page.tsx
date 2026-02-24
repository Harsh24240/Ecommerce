import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import ProductOptions from "@/components/ProductOptions";
import LearningSection from "@/components/LearningSection";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import CheckoutSection from "@/components/CheckoutSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <ProductOptions />
      <LearningSection />
      <Reviews />
      <FAQ />
      <CheckoutSection />
      <Footer />
      <CartDrawer />
    </main>
  );
}

