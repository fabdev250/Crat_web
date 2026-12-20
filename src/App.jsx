import React, { useCallback, useEffect, useState } from "react";
import { ShopProvider } from "./store/ShopContext";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/home/Hero";
import TrustBar from "./components/home/TrustBar";
import About from "./components/home/About";
import Services from "./components/home/Services";
import TechSpotlights from "./components/home/TechSpotlights";
import ShopPage from "./components/home/ShopPage";
import CartDrawer from "./components/home/CartDrawer";
import TrainingSection from "./components/home/TrainingSection";
import Portfolio from "./components/home/Portfolio";
import Team from "./components/home/Team";
import { WhyChooseUs, Testimonials, CTA } from "./components/home/SocialProof";
import Contact, { QuoteSection } from "./components/home/Contact";
import SplashScreen from "./components/SplashScreen";
import Chatbot from "./components/Chatbot";
import AdminPanel from "./components/admin/AdminPanel";

function scrollToHash(hash) {
  const el = document.querySelector(hash);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [adminOpen, setAdminOpen] = useState(false);
  // "home" scrolling company site (no shop section),
  // "shop" = dedicated shopping page only.
  const [page, setPage] = useState("home");

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isLoading);
  }, [isLoading]);

  useEffect(() => {
    document.title =
      page === "shop"
        ? "CRAT Shop | Stationery & Printing Supplies — CR.Arcent Technology"
        : "CR.Arcent Technology | IT, Software, Networking & Digital Solutions";
  }, [page ]);

  const navigate = useCallback(
    (target) => {
      if (target === "#shop") {
        setPage("shop");
      } else if (page !== "home") {
        setPage("home");
        // Wait for home sections to render before scrolling.
        setTimeout(() => scrollToHash(target), 100);
      } else {
        scrollToHash(target);
      }
    },
    [page]
  );

  return (
    <ShopProvider>
      <div className="min-h-screen bg-white">
        {isLoading && <SplashScreen onLoadingComplete={() => setIsLoading(false)} />}

        {!isLoading && (
          <>
            <Header page={page} onNavigate={navigate} />
            {page === "home" ? (
              // CBG Pro editorial canvas: wide 1440px container with generous gutters.
              <main
                id="main"
                className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14"
              >
                <Hero />
                <TrustBar />
                <About />
                <Services onShop={() => navigate("#shop")} />
                <TechSpotlights onShop={() => navigate("#shop")} />
                <TrainingSection />
                <Portfolio />
                <Team />
                <WhyChooseUs />
                <Testimonials />
                <CTA />
                <QuoteSection />
                <Contact />
              </main>
            ) : (
              <main id="main">
                <ShopPage onBackHome={() => navigate("#home")} />
              </main>
            )}
            <Footer onAdmin={() => setAdminOpen(true)} onNavigate={navigate} />
          </>
        )}

        <CartDrawer onBrowseShop={() => navigate("#shop")} />
        <AdminPanel open={adminOpen} onClose={() => setAdminOpen(false)} />
        <Chatbot />
      </div>
    </ShopProvider>
  );
}

export default App;
