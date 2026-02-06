import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CreditCard,
  Landmark,
  Lock,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';

const previewServices = [
  {
    id: 'loans',
    title: 'Loans',
    description: 'Compare rates across top banks with instant eligibility checks.',
    meta: 'Personal, Home, Business',
    icon: Landmark,
  },
  {
    id: 'credit-cards',
    title: 'Credit Cards',
    description: 'Curated cards with rewards that match your spend profile.',
    meta: 'Travel, Cashback, Premium',
    icon: CreditCard,
  },
  {
    id: 'accounts',
    title: 'Accounts',
    description: 'Find savings accounts with the best benefits and digital access.',
    meta: 'Salary, Savings, Current',
    icon: Building2,
  },
];

const valuePoints = [
  {
    title: 'Compare multiple banks in one place',
    description: 'See rates, approvals, and benefits side by side before you apply.',
    icon: Sparkles,
  },
  {
    title: 'Personalized recommendations',
    description: 'FinBroker matches services to your credit and income profile.',
    icon: BadgeCheck,
  },
  {
    title: 'CIBIL score visibility',
    description: 'Track your score, receive alerts, and understand the impact of actions.',
    icon: ShieldCheck,
  },
  {
    title: 'Transparent and secure platform',
    description: 'Bank-grade encryption with RBI-aligned compliance flows.',
    icon: Lock,
  },
];

const reviews = [
  {
    name: 'Aditi Malhotra',
    role: 'SME Owner, Pune',
    rating: 5,
    text: 'The approval timeline visibility is a game changer. I felt in control at every step.',
  },
  {
    name: 'Karan Iyer',
    role: 'Tech Lead, Bengaluru',
    rating: 4,
    text: 'FinBroker helped me shortlist cards that actually fit my lifestyle in minutes.',
  },
  {
    name: 'Meera S.',
    role: 'Finance Analyst, Mumbai',
    rating: 5,
    text: 'Clear comparisons, trusted recommendations, and the UI feels incredibly premium.',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, margin: '-80px' },
};

