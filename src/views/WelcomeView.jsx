import { useState } from "react";
import { 
  LogIn, 
  UserPlus, 
  Shield, 
  Lock, 
  Mail, 
  ArrowRight, 
  Search, 
  Globe, 
  CheckCircle2, 
  Info, 
  Sparkles, 
  MapPin,
  ChevronRight
} from "lucide-react";

export default function WelcomeView({ onLogin, theme, setTheme }) {
  // SSO Portal Form State
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [academicRole, setAcademicRole] = useState("researcher");
  const [errorMsg, setErrorMsg] = useState("");

  // Industry Explorer State
  const [activeTab, setActiveTab] = useState("healthcare");

  // Custom ResearchHub Theme Palette Constants
  const colors = {
    awsOrange: "#ff9900",
    awsOrangeHover: "#ec7211",
    awsDarkBg: "#232f3e",
    awsSubNavBg: "#19222d",
    awsLightBg: "#f2f3f3",
    awsBorder: "#eaeded",
    awsHeading: "#16191f",
    awsBodyText: "#4d515a",
    awsBlueLink: "#0071c5",
    awsSuccess: "#1d8102"
  };

  const industries = {
    healthcare: {
      title: "Healthcare & Life Sciences",
      subtitle: "Accelerate clinical discoveries and patient outcomes",
      description: "Deliver secure, high-performance cloud infrastructure to process genomic sequencing datasets, manage clinical trials, and run predictive analytics pipelines.",
      image: "/images/aws_healthcare_sciences.png",
      bullets: [
        "HIPAA & GDPR compliant database sandboxes",
        "High-performance compute clusters for 3D molecular structures",
        "Secure storage for electronic health records"
      ]
    },
    financial: {
      title: "Financial Services",
      subtitle: "Optimize risk analytics and secure ledger compliance",
      description: "Transform academic fintech research by simulating high-frequency trading models, optimizing risk analytics, and maintaining secure compliance ledgers.",
      image: "/images/aws_financial_services.png",
      bullets: [
        "Cryptographic sub-millisecond transaction simulation",
        "Automated audit compliance reporting",
        "Predictive risk-modeling compute subnets"
      ]
    },
    media: {
      title: "Media & Entertainment",
      subtitle: "Reinvent rendering pipelines and content delivery",
      description: "Accelerate high-fidelity rendering, video transcoding, and streaming media pipelines on global low-latency edge storage networks.",
      image: "/images/aws_media_entertainment.png",
      bullets: [
        "Scalable cloud rendering engines",
        "Sub-second live video transcoding pipelines",
        "Edge caching with CDN distribution"
      ]
    },
    gaming: {
      title: "Gaming & Simulation",
      subtitle: "Deploy server clusters with low response latency",
      description: "Connect multiplayer game lobbies, run physics engines, and scale backend databases to support millions of concurrent players globally.",
      image: "/images/aws_gaming.png",
      bullets: [
        "Sub-millisecond latency multiplayer server clusters",
        "Real-time database state synchronization",
        "Auto-scaling compute layers for peak traffic"
      ]
    },
    government: {
      title: "Government & Education",
      subtitle: "Secure public clouds with strict compliance audits",
      description: "Empower academic research initiatives with isolated cloud environments that meet strict federal security standards (FedRAMP, NIST).",
      image: "/images/aws_government.png",
      bullets: [
        "Isolated government subnets & IAM restrictions",
        "NIST Compliance blueprints",
        "Encrypted database clusters with strict RBAC"
      ]
    },
    manufacturing: {
      title: "Manufacturing & IoT",
      subtitle: "Optimize warehouse logistics and factory floor data",
      description: "Gather telemetry from millions of simulated factory floor sensors to run predictive AI maintenance routines and optimize supply chains.",
      image: "/images/aws_manufacturing.png",
      bullets: [
        "Industrial IoT messaging ingestion layers",
        "Predictive analytics and sensor anomaly detection",
        "Edge computing nodes for low-connectivity sites"
      ]
    },
    utilities: {
      title: "Power & Utilities",
      subtitle: "Build the grids of tomorrow and model climate grids",
      description: "Model weather simulation grids, track carbon footprint data, and run high-compute simulations for renewable energy grids.",
      image: "/images/aws_power_utilities.png",
      bullets: [
        "High-performance grid simulation engines",
        "Carbon audit telemetry tracking tools",
        "Real-time smart grid sensor analytics"
      ]
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || (mode === "signup" && !fullName)) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }
    
    let role = "researcher";
    if (email.includes("admin")) role = "admin";
    else if (email.includes("pi") || email.includes("manager")) role = "manager";
    
    onLogin(role, fullName || email.split("@")[0]);
  };

  const handleQuickLogin = (role) => {
    let name = "Dr. S. Connor";
    if (role === "admin") name = "Admin Console";
    if (role === "researcher") name = "Fellow Analyst";
    
    onLogin(role, name);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#ffffff", fontFamily: "var(--font-sans)", color: colors.awsBodyText }}>
      
      {/* 1. ResearchHub Top Utility Bar */}
      <div style={{
        height: "35px",
        backgroundColor: colors.awsLightBg,
        borderBottom: `1px solid ${colors.awsBorder}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 40px",
        fontSize: "0.82rem",
        fontWeight: 500,
        color: colors.awsHeading
      }}>
        <div style={{ display: "flex", gap: "20px" }}>
          <span style={{ cursor: "pointer" }}>ResearchHub News</span>
          <span style={{ cursor: "pointer" }}>Contact Us</span>
          <span style={{ cursor: "pointer" }}>Support</span>
          <span style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}><Globe size={13} /> English</span>
          <span 
            style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", color: colors.awsOrangeHover, fontWeight: 600 }}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            Theme: {theme === "dark" ? "Dark" : "Light"}
          </span>
        </div>
        <div style={{ display: "flex", gap: "20px" }}>
          <span style={{ cursor: "pointer" }}>My Account</span>
          <span style={{ cursor: "pointer", fontWeight: 600, color: colors.awsOrange }} onClick={() => scrollToSection("sso-console-gateway")}>Sign In to Console</span>
        </div>
      </div>

      {/* 2. Main ResearchHub Header / Navigation Bar */}
      <header style={{
        height: "70px",
        backgroundColor: "#ffffff",
        borderBottom: `1px solid ${colors.awsBorder}`,
        position: "sticky",
        top: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 40px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.03)"
      }}>
        {/* Logo and Main Nav Links */}
        <div style={{ display: "flex", alignItems: "center", gap: "30px", flex: 1 }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", cursor: "pointer" }} onClick={() => scrollToSection("overview")}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: 1 }}>
              <span style={{ fontSize: "1.6rem", fontWeight: 900, color: "#111827", letterSpacing: "-0.03em" }}>
                Research<span style={{ color: colors.awsOrangeHover }}>Hub</span>
              </span>
              {/* Smile graphic representation */}
              <div style={{
                width: "115px",
                height: "6px",
                borderBottom: `3px solid ${colors.awsOrange}`,
                borderRadius: "50%",
                marginTop: "-2px",
                marginLeft: "2px"
              }} />
            </div>
          </div>

          {/* Search Box in Header */}
          <div style={{
            position: "relative",
            width: "360px",
            display: "flex",
            alignItems: "center"
          }} className="hide-mobile">
            <Search size={15} style={{ position: "absolute", left: "12px", color: colors.awsBodyText }} />
            <input
              type="text"
              placeholder="Search for services, products, and documentation"
              style={{
                width: "100%",
                padding: "8px 12px 8px 36px",
                backgroundColor: colors.awsLightBg,
                border: `1px solid ${colors.awsBorder}`,
                borderRadius: "4px",
                fontSize: "0.85rem",
                color: colors.awsHeading
              }}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <button 
            onClick={() => scrollToSection("sso-console-gateway")}
            className="btn-ghost" 
            style={{ fontSize: "0.88rem", fontWeight: 600, padding: "8px 16px", borderRadius: "4px", border: "1px solid #111827", color: "#111827" }}
          >
            Sign In
          </button>
          
          <button 
            onClick={() => scrollToSection("sso-console-gateway")}
            className="btn"
            style={{ 
              backgroundColor: colors.awsOrange, 
              color: "#111827", 
              fontWeight: 700, 
              fontSize: "0.88rem", 
              padding: "10px 20px", 
              borderRadius: "4px",
              border: "none",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)"
            }}
          >
            Create a ResearchHub Account
          </button>
        </div>
      </header>

      {/* 3. Sub-Navbar */}
      <div style={{
        height: "45px",
        backgroundColor: colors.awsSubNavBg,
        display: "flex",
        alignItems: "center",
        padding: "0 40px",
        gap: "24px",
        fontSize: "0.88rem",
        color: "#ffffff"
      }}>
        {["Overview", "What is New", "Spotlight", "Industries", "Infrastructure Map", "SSO Console Gateway"].map((item, i) => (
          <span 
            key={i} 
            onClick={() => scrollToSection(item.toLowerCase().replace(/\s+/g, "-"))} 
            style={{ 
              cursor: "pointer", 
              fontWeight: 500, 
              opacity: 0.85, 
              transition: "opacity 0.15s ease" 
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
            onMouseLeave={(e) => e.currentTarget.style.opacity = 0.85}
          >
            {item}
          </span>
        ))}
      </div>

      {/* Main Container */}
      <div style={{ padding: "0", display: "flex", flexDirection: "column" }}>
        
        {/* 4. Hero Section: Marketing text & Sphere network graphic */}
        <section id="overview" style={{
          background: "linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)",
          padding: "60px 40px",
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          alignItems: "center",
          gap: "40px"
        }} className="welcome-view-grid">
          
          {/* Hero Left Content */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ 
              display: "inline-flex", 
              alignItems: "center", 
              gap: "8px", 
              color: colors.awsOrangeHover, 
              fontWeight: 700, 
              fontSize: "0.88rem", 
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              backgroundColor: "rgba(236, 114, 17, 0.08)",
              padding: "6px 12px",
              borderRadius: "4px",
              width: "fit-content",
              border: `1px solid rgba(236, 114, 17, 0.2)`
            }}>
              <Sparkles size={14} />
              <span>ResearchHub Cloud Partnership</span>
            </div>
            
            <h2 style={{ 
              fontSize: "2.8rem", 
              fontWeight: 800, 
              margin: 0, 
              color: colors.awsHeading, 
              lineHeight: 1.2,
              letterSpacing: "-0.02em"
            }}>
              Work with trusted Partners to find the right solutions
            </h2>
            
            <p style={{ 
              fontSize: "1.1rem", 
              color: colors.awsBodyText, 
              margin: 0, 
              lineHeight: 1.6 
            }}>
              Solve your space, healthcare, and academic research challenges with ResearchHub Cloud Partner solutions designed for speed, security, and global scale. This gateway provides evaluators with a real-world enterprise dashboard sandbox.
            </p>

            <div style={{ display: "flex", gap: "16px", marginTop: "10px" }}>
              <button 
                onClick={() => scrollToSection("sso-console-gateway")} 
                className="btn" 
                style={{ 
                  backgroundColor: "#111827", 
                  color: "#ffffff", 
                  padding: "12px 28px", 
                  fontSize: "0.95rem", 
                  borderRadius: "4px",
                  fontWeight: 700
                }}
              >
                Sign In to Console <LogIn size={16} />
              </button>
              <button 
                onClick={() => scrollToSection("industries")} 
                className="btn-secondary" 
                style={{ 
                  padding: "12px 28px", 
                  fontSize: "0.95rem", 
                  borderRadius: "4px", 
                  fontWeight: 600,
                  backgroundColor: "#ffffff",
                  border: `1px solid ${colors.awsBorder}`,
                  color: colors.awsHeading
                }}
              >
                Explore Capabilities
              </button>
            </div>
          </div>

          {/* Hero Right image (Digital Network Sphere) */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <img 
              src="/images/academic_lab_hero.png" 
              alt="ResearchHub Digital Cloud Network Mesh" 
              style={{
                maxWidth: "100%",
                height: "auto",
                borderRadius: "8px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                border: `1px solid ${colors.awsBorder}`
              }}
            />
          </div>
        </section>

        {/* 5. What's New Section */}
        <section id="what-is-new" style={{ padding: "60px 40px", backgroundColor: "#ffffff" }}>
          <div style={{ marginBottom: "36px" }}>
            <h3 style={{ fontSize: "1.75rem", fontWeight: 800, color: colors.awsHeading, margin: 0 }}>
              What is new?
            </h3>
            <p style={{ fontSize: "1rem", color: colors.awsBodyText, marginTop: "6px" }}>
              Discover the latest updates, launches, and partner integrations built on ResearchHub.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
            
            {/* Card 1 */}
            <div style={{ 
              borderRadius: "6px", 
              border: `1px solid ${colors.awsBorder}`, 
              overflow: "hidden", 
              boxShadow: "0 2px 4px rgba(0,0,0,0.03)",
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#ffffff"
            }}>
              <img src="/images/aws_cloud_builder.png" alt="Cloud Builder" style={{ width: "100%", height: "200px", objectFit: "cover" }} />
              <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: colors.awsOrangeHover, textTransform: "uppercase" }}>Announcement</span>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: colors.awsHeading, margin: 0 }}>Capture earth insights with satellite technology</h4>
                <p style={{ fontSize: "0.9rem", color: colors.awsBodyText, margin: 0, lineHeight: 1.5 }}>
                  Explore how academic researchers use ResearchHub Ground Station to ingest satellite images directly into S3 containers for climate modeling.
                </p>
                <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: "4px", color: colors.awsBlueLink, fontSize: "0.88rem", fontWeight: 600, cursor: "pointer" }}>
                  Learn more <ChevronRight size={16} />
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div style={{ 
              borderRadius: "6px", 
              border: `1px solid ${colors.awsBorder}`, 
              overflow: "hidden", 
              boxShadow: "0 2px 4px rgba(0,0,0,0.03)",
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#ffffff"
            }}>
              <img src="/images/clean_energy_climate.png" alt="Clean Energy" style={{ width: "100%", height: "200px", objectFit: "cover" }} />
              <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: colors.awsOrangeHover, textTransform: "uppercase" }}>Initiatives</span>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: colors.awsHeading, margin: 0 }}>ResearchHub Clean Energy Accelerator launches</h4>
                <p style={{ fontSize: "0.9rem", color: colors.awsBodyText, margin: 0, lineHeight: 1.5 }}>
                  Supporting university energy research hubs with scalable climate modeling, IoT sensor arrays, and infrastructure grants.
                </p>
                <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: "4px", color: colors.awsBlueLink, fontSize: "0.88rem", fontWeight: 600, cursor: "pointer" }}>
                  Learn more <ChevronRight size={16} />
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div style={{ 
              borderRadius: "6px", 
              border: `1px solid ${colors.awsBorder}`, 
              overflow: "hidden", 
              boxShadow: "0 2px 4px rgba(0,0,0,0.03)",
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#ffffff"
            }}>
              <img src="/images/aws_advertising_marketing.png" alt="Analytics" style={{ width: "100%", height: "200px", objectFit: "cover" }} />
              <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: colors.awsOrangeHover, textTransform: "uppercase" }}>Case Study</span>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: colors.awsHeading, margin: 0 }}>Accelerating data streams with cloud telemetry</h4>
                <p style={{ fontSize: "0.9rem", color: colors.awsBodyText, margin: 0, lineHeight: 1.5 }}>
                  Automating real-time telemetry processing across edge database instances to build next-generation logistics grids.
                </p>
                <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: "4px", color: colors.awsBlueLink, fontSize: "0.88rem", fontWeight: 600, cursor: "pointer" }}>
                  Learn more <ChevronRight size={16} />
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 6. Toyota spotlight banner */}
        <section id="spotlight" style={{ padding: "40px" }}>
          <div style={{
            position: "relative",
            borderRadius: "8px",
            overflow: "hidden",
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            backgroundColor: "#000000",
            color: "#ffffff",
            alignItems: "center",
            boxShadow: "0 10px 25px rgba(0,0,0,0.15)"
          }} className="welcome-view-grid">
            
            {/* Spotlight Text details */}
            <div style={{ padding: "50px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: colors.awsOrange, fontWeight: 700, fontSize: "0.85rem", textTransform: "uppercase" }}>
                <Sparkles size={14} />
                <span>Featured Partner Spotlight</span>
              </div>
              <h3 style={{ fontSize: "2rem", fontWeight: 800, lineHeight: 1.25, color: "#ffffff", margin: 0 }}>
                Toyota partners with ResearchHub to drive next-generation mobility platform
              </h3>
              <p style={{ fontSize: "1.05rem", color: "#d1d5db", lineHeight: 1.6, margin: 0 }}>
                Accelerating global scale connected vehicle data processing with ResearchHub cloud-native IoT and serverless streaming architecture.
              </p>
              <button 
                onClick={() => scrollToSection("sso-console-gateway")}
                className="btn" 
                style={{ 
                  backgroundColor: colors.awsOrange, 
                  color: "#111827", 
                  width: "fit-content", 
                  fontWeight: 700,
                  borderRadius: "4px",
                  padding: "10px 24px",
                  border: "none",
                  marginTop: "10px"
                }}
              >
                Read the story
              </button>
            </div>

            {/* Spotlight Image container */}
            <div style={{ height: "100%", minHeight: "300px", position: "relative" }}>
              <img 
                src="/images/aws_toyota_car_study.png" 
                alt="Toyota Electric SUV" 
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block"
                }}
              />
            </div>
          </div>
        </section>

        {/* 7. Industry Explorer Section */}
        <section id="industries" style={{ padding: "60px 40px", backgroundColor: "#f9fafb", borderTop: `1px solid ${colors.awsBorder}`, borderBottom: `1px solid ${colors.awsBorder}` }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h3 style={{ fontSize: "1.75rem", fontWeight: 800, color: colors.awsHeading, margin: 0 }}>
              Find what's next in every industry
            </h3>
            <p style={{ fontSize: "1rem", color: colors.awsBodyText, marginTop: "6px" }}>
              Select a sector to explore how ResearchHub Cloud provides specialized solutions for research and enterprise workloads.
            </p>
          </div>

          {/* Industry Explorer Tabs strip */}
          <div style={{ 
            display: "flex", 
            justifyContent: "center", 
            gap: "10px", 
            flexWrap: "wrap",
            marginBottom: "30px",
            borderBottom: `1px solid ${colors.awsBorder}`,
            paddingBottom: "15px"
          }}>
            {Object.keys(industries).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                style={{
                  padding: "10px 18px",
                  borderRadius: "4px",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  backgroundColor: activeTab === key ? "#111827" : "transparent",
                  color: activeTab === key ? "#ffffff" : colors.awsBodyText,
                  border: activeTab === key ? "none" : `1px solid ${colors.awsBorder}`,
                  transition: "all 0.15s ease",
                  cursor: "pointer"
                }}
              >
                {industries[key].title.split(" & ")[0]}
              </button>
            ))}
          </div>

          {/* Active Industry card display */}
          <div style={{
            backgroundColor: "#ffffff",
            borderRadius: "6px",
            border: `1px solid ${colors.awsBorder}`,
            padding: "40px",
            display: "grid",
            gridTemplateColumns: "1.2fr 0.8fr",
            gap: "40px",
            alignItems: "center",
            boxShadow: "0 4px 6px rgba(0,0,0,0.02)"
          }} className="welcome-view-grid">
            
            {/* Industry Left Description */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <span style={{ fontSize: "0.8rem", fontWeight: 700, color: colors.awsOrangeHover, textTransform: "uppercase" }}>
                ResearchHub Industry Architectures
              </span>
              <h4 style={{ fontSize: "1.5rem", fontWeight: 800, color: colors.awsHeading, margin: 0 }}>
                {industries[activeTab].title}
              </h4>
              <p style={{ fontSize: "0.95rem", fontWeight: 500, color: colors.awsOrangeHover, margin: 0 }}>
                {industries[activeTab].subtitle}
              </p>
              <p style={{ fontSize: "1rem", color: colors.awsBodyText, lineHeight: 1.6, margin: 0 }}>
                {industries[activeTab].description}
              </p>
              
              {/* Bullet points */}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "10px" }}>
                {industries[activeTab].bullets.map((bullet, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.9rem", color: colors.awsHeading }}>
                    <CheckCircle2 size={16} style={{ color: colors.awsSuccess, flexShrink: 0 }} />
                    <span style={{ fontWeight: 500 }}>{bullet}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => scrollToSection("sso-console-gateway")}
                className="btn" 
                style={{ 
                  backgroundColor: "#111827", 
                  color: "#ffffff", 
                  width: "fit-content", 
                  fontWeight: 600,
                  borderRadius: "4px",
                  padding: "10px 20px",
                  marginTop: "10px"
                }}
              >
                Learn more
              </button>
            </div>

            {/* Industry Right Image */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <img 
                src={industries[activeTab].image} 
                alt={industries[activeTab].title} 
                style={{
                  maxWidth: "100%",
                  maxHeight: "350px",
                  borderRadius: "6px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                  border: `1px solid ${colors.awsBorder}`,
                  objectFit: "cover"
                }}
              />
            </div>
          </div>
        </section>

        {/* 8. Global Infrastructure Regional map */}
        <section id="infrastructure-map" style={{ padding: "60px 40px", backgroundColor: "#ffffff" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "0.9fr 1.1fr",
            gap: "40px",
            alignItems: "center"
          }} className="welcome-view-grid">
            
            {/* Left side: regional uptime status list */}
            <div>
              <span style={{ fontSize: "0.8rem", fontWeight: 700, color: colors.awsOrangeHover, textTransform: "uppercase" }}>
                Global Multi-Region Failover Architecture
              </span>
              <h3 style={{ fontSize: "1.75rem", fontWeight: 800, color: colors.awsHeading, margin: "10px 0 20px 0" }}>
                ResearchHub Global Infrastructure Map
              </h3>
              <p style={{ fontSize: "1rem", color: colors.awsBodyText, lineHeight: 1.6, margin: 0 }}>
                Our research platform implements active-passive standby database replication. Latencies are tracked in real-time, allowing evaluators to simulate regional outages and witness instantaneous routing shifts.
              </p>
              
              {/* Standby replication list */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "30px" }}>
                {[
                  { region: "East US (N. Virginia)", ping: "14ms", status: "Operational (Primary)", color: colors.awsSuccess },
                  { region: "US West (Oregon)", ping: "42ms", status: "Operational (Backup)", color: colors.awsSuccess },
                  { region: "Europe (Ireland)", ping: "84ms", status: "Operational (Standby)", color: colors.awsSuccess },
                  { region: "Asia Pacific (Tokyo)", ping: "148ms", status: "Operational (Standby)", color: colors.awsSuccess },
                  { region: "Central India (Pune)", ping: "210ms", status: "Backup Archive Node", color: colors.awsOrangeHover }
                ].map((node, i) => (
                  <div key={i} style={{ 
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "center", 
                    fontSize: "0.9rem", 
                    borderBottom: i < 4 ? `1px solid ${colors.awsBorder}` : "none", 
                    paddingBottom: "12px" 
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <MapPin size={16} style={{ color: node.color }} />
                      <span style={{ fontWeight: 600, color: colors.awsHeading }}>{node.region}</span>
                    </div>
                    <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                      <span style={{ fontSize: "0.85rem", fontFamily: "var(--font-mono)", color: colors.awsBodyText }}>{node.ping}</span>
                      <span className="badge" style={{
                        backgroundColor: node.color + "1a",
                        color: node.color,
                        fontSize: "0.72rem",
                        fontWeight: 700
                      }}>
                        {node.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side: Globe image */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <img 
                src="/images/research_hero_globe.png" 
                alt="ResearchHub North America / Global Network Nodes" 
                style={{
                  maxWidth: "100%",
                  height: "auto",
                  borderRadius: "8px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
                }}
              />
            </div>
          </div>
        </section>

        {/* 9. Console SSO Access Gateway Panel (Login Card) */}
        <section id="sso-console-gateway" style={{
          padding: "60px 40px",
          backgroundColor: "#f9fafb",
          borderTop: `1px solid ${colors.awsBorder}`,
          display: "flex",
          justifyContent: "center"
        }}>
          <div style={{
            width: "100%",
            maxWidth: "500px",
            backgroundColor: "#ffffff",
            border: `1px solid ${colors.awsBorder}`,
            borderRadius: "8px",
            padding: "40px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
          }}>
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "12px" }}>
                <div style={{
                  backgroundColor: "rgba(236, 114, 17, 0.08)",
                  color: colors.awsOrangeHover,
                  padding: "10px",
                  borderRadius: "50%"
                }}>
                  <Shield size={24} />
                </div>
              </div>
              <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: colors.awsHeading, margin: 0 }}>
                ResearchHub SSO Console Gateway
              </h3>
              <p style={{ fontSize: "0.88rem", color: colors.awsBodyText, marginTop: "4px" }}>
                Enter credentials or select Quick Access to evaluate the dashboard sub-blades.
              </p>
            </div>

            {/* Form Mode Tabs (Sign In / Create Account) */}
            <div style={{
              display: "flex",
              borderBottom: `1px solid ${colors.awsBorder}`,
              marginBottom: "20px"
            }}>
              <button 
                onClick={() => { setMode("login"); setErrorMsg(""); }}
                style={{
                  flex: 1,
                  padding: "10px",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  color: mode === "login" ? colors.awsOrangeHover : colors.awsBodyText,
                  borderBottom: mode === "login" ? `2px solid ${colors.awsOrangeHover}` : "none",
                  cursor: "pointer",
                  backgroundColor: "transparent"
                }}
              >
                Sign In
              </button>
              <button 
                onClick={() => { setMode("signup"); setErrorMsg(""); }}
                style={{
                  flex: 1,
                  padding: "10px",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  color: mode === "signup" ? colors.awsOrangeHover : colors.awsBodyText,
                  borderBottom: mode === "signup" ? `2px solid ${colors.awsOrangeHover}` : "none",
                  cursor: "pointer",
                  backgroundColor: "transparent"
                }}
              >
                Create Account
              </button>
            </div>

            {errorMsg && (
              <div style={{
                backgroundColor: "rgba(239, 68, 68, 0.05)",
                color: "#ef4444",
                fontSize: "0.85rem",
                padding: "10px 14px",
                borderRadius: "4px",
                border: "1px solid #ef4444",
                fontWeight: 500,
                marginBottom: "16px"
              }}>
                {errorMsg}
              </div>
            )}

            {/* Form inputs */}
            <form onSubmit={handleFormSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {mode === "signup" && (
                <div>
                  <label style={{ fontSize: "0.82rem", fontWeight: 600, color: colors.awsHeading, display: "block", marginBottom: "4px" }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. Connor"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      border: `1px solid ${colors.awsBorder}`,
                      borderRadius: "4px",
                      fontSize: "0.9rem"
                    }}
                    required
                  />
                </div>
              )}

              <div>
                <label style={{ fontSize: "0.82rem", fontWeight: 600, color: colors.awsHeading, display: "block", marginBottom: "4px" }}>
                  Institutional Email
                </label>
                <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                  <Mail size={15} style={{ position: "absolute", left: "12px", color: colors.awsBodyText }} />
                  <input
                    type="email"
                    placeholder="you@university.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px 12px 10px 36px",
                      border: `1px solid ${colors.awsBorder}`,
                      borderRadius: "4px",
                      fontSize: "0.9rem"
                    }}
                    required
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: "0.82rem", fontWeight: 600, color: colors.awsHeading, display: "block", marginBottom: "4px" }}>
                  Password
                </label>
                <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                  <Lock size={15} style={{ position: "absolute", left: "12px", color: colors.awsBodyText }} />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px 12px 10px 36px",
                      border: `1px solid ${colors.awsBorder}`,
                      borderRadius: "4px",
                      fontSize: "0.9rem"
                    }}
                    required
                  />
                </div>
              </div>

              {mode === "signup" && (
                <div>
                  <label style={{ fontSize: "0.82rem", fontWeight: 600, color: colors.awsHeading, display: "block", marginBottom: "4px" }}>
                    Select Cloud Access Role
                  </label>
                  <select
                    value={academicRole}
                    onChange={(e) => setAcademicRole(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      border: `1px solid ${colors.awsBorder}`,
                      borderRadius: "4px",
                      fontSize: "0.9rem",
                      backgroundColor: "#ffffff"
                    }}
                  >
                    <option value="researcher">Research Fellow (Read Only Database)</option>
                    <option value="manager">Principal Investigator (Approvals & Budgets)</option>
                    <option value="admin">IT Administrator (Full Sizing & Network Control)</option>
                  </select>
                </div>
              )}

              <button 
                type="submit" 
                className="btn" 
                style={{ 
                  width: "100%", 
                  height: "44px", 
                  backgroundColor: colors.awsOrange, 
                  color: "#111827", 
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  borderRadius: "4px",
                  border: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  marginTop: "6px"
                }}
              >
                {mode === "login" ? (
                  <>
                    <LogIn size={16} /> Sign In to ResearchHub
                  </>
                ) : (
                  <>
                    <UserPlus size={16} /> Create ResearchHub Profile
                  </>
                )}
                <ArrowRight size={16} />
              </button>
            </form>

            {/* Separator */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", margin: "20px 0" }}>
              <div style={{ flex: 1, height: "1px", backgroundColor: colors.awsBorder }} />
              <span style={{ fontSize: "0.75rem", color: colors.awsBodyText, fontWeight: 700, textTransform: "uppercase" }}>
                Evaluation Quick Access
              </span>
              <div style={{ flex: 1, height: "1px", backgroundColor: colors.awsBorder }} />
            </div>

            {/* Quick login sandbox buttons */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                { id: "admin", label: "Access as IT Administrator", color: colors.awsOrangeHover, level: "Full Control" },
                { id: "manager", label: "Access as Principal Investigator", color: colors.awsBlueLink, level: "Approvals Manager" },
                { id: "researcher", label: "Access as Research Fellow", color: colors.awsSuccess, level: "Read Only Access" }
              ].map((btn) => (
                <button 
                  key={btn.id}
                  type="button" 
                  onClick={() => handleQuickLogin(btn.id)}
                  style={{
                    padding: "12px 14px",
                    borderRadius: "4px",
                    border: `1px solid ${colors.awsBorder}`,
                    backgroundColor: colors.awsLightBg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.15s ease"
                  }}
                  className="btn-quick-login"
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Shield size={14} style={{ color: btn.color }} />
                    <span style={{ color: colors.awsHeading }}>{btn.label}</span>
                  </div>
                  <span style={{ fontSize: "0.75rem", color: colors.awsBodyText, fontWeight: 500 }}>{btn.level}</span>
                </button>
              ))}
            </div>

            {/* Sandbox details */}
            <div style={{
              display: "flex",
              gap: "8px",
              backgroundColor: "rgba(0, 113, 197, 0.04)",
              padding: "12px 16px",
              borderRadius: "4px",
              border: `1px dashed ${colors.awsBlueLink}`,
              fontSize: "0.78rem",
              color: colors.awsBodyText,
              alignItems: "flex-start",
              lineHeight: "1.4",
              marginTop: "16px"
            }}>
              <Info size={14} style={{ color: colors.awsBlueLink, flexShrink: 0, marginTop: "2px" }} />
              <span>
                <strong>Academic SSO Simulation:</strong> Selecting Quick Access bypasses credential entry to load the ResearchHub administration dashboard and database grids.
              </span>
            </div>

          </div>
        </section>

        {/* 10. CTA Gradient Banner */}
        <section style={{
          background: "linear-gradient(135deg, #7c3aed 0%, #2563eb 50%, #06b6d4 100%)",
          padding: "60px 40px",
          textAlign: "center",
          color: "#ffffff"
        }}>
          <h3 style={{ fontSize: "2rem", fontWeight: 800, margin: 0, color: "#ffffff" }}>
            Ready to accelerate scientific discoveries?
          </h3>
          <p style={{ fontSize: "1.1rem", opacity: 0.9, marginTop: "8px", maxWidth: "600px", marginInline: "auto" }}>
            Build, model, and scale research pipelines on ResearchHub today with a free cloud simulation sandbox.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "24px" }}>
            <button 
              onClick={() => scrollToSection("sso-console-gateway")}
              className="btn" 
              style={{ 
                backgroundColor: colors.awsOrange, 
                color: "#111827", 
                fontWeight: 700, 
                padding: "12px 28px", 
                borderRadius: "4px",
                border: "none"
              }}
            >
              Get Started for Free
            </button>
            <button 
              onClick={() => scrollToSection("sso-console-gateway")}
              className="btn-secondary" 
              style={{ 
                backgroundColor: "transparent", 
                color: "#ffffff", 
                fontWeight: 600, 
                padding: "12px 28px", 
                borderRadius: "4px",
                border: "1.5px solid #ffffff"
              }}
            >
              Sign In to Console
            </button>
          </div>
        </section>

        {/* 11. Corporate Sitemap Footer */}
        <footer style={{
          backgroundColor: colors.awsDarkBg,
          color: "#9ca3af",
          padding: "60px 40px 40px 40px",
          borderTop: `1px solid ${colors.awsBorder}`
        }}>
          {/* Sitemap columns */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "40px",
            marginBottom: "50px"
          }} className="welcome-view-grid">
            
            {/* Column 1 */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <h4 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#ffffff", textTransform: "uppercase", letterSpacing: "0.05em", margin: 0 }}>
                About ResearchHub
              </h4>
              {["ResearchHub Careers", "Contact Partner", "Press Releases", "ResearchHub Blog", "Academic Research Initiatives"].map((link, i) => (
                <span key={i} style={{ cursor: "pointer", fontSize: "0.85rem", hover: { color: "#ffffff" } }}>{link}</span>
              ))}
            </div>

            {/* Column 2 */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <h4 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#ffffff", textTransform: "uppercase", letterSpacing: "0.05em", margin: 0 }}>
                Resources on ResearchHub
              </h4>
              {["Whitepapers", "Documentation", "Quick Start Blueprints", "ResearchHub Training & Certification", "ResearchHub re:Post Forum"].map((link, i) => (
                <span key={i} style={{ cursor: "pointer", fontSize: "0.85rem" }}>{link}</span>
              ))}
            </div>

            {/* Column 3 */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <h4 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#ffffff", textTransform: "uppercase", letterSpacing: "0.05em", margin: 0 }}>
                Integrate with ResearchHub
              </h4>
              {["ResearchHub Marketplace", "Partner Solutions Finder", "ResearchHub Command Line Interface", "Software Development Kits", "ResearchHub CloudFormation Templates"].map((link, i) => (
                <span key={i} style={{ cursor: "pointer", fontSize: "0.85rem" }}>{link}</span>
              ))}
            </div>

            {/* Column 4 */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <h4 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#ffffff", textTransform: "uppercase", letterSpacing: "0.05em", margin: 0 }}>
                Help
              </h4>
              {["Cloud Console Help", "Submit Feedback", "Supported Regions Status", "Security Hub Advisories", "Support Ticket Desk"].map((link, i) => (
                <span key={i} style={{ cursor: "pointer", fontSize: "0.85rem" }}>{link}</span>
              ))}
            </div>

          </div>

          {/* Divider */}
          <div style={{ height: "1px", backgroundColor: "#374151", marginBottom: "30px" }} />

          {/* Bottom Row */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
            fontSize: "0.8rem"
          }} className="welcome-view-grid">
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              {/* Logo */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: 1 }}>
                <span style={{ fontSize: "1.5rem", fontWeight: 900, color: "#ffffff", letterSpacing: "-0.03em" }}>
                  Research<span style={{ color: colors.awsOrange }}>Hub</span>
                </span>
                <div style={{
                  width: "110px",
                  height: "5px",
                  borderBottom: `2.5px solid ${colors.awsOrange}`,
                  borderRadius: "50%",
                  marginTop: "-2px",
                  marginLeft: "1px"
                }} />
              </div>
              <span>© 2026, ResearchHub, Inc. or its affiliates. All rights reserved.</span>
            </div>
            
            <div style={{ display: "flex", gap: "20px" }}>
              <span>Privacy Policy</span>
              <span>Terms of Use</span>
              <span>Cookie Preferences</span>
              <span style={{ fontWeight: 700, color: "#ffffff" }}>ITM Skills University • B.Tech CSE Final Exam Assignment</span>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
