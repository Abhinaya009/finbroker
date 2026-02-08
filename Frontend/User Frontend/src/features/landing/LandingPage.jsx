import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Background from './components/Background';
import LandingHeader from './components/LandingHeader';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import ValueSection from './components/ValueSection';
import ReviewsSection from './components/ReviewsSection';
import Footer from './components/Footer';
import ApplyPromptModal from './components/ApplyPromptModal';
import ServiceDetailsModal from './components/ServiceDetailsModal';
import { useAuth } from '../../hooks/useAuth';
import { previewServices, reviews, valuePoints } from './landingData';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, margin: '-80px' },
};

export default function LandingPage() {
  const navigate = useNavigate();
  const [applyPromptOpen, setApplyPromptOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [detailService, setDetailService] = useState(null);
  const { isAuthenticated } = useAuth();

  const services = useMemo(() => previewServices, []);

  const handleLoginRedirect = () => navigate('/login');
  const handleRegisterRedirect = () => navigate('/register');
  const handleExplore = () => {
    const section = document.getElementById('services-preview');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };
  const handleApplyPrompt = (service) => {
    setSelectedService(service);
    setDetailService(null);
    if (isAuthenticated()) {
      navigate('/apply', { state: { serviceId: service.id } });
      return;
    }
    setApplyPromptOpen(true);
  };
  const handleApplyLogin = () => {
    setApplyPromptOpen(false);
    navigate('/login', {
      state: {
        redirectTo: '/apply',
        serviceId: selectedService?.id,
      },
    });
  };
  const handleApplyRegister = () => {
    setApplyPromptOpen(false);
    navigate('/register', {
      state: {
        redirectTo: '/apply',
        serviceId: selectedService?.id,
      },
    });
  };

  return (
    <div
      className="min-h-screen bg-[#F3F2EE] text-[#043730]"
      style={{ fontFamily: "'Poppins', 'Segoe UI', sans-serif" }}
    >
      <div className="relative overflow-hidden">
        <Background />
        <LandingHeader onLogin={handleLoginRedirect} onRegister={handleRegisterRedirect} />
        <HeroSection
          fadeUp={fadeUp}
          onExplore={handleExplore}
          onRegister={handleRegisterRedirect}
          onLogin={handleLoginRedirect}
        />
      </div>

      <ServicesSection
        services={services}
        onApply={handleApplyPrompt}
        onExplore={handleExplore}
        fadeUp={fadeUp}
        onSelect={setDetailService}
      />
      <ValueSection points={valuePoints} fadeUp={fadeUp} />
      <ReviewsSection reviews={reviews} fadeUp={fadeUp} />

      <section id="get-started" className="max-w-6xl mx-auto px-6 pb-20">
        <div className="bg-gradient-to-r from-[#043730] via-[#120091] to-[#043730] text-white rounded-[28px] p-10 lg:p-12 relative overflow-hidden">
          <div className="absolute -top-20 right-0 h-64 w-64 bg-[#1DA1F2]/25 blur-3xl rounded-full" />
          <div className="relative z-10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.3em] text-white/70">Get Started</p>
            <h2 className="text-[28px] sm:text-[32px] font-semibold mt-3">Create your free FinBroker account</h2>
            <p className="text-[16px] text-white/80 mt-3 max-w-2xl leading-relaxed">
              Unlock full comparisons, submit applications, and track every update in one dashboard.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-8">
              <button
                type="button"
                onClick={handleLoginRedirect}
                className="px-6 py-3 rounded-xl bg-white text-[#043730] font-semibold hover:-translate-y-0.5 hover:shadow-lg transition"
              >
                Login
              </button>
              <button
                type="button"
                onClick={handleRegisterRedirect}
                className="px-6 py-3 rounded-xl border border-white/50 text-white font-semibold hover:-translate-y-0.5 hover:shadow-lg transition"
              >
                Create your free account
              </button>
            </div>
            <p className="text-[12px] text-white/70 mt-6">No payments. No hidden charges.</p>
          </div>
        </div>
      </section>

      <Footer />

      <ApplyPromptModal
        open={applyPromptOpen}
        onClose={() => setApplyPromptOpen(false)}
        onLogin={handleApplyLogin}
        onRegister={handleApplyRegister}
        service={selectedService}
      />
      <ServiceDetailsModal
        open={Boolean(detailService)}
        service={detailService}
        onClose={() => setDetailService(null)}
        onApply={handleApplyPrompt}
      />
    </div>
  );
}