export default function LandingPage() {
  const navigate = useNavigate();

  const handleLoginRedirect = () => navigate('/login');
  const handleRegisterRedirect = () => navigate('/login', { state: { mode: 'register' } });
  const handleExplore = () => {
    const section = document.getElementById('services-preview');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-slate-100 text-slate-900"
      style={{ fontFamily: "'Manrope', 'Segoe UI', sans-serif" }}
    >
      <div className="relative overflow-hidden">
        <div className="absolute -top-24 right-0 h-64 w-64 bg-indigo-200/40 blur-3xl rounded-full" />
        <div className="absolute top-40 -left-20 h-72 w-72 bg-cyan-200/40 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-1/3 h-72 w-72 bg-slate-200/60 blur-3xl rounded-full" />

        <header className="relative z-10 max-w-6xl mx-auto px-6 pt-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-lg">
              F
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">FinBroker</p>
              <p className="text-sm font-semibold text-slate-700">Trusted banking intelligence</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleLoginRedirect}
              className="text-sm font-semibold text-slate-700 hover:text-slate-900 transition"
            >
              Login
            </button>
            <button
              type="button"
              onClick={handleRegisterRedirect}
              className="px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition"
            >
              Get Started
            </button>
          </div>
        </header>

        <section className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-20 grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
          <motion.div {...fadeUp}>
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/70 border border-slate-200 text-xs font-semibold text-slate-600">
              <ShieldCheck size={14} className="text-indigo-600" /> Bank-grade security, RBI-aligned flows
            </div>
            <h1 className="text-4xl sm:text-5xl font-black leading-tight mt-6">
              One platform. Smarter banking decisions.
            </h1>
            <p className="text-lg text-slate-600 mt-5 max-w-xl">
              FinBroker aggregates loans, cards, and accounts so you can compare, apply, and track
              everything from a single secure workspace.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-8">
              <button
                type="button"
                onClick={handleExplore}
                className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold flex items-center gap-2 hover:bg-indigo-700 transition"
              >
                Explore Services
                <ArrowUpRight size={18} />
              </button>
              <button
                type="button"
                onClick={handleRegisterRedirect}
                className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:border-slate-400 transition"
              >
                Get Started
              </button>
            </div>
            <button
              type="button"
              onClick={handleLoginRedirect}
              className="mt-4 text-sm font-semibold text-slate-600 hover:text-slate-900 transition"
            >
              Already a user? Login
            </button>
            <div className="flex flex-wrap gap-4 mt-10 text-xs text-slate-500">
              <span className="flex items-center gap-2">
                <Lock size={14} className="text-slate-600" /> 256-bit encryption
              </span>
              <span className="flex items-center gap-2">
                <BadgeCheck size={14} className="text-slate-600" /> Trusted by users across India
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-slate-600" /> Continuous monitoring
              </span>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-200/40 via-transparent to-cyan-200/40 rounded-[32px] blur-2xl" />
            <div className="relative bg-white/90 backdrop-blur border border-white rounded-[32px] p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400">Preview</p>
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                  Live insights
                </span>
              </div>
              <div className="mt-6 space-y-4">
                {previewServices.map((service) => (
                  <div
                    key={service.id}
                    className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                        <service.icon size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="text-base font-semibold text-slate-900">{service.title}</h3>
                          <span className="text-[11px] font-semibold text-slate-400">Login required</span>
                        </div>
                        <p className="text-sm text-slate-500 mt-1">{service.description}</p>
                        <p className="text-xs text-slate-400 mt-2">{service.meta}</p>
                        <button
                          type="button"
                          onClick={handleLoginRedirect}
                          className="mt-3 text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
                        >
                          Apply now
                          <ArrowUpRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>
      </div>

      <section id="services-preview" className="max-w-6xl mx-auto px-6 py-16">
        <motion.div {...fadeUp}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Services Preview</p>
              <h2 className="text-3xl font-black text-slate-900 mt-3">
                A smarter way to preview banking services
              </h2>
              <p className="text-slate-600 mt-3 max-w-2xl">
                Get a glimpse of high-demand products with transparent comparisons. Log in to view the full marketplace
                and apply.
              </p>
            </div>
            <button
              type="button"
              onClick={handleLoginRedirect}
              className="px-5 py-2 rounded-full border border-slate-300 text-sm font-semibold text-slate-700 hover:border-slate-400 transition"
            >
              View All (Login required)
            </button>
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-10">
          {previewServices.map((service, index) => (
            <motion.div
              key={service.id}
              {...fadeUp}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-[28px] border border-slate-100 p-6 shadow-sm hover:shadow-lg transition"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center">
                <service.icon size={22} />
              </div>
              <h3 className="text-xl font-semibold mt-4">{service.title}</h3>
              <p className="text-sm text-slate-500 mt-2">{service.description}</p>
              <p className="text-xs text-slate-400 mt-3">{service.meta}</p>
              <button
                type="button"
                onClick={handleLoginRedirect}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600"
              >
                Apply (Login required)
                <ArrowUpRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <motion.div {...fadeUp}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-300">Why FinBroker</p>
            <h2 className="text-3xl font-black mt-3">Clarity, trust, and control for every banking decision</h2>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 mt-10">
            {valuePoints.map((point, index) => (
              <motion.div
                key={point.title}
                {...fadeUp}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-[24px] p-6 hover:bg-white/10 transition"
              >
                <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-indigo-200">
                  <point.icon size={20} />
                </div>
                <h3 className="text-lg font-semibold mt-4">{point.title}</h3>
                <p className="text-sm text-indigo-100 mt-2">{point.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <motion.div {...fadeUp}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Reviews & Trust</p>
              <h2 className="text-3xl font-black text-slate-900 mt-3">Trusted by serious banking customers</h2>
              <p className="text-slate-600 mt-3 max-w-2xl">
                FinBroker balances speed with compliance so your data stays protected while you move faster.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-slate-500">
              <span className="px-3 py-1 rounded-full bg-slate-100">Bank-grade security</span>
              <span className="px-3 py-1 rounded-full bg-slate-100">256-bit encryption</span>
              <span className="px-3 py-1 rounded-full bg-slate-100">RBI-ready workflows</span>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3 mt-10">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              {...fadeUp}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-[28px] border border-slate-100 p-6 shadow-sm hover:shadow-lg transition"
            >
              <div className="flex items-center gap-1">
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star key={idx} size={16} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-600 mt-4">"{review.text}"</p>
              <div className="mt-6">
                <p className="text-sm font-semibold text-slate-900">{review.name}</p>
                <p className="text-xs text-slate-500">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <motion.div
          {...fadeUp}
          className="bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 text-white rounded-[32px] p-10 lg:p-12 relative overflow-hidden"
        >
          <div className="absolute -top-20 right-0 h-64 w-64 bg-indigo-500/20 blur-3xl rounded-full" />
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-200">Get Started</p>
            <h2 className="text-3xl font-black mt-3">Create your free FinBroker account</h2>
            <p className="text-sm text-indigo-100 mt-3 max-w-2xl">
              Login to access all services, submit applications, and track every update in one dashboard.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-8">
              <button
                type="button"
                onClick={handleLoginRedirect}
                className="px-6 py-3 rounded-xl bg-white text-slate-900 font-semibold hover:bg-slate-100 transition"
              >
                Login to access all services
              </button>
              <button
                type="button"
                onClick={handleRegisterRedirect}
                className="px-6 py-3 rounded-xl border border-white/30 text-white font-semibold hover:border-white/60 transition"
              >
                Create your free account
              </button>
            </div>
            <p className="text-xs text-indigo-200 mt-6">No payments. No hidden charges.</p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
