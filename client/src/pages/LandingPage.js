import { useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import ForUsers from "../components/ForUsers";
import Partners from "../components/Partners";
import Support from "../components/Support";
import Footer from "../components/Footer";

export default function LandingPage() {
  const navigate = useNavigate();
  const location = useLocation();

  /* ✅ THIS IS THE MAGIC */
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  return (
    <>
      <section id="home">
        <Hero onBookDialysis={() => navigate("/patient-signup")} />
      </section>

      <section id="features">
        <Features />
      </section>

      <section id="how">
        <HowItWorks />
      </section>

      <section id="patients">
        <ForUsers />
      </section>

      <section id="centres">
        <Partners />
      </section>

      <section id="support">
        <Support />
      </section>

      <Footer />
    </>
  );
}
