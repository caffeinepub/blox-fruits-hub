import {
  Anchor,
  ChevronRight,
  Clock,
  Coins,
  Crown,
  Gift,
  Menu,
  Shield,
  ShoppingCart,
  Star,
  Sword,
  Terminal,
  Trophy,
  Users,
  Wifi,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SiDiscord } from "react-icons/si";

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "ECONOMY", href: "#economy" },
  { label: "SHOP", href: "#shop" },
  { label: "COMMANDS", href: "#commands" },
  { label: "REWARDS", href: "#rewards" },
];

const SHOP_ROLES = [
  { name: "Pirate Rookie", price: 500 },
  { name: "Sea Grinder", price: 1500 },
  { name: "Bounty Booster", price: 3500 },
  { name: "Sea Emperor", price: 7500 },
  { name: "VIP / Flex Role", price: 8000 },
];

const SHOP_SERVICES = [
  { name: "Value Check / Trade Advice", price: 250 },
  { name: "1 Raid Carry", price: 1000 },
  { name: "Trial Help", price: 1500 },
  { name: "Boss Help", price: 1800 },
  { name: "5 Raid Carries", price: 4500 },
  { name: "Boss Grind Help", price: 6000 },
  { name: "Custom Role", price: 4000 },
  { name: "Self Promo / Ad Slot", price: 5000 },
];

const COMMANDS = [
  { cmd: "/balance", desc: "Check your current Beli balance", admin: false },
  { cmd: "/daily", desc: "Claim your 50 Beli daily reward", admin: false },
  {
    cmd: "/leaderboard",
    desc: "View the top 10 richest members",
    admin: false,
  },
  { cmd: "/earnings", desc: "See role earnings per bump", admin: false },
  { cmd: "/addbeli", desc: "Add Beli to a user", admin: true },
  { cmd: "/removebeli", desc: "Remove Beli from a user", admin: true },
  { cmd: "/setbeli", desc: "Set a user's Beli amount", admin: true },
  { cmd: "/shoppanel", desc: "Send the interactive shop panel", admin: true },
  { cmd: "/setupserver", desc: "Auto-setup channels and roles", admin: true },
];

const ROLE_REWARDS = [
  { role: "Sea Emperor", reward: 100, teal: false },
  { role: "Bounty Booster", reward: 75, teal: true },
  { role: "Sea Grinder", reward: 50, teal: false },
  { role: "Pirate Rookie", reward: 35, teal: true },
  { role: "Member", reward: 25, teal: false },
];

const REVIEWS = [
  {
    author: "xShadowKing99",
    text: "Best Blox Fruits server I've joined. The economy system is insane and the raid carries are legit!",
    stars: 5,
  },
  {
    author: "PirateQueen_Liz",
    text: "Got my Sea Emperor role in a week. Staff actually helps and the boss grind service is worth every Beli.",
    stars: 5,
  },
  {
    author: "BloxMasterFR",
    text: "Love the daily rewards and bump system. Super active community and the shop has everything you need.",
    stars: 5,
  },
];

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

function Particles() {
  const pts = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    size: (i % 3) * 1.5 + 2,
    left: (i * 7.3) % 100,
    dur: 18 + ((i * 3.1) % 14),
    delay: (i * 2.3) % 10,
  }));
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {pts.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setOpen(false);
    scrollTo(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050B16]/90 backdrop-blur-md border-b border-white/5 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a
            href="#home"
            data-ocid="nav.link"
            className="flex items-center gap-2"
          >
            <span className="text-2xl">🏴‍☠️</span>
            <span className="font-poppins font-bold text-lg tracking-wide">
              <span className="text-gradient-gold">Blox Fruits</span>
              <span className="text-white"> Hub</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                data-ocid="nav.link"
                className="text-xs font-semibold tracking-widest text-muted-foreground hover:text-teal transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="https://discord.gg/XcCZThfME6"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="nav.primary_button"
            className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full gradient-teal text-navy-950 font-semibold text-sm tracking-wide pulse-glow hover:opacity-90 transition-opacity"
          >
            <SiDiscord className="w-4 h-4" />
            JOIN DISCORD
          </a>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            data-ocid="nav.toggle"
            className="md:hidden text-foreground p-2"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#050B16]/95 backdrop-blur-md border-b border-white/5"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  data-ocid="nav.link"
                  className="text-sm font-semibold tracking-widest text-muted-foreground hover:text-teal transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://discord.gg/XcCZThfME6"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="nav.primary_button"
                className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full gradient-teal text-navy-950 font-semibold text-sm"
              >
                <SiDiscord className="w-4 h-4" />
                JOIN DISCORD
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function LiveDot() {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-widest px-1.5 py-0.5 rounded bg-green-500/15 text-green-400 border border-green-500/30 leading-none">
      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
      LIVE
    </span>
  );
}

