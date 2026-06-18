import { useState } from "react";
import { 
  Sun, 
  Moon, 
  Bell, 
  Search, 
  User, 
  Shield, 
  Command, 
  Check, 
  AlertTriangle,
  LogOut
} from "lucide-react";

export default function TopBar({ 
  activeTab, 
  activeRole, 
  setActiveRole, 
  theme, 
  setTheme, 
  notifications,
  markAllNotificationsRead,
  toggleCommandPalette,
  currentUser,
  isLoggedIn,
  onLogout
}) {
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  const getPageTitle = (tab) => {
    switch (tab) {
      case "dashboard": return "SaaS Command Center";
      case "compute": return "EC2 VM & Container Orchestrator";
      case "networking": return "VPC Networking & Security Group Rules";
      case "databases": return "Databases & S3 Storage";
      case "workflows": return "Academic Workflows & Approvals";
      case "monitoring": return "Proactive Monitoring & syslog Stream";
      case "executive": return "Executive Reporting & Scaling";
      case "pricing": return "AWS Infrastructure Cost & TCO Billing";
      default: return "ResearchHub Management Console";
    }
  };

  const getRoleLabel = (role) => {
    switch (role) {
      case "admin": return "Administrator";
      case "manager": return "Principal Investigator";
      case "researcher": return "Research Fellow";
      default: return "User";
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="glass-panel" style={{
      height: "var(--header-height)",
      position: "fixed",
      top: 0,
      right: 0,
      left: "var(--sidebar-width)",
      zIndex: 40,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 30px",
      borderBottom: "1px solid var(--border-color)",
      borderTop: "none",
      borderLeft: "none",
      borderRight: "none"
    }}>
      {/* Title / Breadcrumbs */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.8rem", color: "var(--text-tertiary)", fontWeight: 500 }}>
          <span>Console</span>
          <span>/</span>
          <span style={{ textTransform: "capitalize" }}>{activeTab}</span>
        </div>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 600, margin: "2px 0 0 0", color: "var(--text-primary)" }}>
          {getPageTitle(activeTab)}
        </h2>
      </div>

      {/* Center Search Trigger */}
      <div 
        onClick={toggleCommandPalette}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          backgroundColor: "var(--bg-app)",
          border: "1px solid var(--border-color)",
          borderRadius: "var(--radius-sm)",
          padding: "6px 12px",
          width: "280px",
          cursor: "pointer",
          transition: "border-color 0.15s ease"
        }}
        className="search-trigger"
      >
        <Search size={16} style={{ color: "var(--text-tertiary)" }} />
        <span style={{ color: "var(--text-tertiary)", fontSize: "0.8rem", flex: 1, textAlign: "left" }}>
          Search console...
        </span>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "2px",
          backgroundColor: "var(--border-color)",
          color: "var(--text-secondary)",
          padding: "2px 6px",
          borderRadius: "4px",
          fontSize: "0.65rem",
          fontWeight: 600
        }}>
          <Command size={10} />
          <span>K</span>
        </div>
      </div>

      {/* Right Hand Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        
        {/* Role Switcher */}
        {isLoggedIn && (
          <div style={{ position: "relative" }}>
            <button 
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 12px",
                borderRadius: "var(--radius-sm)",
                backgroundColor: "var(--bg-app)",
                border: "1px solid var(--border-color)",
                fontSize: "0.85rem",
                fontWeight: 500
              }}
            >
              <Shield size={14} style={{ color: "var(--color-primary)" }} />
              <span>Role: {getRoleLabel(activeRole)}</span>
            </button>
            
            {showRoleDropdown && (
              <>
                <div 
                  onClick={() => setShowRoleDropdown(false)}
                  style={{ position: "fixed", inset: 0, zIndex: 45 }}
                />
                <div className="glass-panel" style={{
                  position: "absolute",
                  top: "105%",
                  right: 0,
                  width: "220px",
                  borderRadius: "var(--radius-sm)",
                  boxShadow: "var(--shadow-lg)",
                  padding: "6px",
                  zIndex: 50,
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px"
                }}>
                  <div style={{ padding: "6px 10px", fontSize: "0.7rem", color: "var(--text-tertiary)", fontWeight: 600, textTransform: "uppercase" }}>
                    Select Access Privilege
                  </div>
                  {[
                    { id: "admin", label: "Administrator" },
                    { id: "manager", label: "Principal Investigator" },
                    { id: "researcher", label: "Research Fellow" }
                  ].map((roleOption) => (
                    <button
                      key={roleOption.id}
                      onClick={() => {
                        setActiveRole(roleOption.id);
                        setShowRoleDropdown(false);
                      }}
                      style={{
                        width: "100%",
                        padding: "8px 10px",
                        borderRadius: "4px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontSize: "0.85rem",
                        textAlign: "left",
                        backgroundColor: activeRole === roleOption.id ? "var(--color-primary-glow)" : "transparent",
                        color: activeRole === roleOption.id ? "var(--color-primary)" : "var(--text-secondary)",
                        fontWeight: activeRole === roleOption.id ? 600 : 500
                      }}
                    >
                      <span>{roleOption.label}</span>
                      {activeRole === roleOption.id && <Check size={14} />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          style={{
            padding: "8px",
            borderRadius: "50%",
            color: "var(--text-secondary)",
            cursor: "pointer",
            transition: "background-color 0.15s"
          }}
          className="btn-ghost"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications Dropdown */}
        <div style={{ position: "relative" }}>
          <button
            onClick={() => setShowNotifDropdown(!showNotifDropdown)}
            style={{
              padding: "8px",
              borderRadius: "50%",
              color: "var(--text-secondary)",
              position: "relative",
              cursor: "pointer"
            }}
            className="btn-ghost"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span style={{
                position: "absolute",
                top: "6px",
                right: "6px",
                width: "8px",
                height: "8px",
                backgroundColor: "var(--color-error)",
                borderRadius: "50%"
              }} />
            )}
          </button>

          {showNotifDropdown && (
            <>
              <div 
                onClick={() => setShowNotifDropdown(false)}
                style={{ position: "fixed", inset: 0, zIndex: 45 }}
              />
              <div className="glass-panel" style={{
                position: "absolute",
                top: "105%",
                right: 0,
                width: "320px",
                maxHeight: "400px",
                borderRadius: "var(--radius-md)",
                boxShadow: "var(--shadow-lg)",
                zIndex: 50,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden"
              }}>
                <div style={{
                  padding: "14px 16px",
                  borderBottom: "1px solid var(--border-color)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between"
                }}>
                  <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>Notifications</span>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markAllNotificationsRead}
                      style={{ fontSize: "0.75rem", color: "var(--color-primary)", fontWeight: 500 }}
                    >
                      Clear all
                    </button>
                  )}
                </div>
                
                <div style={{ overflowY: "auto", flex: 1 }}>
                  {notifications.length === 0 ? (
                    <div style={{ padding: "30px", textAlign: "center", color: "var(--text-tertiary)", fontSize: "0.85rem" }}>
                      No new notifications
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div 
                        key={notif.id}
                        style={{
                          padding: "12px 16px",
                          borderBottom: "1px solid var(--border-color)",
                          backgroundColor: notif.read ? "transparent" : "var(--color-primary-glow)",
                          display: "flex",
                          gap: "10px",
                          alignItems: "flex-start",
                          transition: "background-color 0.15s ease"
                        }}
                      >
                        <div style={{
                          color: notif.level === "error" || notif.level === "critical" ? "var(--color-error)" : "var(--color-info)",
                          marginTop: "2px"
                        }}>
                          <AlertTriangle size={16} />
                        </div>
                        <div>
                          <p style={{ fontSize: "0.8rem", fontWeight: notif.read ? 400 : 500, margin: 0, color: "var(--text-primary)" }}>
                            {notif.text}
                          </p>
                          <span style={{ fontSize: "0.68rem", color: "var(--text-tertiary)" }}>{notif.time}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Divider */}
        <div style={{ width: "1px", height: "24px", backgroundColor: "var(--border-color)" }}></div>

        {/* User Profile Widget */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              backgroundColor: "var(--color-primary-glow)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid var(--border-color-glow)"
            }}>
              <User size={16} style={{ color: "var(--color-primary)" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }} className="hide-mobile">
              <span style={{ fontSize: "0.85rem", fontWeight: 600, lineHeight: 1 }}>
                {isLoggedIn ? (currentUser || "Dr. S. Connor") : "Guest User"}
              </span>
              <span style={{ fontSize: "0.68rem", color: "var(--text-tertiary)" }}>
                {isLoggedIn ? getRoleLabel(activeRole) : "Not Signed In"}
              </span>
            </div>
          </div>
          {isLoggedIn && onLogout && (
            <button
              onClick={onLogout}
              title="Sign Out"
              style={{
                padding: "6px",
                borderRadius: "50%",
                color: "var(--color-error)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background-color 0.15s"
              }}
              className="btn-ghost"
            >
              <LogOut size={16} />
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
