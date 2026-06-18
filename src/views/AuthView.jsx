import { useState } from "react";
import { 
  LogIn, 
  UserPlus, 
  Shield, 
  Lock, 
  Mail, 
  ArrowRight, 
  Sparkles,
  Info 
} from "lucide-react";

export default function AuthView({ onLogin, theme }) {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [academicRole, setAcademicRole] = useState("researcher"); // for signup
  const [errorMsg, setErrorMsg] = useState("");

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || (mode === "signup" && !fullName)) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }
    
    // Simulate authentication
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

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "var(--bg-app)",
      background: theme === "dark" 
        ? "radial-gradient(circle at 10% 20%, rgba(99, 102, 241, 0.15) 0%, rgba(6, 8, 20, 1) 90.2%)"
        : "radial-gradient(circle at 10% 20%, rgba(219, 234, 254, 0.6) 0%, rgba(248, 250, 252, 1) 90%)",
      padding: "20px",
      fontFamily: "var(--font-sans)"
    }}>
      <div className="glass-panel animate-fade-in" style={{
        width: "480px",
        padding: "36px",
        borderRadius: "var(--radius-md)",
        border: "1px solid var(--border-color)",
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        backgroundColor: "var(--bg-surface)",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Glow accent */}
        <div style={{
          position: "absolute",
          top: "-50px",
          right: "-50px",
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          background: "var(--color-primary)",
          filter: "blur(60px)",
          opacity: 0.15,
          pointerEvents: "none"
        }} />

        {/* Branding Title */}
        <div style={{ textAlign: "center" }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "8px 12px",
            borderRadius: "6px",
            backgroundColor: "var(--color-primary-glow)",
            color: "var(--color-primary)",
            fontWeight: 700,
            fontSize: "0.85rem",
            marginBottom: "12px",
            gap: "6px"
          }}>
            <Sparkles size={14} />
            <span>ResearchHub for AWS</span>
          </div>
          <h1 style={{ fontSize: "1.6rem", fontWeight: 700, margin: 0, color: "var(--text-primary)" }}>
            Academic Research Hub
          </h1>
          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "6px" }}>
            Single Sign-On Secure Gatekeeper
          </p>
        </div>

        {/* Mode Toggles */}
        <div style={{
          display: "flex",
          borderBottom: "1px solid var(--border-color)",
          paddingBottom: "1px"
        }}>
          <button 
            onClick={() => { setMode("login"); setErrorMsg(""); }}
            style={{
              flex: 1,
              padding: "10px",
              fontSize: "0.9rem",
              fontWeight: 600,
              color: mode === "login" ? "var(--color-primary)" : "var(--text-secondary)",
              borderBottom: mode === "login" ? "2px solid var(--color-primary)" : "none",
              backgroundColor: "transparent",
              transition: "all 0.15s ease"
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
              color: mode === "signup" ? "var(--color-primary)" : "var(--text-secondary)",
              borderBottom: mode === "signup" ? "2px solid var(--color-primary)" : "none",
              backgroundColor: "transparent",
              transition: "all 0.15s ease"
            }}
          >
            Create Account
          </button>
        </div>

        {errorMsg && (
          <div style={{
            backgroundColor: "var(--color-error-glow)",
            color: "var(--color-error)",
            fontSize: "0.8rem",
            padding: "10px 14px",
            borderRadius: "var(--radius-sm)",
            border: "1px solid var(--color-error)",
            fontWeight: 500
          }}>
            {errorMsg}
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleFormSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {mode === "signup" && (
            <div>
              <label style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "6px" }}>
                Full Name
              </label>
              <input
                type="text"
                placeholder="e.g. Dr. Connor"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="form-input"
                required
              />
            </div>
          )}

          <div>
            <label style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "6px" }}>
              University / Institution Email
            </label>
            <div style={{ position: "relative" }}>
              <Mail size={14} style={{ position: "absolute", left: "14px", top: "14px", color: "var(--text-tertiary)" }} />
              <input
                type="email"
                placeholder="you@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                style={{ paddingLeft: "38px" }}
                required
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "6px" }}>
              Access Password
            </label>
            <div style={{ position: "relative" }}>
              <Lock size={14} style={{ position: "absolute", left: "14px", top: "14px", color: "var(--text-tertiary)" }} />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                style={{ paddingLeft: "38px" }}
                required
              />
            </div>
          </div>

          {mode === "signup" && (
            <div>
              <label style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "6px" }}>
                Default Research Role
              </label>
              <select
                value={academicRole}
                onChange={(e) => setAcademicRole(e.target.value)}
                className="form-select"
              >
                <option value="researcher">Research Fellow (Read Only Databases)</option>
                <option value="manager">Principal Investigator (Manage Approvals & Scaling)</option>
                <option value="admin">IT Administrator (Full Control over Compute/Net)</option>
              </select>
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: "100%", height: "42px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginTop: "4px" }}>
            {mode === "login" ? (
              <>
                <LogIn size={16} /> Sign In to ResearchHub Console
              </>
            ) : (
              <>
                <UserPlus size={16} /> Register Security Profile
              </>
            )}
            <ArrowRight size={16} />
          </button>
        </form>

        {/* Separator */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", margin: "8px 0" }}>
          <div style={{ flex: 1, height: "1px", backgroundColor: "var(--border-color)" }} />
          <span style={{ fontSize: "0.7rem", color: "var(--text-tertiary)", fontWeight: 600, textTransform: "uppercase" }}>Evaluator Quick Access</span>
          <div style={{ flex: 1, height: "1px", backgroundColor: "var(--border-color)" }} />
        </div>

        {/* Demo Fast Access Buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <button 
            type="button" 
            onClick={() => handleQuickLogin("admin")}
            style={{
              padding: "10px 14px",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--border-color)",
              backgroundColor: "rgba(0,0,0,0.02)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: "0.82rem",
              fontWeight: 600,
              cursor: "pointer"
            }}
            className="btn-quick-login"
            onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--color-primary)"}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border-color)"}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Shield size={14} style={{ color: "var(--color-primary)" }} />
              <span>Login as IT Administrator</span>
            </div>
            <span style={{ fontSize: "0.7rem", color: "var(--text-tertiary)", fontWeight: 500 }}>Full Access</span>
          </button>

          <button 
            type="button" 
            onClick={() => handleQuickLogin("manager")}
            style={{
              padding: "10px 14px",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--border-color)",
              backgroundColor: "rgba(0,0,0,0.02)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: "0.82rem",
              fontWeight: 600,
              cursor: "pointer"
            }}
            className="btn-quick-login"
            onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--color-info)"}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border-color)"}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Shield size={14} style={{ color: "var(--color-info)" }} />
              <span>Login as Principal Investigator</span>
            </div>
            <span style={{ fontSize: "0.7rem", color: "var(--text-tertiary)", fontWeight: 500 }}>PI Role</span>
          </button>

          <button 
            type="button" 
            onClick={() => handleQuickLogin("researcher")}
            style={{
              padding: "10px 14px",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--border-color)",
              backgroundColor: "rgba(0,0,0,0.02)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: "0.82rem",
              fontWeight: 600,
              cursor: "pointer"
            }}
            className="btn-quick-login"
            onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--color-success)"}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border-color)"}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Shield size={14} style={{ color: "var(--color-success)" }} />
              <span>Login as Research Fellow</span>
            </div>
            <span style={{ fontSize: "0.7rem", color: "var(--text-tertiary)", fontWeight: 500 }}>Limited Access</span>
          </button>
        </div>

        {/* Information Notice */}
        <div style={{
          display: "flex",
          gap: "8px",
          backgroundColor: "rgba(0,0,0,0.01)",
          padding: "12px",
          borderRadius: "6px",
          border: "1px dashed var(--border-color)",
          fontSize: "0.75rem",
          color: "var(--text-secondary)",
          alignItems: "flex-start",
          lineHeight: "1.4"
        }}>
          <Info size={14} style={{ color: "var(--color-primary)", flexShrink: 0, marginTop: "1px" }} />
          <span>
            This is a mock authentication interface for evaluation. Roles dictate feature locks (e.g. Researchers cannot stop VMs, PIs can approve workflows, Admins have full configuration control).
          </span>
        </div>
      </div>
    </div>
  );
}
