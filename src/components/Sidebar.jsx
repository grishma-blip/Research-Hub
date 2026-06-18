import { 
  LayoutDashboard, 
  Server, 
  Network, 
  Database, 
  GitBranch, 
  Activity, 
  Globe, 
  DollarSign, 
  Cloud,
  Lock 
} from "lucide-react";

export default function Sidebar({ activeTab, setActiveTab, activeRole, systemStatus, isLoggedIn }) {
  const menuItems = isLoggedIn ? [
    { id: "dashboard", label: "Command Center", icon: LayoutDashboard, badge: null },
    { id: "compute", label: "EC2 Compute Nodes", icon: Server, badge: "4 VMs" },
    { id: "networking", label: "VPC Networking", icon: Network, badge: null },
    { id: "databases", label: "Databases & S3", icon: Database, badge: null },
    { id: "workflows", label: "Research Workflows", icon: GitBranch, badge: "2 Pending" },
    { id: "monitoring", label: "Monitoring & Alerting", icon: Activity, badge: systemStatus.activeAlerts > 0 ? `${systemStatus.activeAlerts} Alert` : null, alert: systemStatus.activeAlerts > 0 },
    { id: "executive", label: "Executive & Scaling", icon: Globe, badge: null },
    { id: "pricing", label: "AWS Cost & TCO", icon: DollarSign, badge: "Optimized" }
  ] : [
    { id: "welcome", label: "Welcome Portal", icon: Cloud, badge: "Public" },
    { id: "dashboard", label: "Command Center", icon: LayoutDashboard, locked: true },
    { id: "compute", label: "EC2 Compute Nodes", icon: Server, locked: true },
    { id: "networking", label: "VPC Networking", icon: Network, locked: true },
    { id: "databases", label: "Databases & S3", icon: Database, locked: true },
    { id: "workflows", label: "Research Workflows", icon: GitBranch, locked: true },
    { id: "monitoring", label: "Monitoring & Alerting", icon: Activity, locked: true },
    { id: "executive", label: "Executive & Scaling", icon: Globe, locked: true },
    { id: "pricing", label: "AWS Cost & TCO", icon: DollarSign, locked: true }
  ];

  const getRoleLabel = (role) => {
    if (!isLoggedIn) return "Guest (Not Signed In)";
    switch (role) {
      case "admin": return "Administrator";
      case "manager": return "Principal Investigator";
      case "researcher": return "Research Fellow";
      default: return "User";
    }
  };

  return (
    <aside className="glass-panel" style={{
      width: "var(--sidebar-width)",
      height: "100vh",
      position: "fixed",
      left: 0,
      top: 0,
      zIndex: 50,
      display: "flex",
      flexDirection: "column",
      borderRight: "1px solid var(--border-color)",
      borderTop: "none",
      borderBottom: "none",
      borderLeft: "none"
    }}>
      {/* Brand Header */}
      <div style={{
        padding: "24px",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        borderBottom: "1px solid var(--border-color)"
      }}>
        <div style={{
          backgroundColor: "var(--color-primary-glow)",
          color: "var(--color-primary)",
          padding: "8px",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid rgba(59, 130, 246, 0.15)"
        }}>
          <Cloud size={24} style={{ filter: "drop-shadow(0 0 6px var(--color-primary))" }} />
        </div>
        <div>
          <h1 style={{
            fontSize: "1.15rem",
            fontWeight: 800,
            margin: 0,
            letterSpacing: "-0.02em",
            background: "linear-gradient(135deg, var(--text-primary) 30%, var(--color-primary) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>ResearchHub</h1>
          <span style={{ fontSize: "0.68rem", color: "var(--text-tertiary)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            AWS Collaboration
          </span>
        </div>
      </div>

      {/* Role Badge Widget */}
      <div style={{
        padding: "16px 20px",
        borderBottom: "1px solid var(--border-color)",
        backgroundColor: "rgba(37, 99, 235, 0.02)"
      }}>
        <span style={{ fontSize: "0.68rem", color: "var(--text-secondary)", display: "block", marginBottom: "4px", fontWeight: 500, letterSpacing: "0.02em" }}>
          Current Access Level
        </span>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }}>
          <div style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: !isLoggedIn 
              ? "var(--text-tertiary)" 
              : activeRole === "admin" 
                ? "var(--color-error)" 
                : activeRole === "manager" 
                  ? "var(--color-warning)" 
                  : "var(--color-success)"
          }}></div>
          <span style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--text-primary)" }}>
            {getRoleLabel(activeRole)}
          </span>
        </div>
      </div>

      <nav style={{
        flex: 1,
        padding: "24px 12px",
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        overflowY: "auto"
      }}>
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                borderRadius: "var(--radius-sm)",
                color: isActive 
                  ? "var(--color-primary)" 
                  : item.locked 
                    ? "var(--text-tertiary)" 
                    : "var(--text-secondary)",
                backgroundColor: isActive ? "var(--color-primary-glow)" : "transparent",
                border: "none",
                fontWeight: isActive ? 700 : 500,
                fontSize: "0.9rem",
                textAlign: "left",
                transition: "all var(--transition-speed) cubic-bezier(0.16, 1, 0.3, 1)",
                position: "relative",
                cursor: item.locked ? "not-allowed" : "pointer"
              }}
              className="sidebar-item"
            >
              {isActive && (
                <div style={{
                  position: "absolute",
                  left: 0,
                  top: "20%",
                  bottom: "20%",
                  width: "3px",
                  borderRadius: "9999px",
                  backgroundColor: "var(--color-primary)"
                }} />
              )}
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <IconComponent size={18} style={{ color: isActive ? "var(--color-primary)" : "var(--text-tertiary)" }} />
                <span>{item.label}</span>
              </div>
              {item.locked ? (
                <Lock size={12} style={{ color: "var(--text-tertiary)" }} />
              ) : item.badge && (
                <span style={{
                  fontSize: "0.65rem",
                  padding: "3px 8px",
                  borderRadius: "6px",
                  backgroundColor: item.alert 
                    ? "var(--color-error-glow)" 
                    : isActive 
                      ? "var(--color-primary-glow)" 
                      : "rgba(0, 0, 0, 0.04)",
                  color: item.alert 
                    ? "var(--color-error)" 
                    : isActive 
                      ? "var(--color-primary)" 
                      : "var(--text-secondary)",
                  fontWeight: 700,
                  border: item.alert 
                    ? "1px solid rgba(239, 68, 68, 0.15)" 
                    : isActive 
                      ? "1px solid var(--border-color-glow)" 
                      : "1px solid transparent"
                }}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* System Status Footer */}
      <div style={{
        padding: "20px",
        borderTop: "1px solid var(--border-color)",
        fontSize: "0.8rem",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        backgroundColor: "rgba(0, 0, 0, 0.02)"
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ color: "var(--text-secondary)" }}>Cloud Health</span>
          <span style={{ 
            color: !isLoggedIn ? "var(--text-tertiary)" : systemStatus.health === "healthy" ? "var(--color-success)" : "var(--color-warning)",
            fontWeight: 600,
            display: "inline-flex",
            alignItems: "center",
            gap: "4px"
          }}>
            {isLoggedIn && (
              <span className="live-health-pulse" style={{
                backgroundColor: "currentColor"
              }}></span>
            )}
            {!isLoggedIn ? "UNKNOWN" : systemStatus.health === "healthy" ? "NORMAL" : "DEGRADED"}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ color: "var(--text-secondary)" }}>Active Region</span>
          <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>{isLoggedIn ? "US East (N. Virginia)" : "Not Linked"}</span>
        </div>
        <div style={{ fontSize: "0.65rem", color: "var(--text-tertiary)", textAlign: "center", marginTop: "4px" }}>
          ITM Skills University • B.Tech CSE
        </div>
      </div>
    </aside>
  );
}
