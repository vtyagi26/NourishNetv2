import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Leaf,
  Brain,
  Truck,
  HeartHandshake,
} from "lucide-react";

export default function Landing() {
  const features = [
    {
      icon: Brain,
      title: "AI Waste Prediction",
      desc: "Predict surplus food before it becomes waste using machine learning algorithms.",
    },
    {
      icon: Truck,
      title: "Real-time Delivery",
      desc: "Track volunteers and deliveries with live location updates and smart routing.",
    },
    {
      icon: HeartHandshake,
      title: "NGO Network",
      desc: "Instantly connect restaurants with nearby NGOs, shelters, and food banks.",
    },
  ];

  const stats = [
    ["15K+", "Meals Saved"],
    ["320+", "Restaurants"],
    ["140+", "NGOs"],
    ["98%", "Success Rate"],
  ];

  // Staggered animation variants for lists
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-[#050B14] text-slate-200 overflow-hidden relative selection:bg-emerald-500/30 selection:text-emerald-200">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        {/* Glowing Orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-emerald-500/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-cyan-500/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[60vw] h-[20vw] bg-emerald-400/5 blur-[100px] rounded-full" />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-2xl bg-[#050B14]/60 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4 lg:px-8">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)] group-hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all duration-300">
              <Leaf className="text-white" size={22} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Nourish<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Net</span>
            </h1>
          </Link>
          
          <div className="flex items-center gap-4">
            <Link
              to="/auth/login"
              className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all duration-300"
            >
              Log in
            </Link>
            <Link
              to="/auth/register"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white text-sm font-semibold shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] hover:scale-[1.02] active:scale-95 transition-all duration-300"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-20 lg:pt-32 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-8 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Smart Food Redistribution Platform
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-white mb-6">
              Reduce{" "}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                  Food Waste
                </span>
              </span>
              <br />
              Feed More Lives
            </h1>
            
            <p className="text-slate-400 text-lg lg:text-xl leading-relaxed mb-10 max-w-xl font-light">
              NourishNet intelligently connects restaurants, NGOs, volunteers, and food banks to rescue surplus food before it ends up in landfills.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/auth/register"
                className="group flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white text-slate-950 font-semibold hover:bg-slate-100 transition-all duration-300"
              >
                Start Rescuing Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/auth/login"
                className="flex items-center justify-center px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                Partner Sign In
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-lg"
          >
            {/* Floating animation wrapper */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative z-10 rounded-3xl border border-white/10 bg-slate-900/50 backdrop-blur-2xl p-8 shadow-2xl shadow-emerald-500/10"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 to-cyan-500/5 rounded-3xl" />
              <img
                src="https://illustrations.popsy.co/gray/delivery.svg"
                alt="Delivery illustration"
                className="w-full relative z-10 drop-shadow-2xl opacity-90"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
        >
          {stats.map((item) => (
            <motion.div
              key={item[1]}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group relative rounded-3xl bg-gradient-to-b from-white/10 to-transparent p-px transition-all duration-300"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-emerald-500/0 to-emerald-500/0 group-hover:from-emerald-500/10 transition-colors duration-500" />
              <div className="relative h-full rounded-[23px] bg-[#0A1120] backdrop-blur-xl p-8 text-center border border-white/5">
                <h2 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400 mb-2">
                  {item[0]}
                </h2>
                <p className="text-sm font-medium text-emerald-400/80 tracking-wide uppercase">
                  {item[1]}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-emerald-400 font-semibold tracking-wider text-sm">HOW IT WORKS</span>
          <h2 className="text-3xl lg:text-5xl font-bold mt-4 text-white">
            Rescue food in 4 simple steps
          </h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-4 gap-6 relative"
        >
          {/* Connector Line for Desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent -translate-y-1/2 z-0" />

          {[
            { title: "Restaurant", desc: "Upload surplus food details available for donation." },
            { title: "AI Analysis", desc: "Predicts optimal matches and prioritizes urgency." },
            { title: "NGO Claim", desc: "Nearby organizations claim available food instantly." },
            { title: "Delivery", desc: "Volunteers deliver food safely to beneficiaries." },
          ].map((step, index) => (
            <motion.div
              key={step.title}
              variants={itemVariants}
              className="relative z-10 rounded-3xl bg-[#0A1120] border border-white/5 p-8 text-center hover:bg-white/[0.03] transition-colors duration-300"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 flex items-center justify-center text-2xl font-bold text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.15)] mb-6">
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-24 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-full bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
          <span className="text-cyan-400 font-semibold tracking-wider text-sm">POWERFUL FEATURES</span>
          <h2 className="text-3xl lg:text-5xl font-bold mt-4 text-white">
            Everything needed to end waste
          </h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-6 relative z-10"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="group p-8 rounded-3xl bg-gradient-to-b from-white/[0.08] to-transparent border border-white/10 hover:border-emerald-500/30 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors duration-300 mb-6 border border-white/5 group-hover:border-emerald-500/30">
                  <Icon className="text-emerald-400" size={26} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Impact Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-emerald-400 font-semibold tracking-wider text-sm">OUR MISSION</span>
            <h2 className="text-3xl lg:text-5xl font-bold mt-4 mb-6 text-white leading-tight">
              Connecting Food, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">People & Purpose</span>
            </h2>
            <p className="text-slate-400 leading-relaxed text-lg mb-10 font-light">
              Every day, restaurants throw away perfectly edible food while thousands struggle to find a meal. NourishNet bridges this gap using AI prediction, seamless NGO coordination, and community-driven volunteer delivery.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#0A1120] border border-white/5 rounded-2xl p-6 hover:bg-white/[0.02] transition-colors">
                <h3 className="text-4xl font-bold text-white mb-2">24/7</h3>
                <p className="text-emerald-400 text-sm font-medium">Smart Monitoring</p>
              </div>
              <div className="bg-[#0A1120] border border-white/5 rounded-2xl p-6 hover:bg-white/[0.02] transition-colors">
                <h3 className="text-4xl font-bold text-white mb-2">AI</h3>
                <p className="text-cyan-400 text-sm font-medium">Waste Prediction</p>
              </div>
            </div>
          </div>

          <div className="relative lg:ml-10">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 blur-3xl rounded-full" />
            <div className="relative rounded-[2rem] border border-white/10 bg-slate-900/50 backdrop-blur-2xl p-8 shadow-2xl">
              <img
                src="https://illustrations.popsy.co/gray/team-work.svg"
                alt="Team working together"
                className="w-full opacity-90 drop-shadow-lg filter brightness-110"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-6 lg:px-8 pb-32 pt-10">
        <div className="relative overflow-hidden rounded-[2.5rem] p-12 lg:p-20 text-center bg-gradient-to-br from-[#082f20] to-[#0A1120] border border-emerald-500/20 shadow-[0_0_40px_rgba(16,185,129,0.15)]">
          {/* Decorative background lines */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50" />
          
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              Start Saving Food Today
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10 font-light">
              Join thousands of restaurants, NGOs, and volunteers working together to reduce global food waste and feed those in need.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/auth/register"
                className="inline-flex items-center justify-center bg-white text-slate-900 font-bold px-8 py-4 rounded-2xl hover:scale-105 hover:shadow-[0_0_25px_rgba(255,255,255,0.3)] transition-all duration-300"
              >
                Create Free Account
              </Link>
              <Link
                to="/auth/login"
                className="inline-flex items-center justify-center border border-white/20 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/10 hover:border-white/30 transition-all duration-300"
              >
                Partner Login
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
} 