function HeroSection({
  onMemberCount,
}: { onMemberCount: (n: number) => void }) {
  const [memberCount, setMemberCount] = useState<string>("...");
  const [onlineCount, setOnlineCount] = useState<string>("...");

  useEffect(() => {
    const fetchCounts = () => {
      fetch("https://discord.com/api/v9/invites/XcCZThfME6?with_counts=true")
        .then((r) => r.json())
        .then((data) => {
          const members = data.approximate_member_count as number;
          const online = data.approximate_presence_count as number;
          setMemberCount(members.toLocaleString());
          setOnlineCount(online.toLocaleString());
          onMemberCount(members);
        })
        .catch(() => {
          setMemberCount("--");
          setOnlineCount("--");
        });
    };

    fetchCounts();
    const interval = setInterval(fetchCounts, 180000);
    return () => clearInterval(interval);
  }, [onMemberCount]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.75 0.12 192), transparent)",
          }}
        />
        <div
          className="absolute top-1/2 right-1/4 w-72 h-72 rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(0.81 0.13 80 / 0.08), transparent)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="mb-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest border border-teal/30 text-teal bg-teal/5">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse"
                  style={{ backgroundColor: "oklch(0.75 0.12 192)" }}
                />
                LIVE COMMUNITY
              </span>
            </div>

            <h1 className="font-poppins font-black text-4xl sm:text-5xl lg:text-6xl uppercase leading-tight mb-6">
              <span className="text-gradient-gold">EMBARK ON</span>
              <br />
              <span className="text-foreground">THE ULTIMATE</span>
              <br />
              <span className="text-teal">BLOX FRUITS</span>
              <br />
              <span className="text-foreground">ADVENTURE!</span>
            </h1>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
              Join thousands of pirates in the most rewarding Blox Fruits
              community. Earn Beli, buy exclusive roles, get raid carries, and
              dominate the seas with our powered-up bot economy system.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a
                href="https://discord.gg/XcCZThfME6"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="hero.primary_button"
                className="flex items-center gap-2 px-8 py-3.5 rounded-full gradient-teal font-bold text-sm tracking-wide glow-teal hover:opacity-90 transition-opacity"
                style={{ color: "#050B16" }}
              >
                <SiDiscord className="w-5 h-5" />
                JOIN THE ADVENTURE NOW!
                <ChevronRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => scrollTo("#shop")}
                data-ocid="hero.secondary_button"
                className="flex items-center gap-2 px-8 py-3.5 rounded-full border border-gold/40 text-gold font-bold text-sm tracking-wide hover:bg-gold/10 transition-colors"
              >
                <ShoppingCart className="w-4 h-4" />
                VIEW SHOP
              </button>
            </div>

            <div className="flex gap-4 flex-wrap">
              <div
                data-ocid="hero.card"
                className="flex items-center gap-3 px-5 py-3 rounded-xl border border-teal/20 bg-card/60 backdrop-blur-sm card-glow"
              >
                <Users className="w-5 h-5 text-teal" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg text-foreground">
                      {memberCount}
                    </span>
                    <LiveDot />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Live Members
                  </div>
                </div>
              </div>
              <div
                data-ocid="hero.card"
                className="flex items-center gap-3 px-5 py-3 rounded-xl border border-gold/20 bg-card/60 backdrop-blur-sm glow-gold"
              >
                <Wifi className="w-5 h-5 text-gold" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg text-foreground">
                      {onlineCount}
                    </span>
                    <LiveDot />
                  </div>
                  <div className="text-xs text-muted-foreground">Live</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-teal/20 glow-teal">
              <img
                src="/assets/generated/hero-pirate-ship.dim_800x600.jpg"
                alt="Pirate ship on stormy seas"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B16]/60 via-transparent to-transparent" />
            </div>
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="absolute -bottom-4 -left-4 px-4 py-2.5 rounded-xl border border-gold/30 glow-gold"
              style={{ backgroundColor: "#0E2233" }}
            >
              <div className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-gold" />
                <div>
                  <div className="text-xs text-muted-foreground">
                    Daily Reward
                  </div>
                  <div className="font-bold text-gold text-sm">+50 Beli</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: <Coins className="w-8 h-8" />,
      title: "Server Economy",
      desc: "Earn Beli through daily rewards, server bumps, and events. Climb the leaderboard and flex your wealth.",
      teal: false,
      href: "#economy",
    },
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "Hub Shop",
      desc: "Spend Beli on exclusive roles and powerful services. From raid carries to custom roles.",
      teal: true,
      href: "#shop",
    },
    {
      icon: <Terminal className="w-8 h-8" />,
      title: "Bot Commands",
      desc: "Powerful slash commands for tracking balance, claiming daily rewards, and managing economy.",
      teal: false,
      href: "#commands",
    },
    {
      icon: <Crown className="w-8 h-8" />,
      title: "Role Rewards",
      desc: "Higher roles earn more Beli per bump. Invest in your rank and watch earnings multiply.",
      teal: true,
      href: "#rewards",
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins font-bold text-3xl uppercase tracking-widest text-gold mb-4">
            EVERYTHING YOU NEED
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            One server. Complete Blox Fruits ecosystem.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid="features.card"
              className={`group p-8 rounded-2xl bg-card/60 backdrop-blur-sm border ${
                f.teal ? "border-teal/20" : "border-gold/20"
              } card-glow hover:scale-[1.02] transition-transform duration-300`}
            >
              <div className={f.teal ? "text-teal mb-4" : "text-gold mb-4"}>
                {f.icon}
              </div>
              <h3
                className={`font-poppins font-bold text-xl mb-3 ${f.teal ? "text-teal" : "text-gold"}`}
              >
                {f.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {f.desc}
              </p>
              <a
                href={f.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(f.href);
                }}
                data-ocid="features.secondary_button"
                className={`inline-flex items-center gap-1 text-sm font-semibold ${f.teal ? "text-teal" : "text-gold"} hover:opacity-70 transition-opacity`}
              >
                Learn more <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EconomySection() {
  const items = [
    {
      icon: <Gift className="w-8 h-8 text-teal" />,
      title: "Daily Reward",
      value: "50 Beli",
      desc: "Claim every 24 hours with /daily. Never miss a day.",
      border: "border-teal/20",
    },
    {
      icon: <Clock className="w-8 h-8 text-gold" />,
      title: "Bump Reward",
      value: "Up to 100 Beli",
      desc: "Bump on DISBOARD every 2 hours. Higher roles earn more.",
      border: "border-gold/20",
    },
    {
      icon: <Trophy className="w-8 h-8 text-teal" />,
      title: "Leaderboard",
      value: "Top 10 Board",
      desc: "Top 10 richest members with /leaderboard. Compete for #1.",
      border: "border-teal/20",
    },
  ];

  return (
    <section id="economy" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins font-bold text-3xl uppercase tracking-widest text-gold mb-4">
            SERVER ECONOMY
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            The Beli economy rewards active, loyal pirates. Here's how to stack
            your wealth.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid="economy.card"
              className={`p-8 rounded-2xl bg-card/60 backdrop-blur-sm border ${item.border} card-glow text-center`}
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <div className="font-poppins font-bold text-2xl text-foreground mb-1">
                {item.value}
              </div>
              <div className="font-semibold text-sm tracking-wide text-gold uppercase mb-3">
                {item.title}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShopSection() {
  return (
    <section id="shop" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins font-bold text-3xl uppercase tracking-widest text-gold mb-4">
            🛒 HUB SHOP
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            Spend your hard-earned Beli on exclusive roles and powerful
            services.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-poppins font-bold text-xl text-teal uppercase tracking-widest mb-6 flex items-center gap-2">
              <Crown className="w-5 h-5" /> Exclusive Roles
            </h3>
            <div className="space-y-3" data-ocid="shop.list">
              {SHOP_ROLES.map((item, i) => (
                <div
                  key={item.name}
                  data-ocid={`shop.item.${i + 1}`}
                  className="flex items-center justify-between p-4 rounded-xl bg-card/60 border border-teal/15 hover:border-teal/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Anchor className="w-4 h-4 text-teal" />
                    <span className="font-medium text-foreground">
                      {item.name}
                    </span>
                  </div>
                  <span className="font-bold text-gold">
                    {item.price.toLocaleString()} Beli
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-poppins font-bold text-xl text-gold uppercase tracking-widest mb-6 flex items-center gap-2">
              <Sword className="w-5 h-5" /> Services
            </h3>
            <div className="space-y-3" data-ocid="shop.list">
              {SHOP_SERVICES.map((item, i) => (
                <div
                  key={item.name}
                  data-ocid={`shop.item.${i + 1}`}
                  className="flex items-center justify-between p-4 rounded-xl bg-card/60 border border-gold/15 hover:border-gold/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Zap className="w-4 h-4 text-gold" />
                    <span className="font-medium text-foreground text-sm">
                      {item.name}
                    </span>
                  </div>
                  <span className="font-bold text-teal whitespace-nowrap ml-4">
                    {item.price.toLocaleString()} Beli
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 p-6 rounded-2xl border border-teal/20 bg-teal/5 text-center"
        >
          <p className="text-muted-foreground text-sm">
            💡 <span className="text-foreground font-medium">How to buy:</span>{" "}
            Use{" "}
            <code className="text-teal font-mono text-xs bg-teal/10 px-1.5 py-0.5 rounded">
              /balance
            </code>{" "}
            to check your Beli, then click shop panel buttons in{" "}
            <span className="text-gold font-medium">#🛒-shop</span> on Discord.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function CommandsSection() {
  return (
    <section id="commands" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins font-bold text-3xl uppercase tracking-widest text-gold mb-4">
            ⚡ BOT COMMANDS
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            All slash commands available in the Discord server.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4" data-ocid="commands.list">
          {COMMANDS.map((cmd, i) => (
            <motion.div
              key={cmd.cmd}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              data-ocid={`commands.item.${i + 1}`}
              className={`flex items-start gap-4 p-5 rounded-xl bg-card/60 border ${
                cmd.admin
                  ? "border-gold/20 hover:border-gold/40"
                  : "border-teal/15 hover:border-teal/40"
              } transition-colors`}
            >
              <Terminal
                className={`w-5 h-5 mt-0.5 flex-shrink-0 ${cmd.admin ? "text-gold" : "text-teal"}`}
              />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <code
                    className={`font-mono font-bold text-sm ${cmd.admin ? "text-gold" : "text-teal"}`}
                  >
                    {cmd.cmd}
                  </code>
                  {cmd.admin && (
                    <span className="text-xs px-1.5 py-0.5 rounded bg-gold/10 text-gold border border-gold/20">
                      Admin
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground text-sm">{cmd.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RoleRewardsSection() {
  const max = Math.max(...ROLE_REWARDS.map((r) => r.reward));

  return (
    <section id="rewards" className="py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins font-bold text-3xl uppercase tracking-widest text-gold mb-4">
            👑 ROLE REWARDS
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            Earn Beli every time you bump the server. Higher roles multiply your
            earnings!
          </p>
        </motion.div>

        <div className="space-y-4" data-ocid="rewards.list">
          {ROLE_REWARDS.map((r, i) => (
            <motion.div
              key={r.role}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid={`rewards.item.${i + 1}`}
              className="flex items-center gap-6 p-5 rounded-xl bg-card/60 border border-white/5 card-glow"
            >
              <div
                className={
                  r.teal ? "text-teal flex-shrink-0" : "text-gold flex-shrink-0"
                }
              >
                {i === 0 ? (
                  <Crown className="w-6 h-6" />
                ) : i === 1 ? (
                  <Shield className="w-6 h-6" />
                ) : i === 2 ? (
                  <Sword className="w-6 h-6" />
                ) : i === 3 ? (
                  <Anchor className="w-6 h-6" />
                ) : (
                  <Users className="w-6 h-6" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-foreground">
                    {r.role}
                  </span>
                  <span
                    className={`font-bold text-lg ${r.teal ? "text-teal" : "text-gold"}`}
                  >
                    +{r.reward} Beli
                  </span>
                </div>
                <div
                  className="h-2 rounded-full overflow-hidden"
                  style={{ backgroundColor: "oklch(0.78 0.04 230 / 0.1)" }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(r.reward / max) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.1 + 0.3 }}
                    className="h-full rounded-full"
                    style={{
                      background: r.teal
                        ? "oklch(0.75 0.12 192)"
                        : "oklch(0.81 0.13 80)",
                    }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 p-6 rounded-2xl border border-gold/20 bg-gold/5 text-center"
        >
          <p className="text-muted-foreground text-sm">
            🔔 Bump the server in{" "}
            <span className="text-gold font-medium">#📢-bump</span> every{" "}
            <span className="text-foreground font-medium">2 hours</span> using{" "}
            <code className="text-teal font-mono text-xs">/bump</code> via{" "}
            <span className="text-foreground font-medium">DISBOARD</span> to
            earn rewards automatically.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins font-bold text-3xl uppercase tracking-widest text-gold mb-4">
            COMMUNITY REVIEWS
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            What our pirates say about Blox Fruits Hub.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6">
          {REVIEWS.map((rev, i) => (
            <motion.div
              key={rev.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid={`reviews.item.${i + 1}`}
              className="p-6 rounded-2xl bg-card/60 border border-white/5 card-glow"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: rev.stars }, (_, j) => (
                  <Star
                    key={`${rev.author}-star-${j}`}
                    className="w-4 h-4"
                    style={{
                      color: "oklch(0.81 0.13 80)",
                      fill: "oklch(0.81 0.13 80)",
                    }}
                  />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                "{rev.text}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs gradient-teal"
                  style={{ color: "#050B16" }}
                >
                  {rev.author[0]}
                </div>
                <span className="font-semibold text-sm text-foreground">
                  {rev.author}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ memberCount }: { memberCount: number | null }) {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  const memberLabel =
    memberCount != null ? `${memberCount.toLocaleString()}+` : "...";

  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🏴‍☠️</span>
              <span className="font-poppins font-bold text-lg">
                <span className="text-gradient-gold">Blox Fruits</span>
                <span className="text-white"> Hub</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              The ultimate Blox Fruits Discord community. Earn, trade, and
              conquer the seas.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="font-semibold text-xs tracking-widest text-gold uppercase mb-1">
              Navigation
            </div>
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                data-ocid="footer.link"
                className="text-sm text-muted-foreground hover:text-teal transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div>
            <div className="font-semibold text-xs tracking-widest text-gold uppercase mb-4">
              Join Us
            </div>
            <a
              href="https://discord.gg/XcCZThfME6"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="footer.primary_button"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-teal font-bold text-sm tracking-wide glow-teal hover:opacity-90 transition-opacity mb-4"
              style={{ color: "#050B16" }}
            >
              <SiDiscord className="w-5 h-5" />
              JOIN DISCORD
            </a>
            <p className="text-muted-foreground text-xs mt-3">
              {memberLabel} pirates already on board.
            </p>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">
            © {year} Blox Fruits Hub. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal hover:opacity-80 transition-opacity"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [liveMembers, setLiveMembers] = useState<number | null>(null);

  return (
    <div className="relative min-h-screen font-poppins">
      <Particles />
      <NavBar />
      <main>
        <HeroSection onMemberCount={setLiveMembers} />
        <FeaturesSection />
        <EconomySection />
        <ShopSection />
        <CommandsSection />
        <RoleRewardsSection />
        <ReviewsSection />
      </main>
      <Footer memberCount={liveMembers} />
    </div>
  );
}
