import { useState, useEffect } from "react";
import { Search, X, CornerDownLeft } from "lucide-react";
import "./App.css";

// Components
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";

// Views
import DashboardView from "./views/DashboardView";
import ComputeView from "./views/ComputeView";
import NetworkingView from "./views/NetworkingView";
import DatabasesView from "./views/DatabasesView";
import WorkflowsView from "./views/WorkflowsView";
import MonitoringView from "./views/MonitoringView";
import ExecutiveView from "./views/ExecutiveView";
import PricingView from "./views/PricingView";
import WelcomeView from "./views/WelcomeView";

// Mock Data
import {
  initialVirtualMachines,
  initialDockerContainers,
  initialSecurityRules,
  initialDatabaseTelemetry,
  initialOperationalRecords,
  initialWorkflowTasks,
  initialSystemLogs
} from "./data/mockData";

let toastIdCounter = 0;

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState("welcome");
  const [activeRole, setActiveRole] = useState("researcher"); // Default role when guest
  const [theme, setTheme] = useState("light"); // Default to clean light mode
  const [currentUser, setCurrentUser] = useState("");

  // Sync theme to root HTML element for consistent background styling
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleTabChange = (tabId) => {
    if (!isLoggedIn && tabId !== "welcome") {
      addToast("Access Denied: Please sign in or use Evaluator Quick Access to view this administrative blade.", "error");
      return;
    }
    setActiveTab(tabId);
  };
  
  // Simulated Central Database Stores
  const [virtualMachines, setVirtualMachines] = useState(initialVirtualMachines);
  const [dockerContainers, setDockerContainers] = useState(initialDockerContainers);
  const [securityRules, setSecurityRules] = useState(initialSecurityRules);
  const [databaseTelemetry, setDatabaseTelemetry] = useState(initialDatabaseTelemetry);
  const [operationalRecords, setOperationalRecords] = useState(initialOperationalRecords);
  const [workflowTasks, setWorkflowTasks] = useState(initialWorkflowTasks);
  const [systemLogs, setSystemLogs] = useState(initialSystemLogs);

  const [notifications, setNotifications] = useState([
    { id: 1, text: "Key Vault encryption keys verified. System secure.", time: "00:10", level: "info", read: false },
    { id: 2, text: "SSH brute force attempts detected from IP 198.51.100.42. Blocked.", time: "00:13", level: "critical", read: false },
    { id: 3, text: "Incremental database backup successful.", time: "00:14", level: "info", read: false }
  ]);

  const [toasts, setToasts] = useState([]);
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");

  // System Stats derived for Sidebar
  const systemStatus = {
    health: systemLogs.some(log => log.level === "critical") ? "degraded" : "healthy",
    activeAlerts: notifications.filter(n => !n.read).length
  };

  // Keyboard shortcut listener for Cmd+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setShowCommandPalette(prev => !prev);
      }
      if (e.key === "Escape") {
        setShowCommandPalette(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const addToast = (message, type = "success") => {
    const id = `toast-${toastIdCounter++}`;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Trigger automated DB backup simulation
  const triggerBackup = () => {
    if (activeRole === "researcher") {
      addToast("Unauthorized: Research Fellows cannot write backup archives.", "error");
      return;
    }

    addToast("Triggering MariaDB Backup...", "info");
    
    // Simulate latency
    setTimeout(() => {
      const backupId = `bak-2026-06-15-${Math.floor(Math.random()*90)+10}`;
      const timestamp = new Date().toISOString().replace('T', ' ').split('.')[0];
      
      const newBackup = {
        id: backupId,
        timestamp,
        type: "Incremental Backup",
        size: `${(Math.random() * 2 + 3).toFixed(1)} GB`,
        status: "Successful",
        rpoCompliance: "Under 12h Target (0m age)"
      };

      setDatabaseTelemetry(prev => ({
        ...prev,
        status: "healthy",
        recentBackups: [newBackup, ...prev.recentBackups]
      }));

      // Add log
      const backupLog = {
        time: new Date().toTimeString().split(' ')[0],
        level: "info",
        source: "cron",
        text: `Incremental backup archive ${backupId} written to Amazon S3 Storage successfully.`
      };
      setSystemLogs(prev => [backupLog, ...prev]);

      // Add notification
      const newNotif = {
        id: Date.now(),
        text: `Automated backup archive ${backupId} compiled and synced to Amazon S3 Storage.`,
        time: new Date().toTimeString().split(' ')[0].substring(0, 5),
        level: "info",
        read: false
      };
      setNotifications(prev => [newNotif, ...prev]);

      addToast("Incremental Backup written to Amazon S3 Bucket successfully!", "success");
    }, 1500);
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    addToast("All notifications dismissed", "info");
  };

  const handleCommandAction = (actionFn, requiresAuth = true) => {
    if (requiresAuth && !isLoggedIn) {
      addToast("Authentication Required: Please sign in first.", "error");
      return;
    }
    actionFn();
  };

  // Command palette options
  const commandOptions = [
    { label: "Go to SaaS Command Center", category: "Navigation", action: () => handleCommandAction(() => { setActiveTab("dashboard"); setShowCommandPalette(false); }) },
    { label: "Go to Compute & VM Control", category: "Navigation", action: () => handleCommandAction(() => { setActiveTab("compute"); setShowCommandPalette(false); }) },
    { label: "Go to VNet Networking & Security", category: "Navigation", action: () => handleCommandAction(() => { setActiveTab("networking"); setShowCommandPalette(false); }) },
    { label: "Go to Databases & Storage", category: "Navigation", action: () => handleCommandAction(() => { setActiveTab("databases"); setShowCommandPalette(false); }) },
    { label: "Go to Research Workflows", category: "Navigation", action: () => handleCommandAction(() => { setActiveTab("workflows"); setShowCommandPalette(false); }) },
    { label: "Go to Proactive Monitoring", category: "Navigation", action: () => handleCommandAction(() => { setActiveTab("monitoring"); setShowCommandPalette(false); }) },
    { label: "Go to Pricing Calculator", category: "Navigation", action: () => handleCommandAction(() => { setActiveTab("pricing"); setShowCommandPalette(false); }) },
    { label: "Trigger Incremental Database Backup", category: "Action", action: () => handleCommandAction(() => { triggerBackup(); setShowCommandPalette(false); }) },
    { label: "Switch Access Role to Administrator", category: "Action", action: () => handleCommandAction(() => { setActiveRole("admin"); addToast("Role changed to Administrator", "success"); setShowCommandPalette(false); }) },
    { label: "Switch Access Role to Principal Investigator", category: "Action", action: () => handleCommandAction(() => { setActiveRole("manager"); addToast("Role changed to PI", "success"); setShowCommandPalette(false); }) },
    { label: "Switch Access Role to Research Fellow", category: "Action", action: () => handleCommandAction(() => { setActiveRole("researcher"); addToast("Role changed to Research Fellow", "success"); setShowCommandPalette(false); }) }
  ];

  const filteredCommands = commandOptions.filter(cmd => 
    cmd.label.toLowerCase().includes(commandQuery.toLowerCase()) || 
    cmd.category.toLowerCase().includes(commandQuery.toLowerCase())
  );

  return (
    <div className="app-container" data-theme={theme} style={{ display: "flex", width: "100%", minHeight: "100vh" }}>
      
      {/* Toast Notifications Panel */}
      <div style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 100,
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        maxWidth: "360px"
      }}>
        {toasts.map(toast => (
          <div 
            key={toast.id} 
            className="glass-panel"
            style={{
              padding: "12px 18px",
              borderRadius: "var(--radius-sm)",
              border: `1px solid ${
                toast.type === "success" 
                  ? "var(--color-success)" 
                  : toast.type === "error" 
                    ? "var(--color-error)" 
                    : "var(--color-primary)"
              }`,
              boxShadow: "var(--shadow-lg)",
              backgroundColor: "var(--bg-surface)",
              animation: "fadeIn 0.25s ease-out",
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }}
          >
            <div style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: 
                toast.type === "success" 
                  ? "var(--color-success)" 
                  : toast.type === "error" 
                    ? "var(--color-error)" 
                    : "var(--color-primary)"
            }} />
            <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary)" }}>
              {toast.message}
            </span>
          </div>
        ))}
      </div>

      {/* Cmd + K Command Palette Modal */}
      {showCommandPalette && (
        <div className="modal-backdrop" onClick={() => setShowCommandPalette(false)}>
          <div 
            className="glass-panel" 
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "600px",
              borderRadius: "var(--radius-md)",
              boxShadow: "var(--shadow-lg)",
              overflow: "hidden",
              border: "1px solid var(--border-color)",
              backgroundColor: "var(--bg-surface)",
              display: "flex",
              flexDirection: "column",
              animation: "fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)"
            }}
          >
            {/* Search Header */}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "16px 20px",
              borderBottom: "1px solid var(--border-color)"
            }}>
              <Search size={18} style={{ color: "var(--text-tertiary)" }} />
              <input
                type="text"
                value={commandQuery}
                onChange={(e) => setCommandQuery(e.target.value)}
                placeholder="Type a command or nav target (e.g. database, vm, backup)..."
                style={{
                  flex: 1,
                  fontSize: "0.95rem",
                  color: "var(--text-primary)",
                  backgroundColor: "transparent"
                }}
                autoFocus
              />
              <button onClick={() => setShowCommandPalette(false)} className="btn-ghost" style={{ padding: "4px", borderRadius: "4px" }}>
                <X size={16} />
              </button>
            </div>

            {/* Results Grid */}
            <div style={{ maxH: "300px", overflowY: "auto", padding: "10px" }}>
              {filteredCommands.length === 0 ? (
                <div style={{ padding: "30px", textAlign: "center", color: "var(--text-tertiary)", fontSize: "0.9rem" }}>
                  No commands match your query
                </div>
              ) : (
                filteredCommands.map((opt, i) => (
                  <div 
                    key={i}
                    onClick={opt.action}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 14px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      transition: "background-color 0.1s ease"
                    }}
                    className="command-item"
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--border-color)"}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                  >
                    <span style={{ fontSize: "0.88rem", fontWeight: 500, color: "var(--text-primary)" }}>{opt.label}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ 
                        fontSize: "0.68rem", 
                        padding: "2px 6px", 
                        borderRadius: "4px", 
                        backgroundColor: "var(--color-primary-glow)",
                        color: "var(--color-primary)",
                        fontWeight: 600
                      }}>
                        {opt.category}
                      </span>
                      <CornerDownLeft size={12} style={{ color: "var(--text-tertiary)" }} />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Left Sidebar (Only visible when logged in) */}
      {isLoggedIn && (
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={handleTabChange} 
          activeRole={activeRole}
          systemStatus={systemStatus}
          isLoggedIn={isLoggedIn}
        />
      )}

      {/* Right Content Stream */}
      <main className="main-content" style={{ marginLeft: isLoggedIn ? "var(--sidebar-width)" : 0 }}>
        
        {/* Top Header (Only visible when logged in) */}
        {isLoggedIn && (
          <TopBar 
            activeTab={activeTab} 
            activeRole={activeRole} 
            setActiveRole={setActiveRole} 
            theme={theme} 
            setTheme={setTheme}
            notifications={notifications}
            markAllNotificationsRead={markAllNotificationsRead}
            toggleCommandPalette={() => setShowCommandPalette(!showCommandPalette)}
            currentUser={currentUser}
            isLoggedIn={isLoggedIn}
            onLogout={() => {
              setIsLoggedIn(false);
              setCurrentUser("");
              setActiveTab("welcome");
              setActiveRole("researcher");
              addToast("Successfully logged out.", "info");
            }}
          />
        )}

        {/* Tab View Container */}
        <div className="content-body" style={{ 
          marginTop: isLoggedIn ? "var(--header-height)" : 0,
          padding: isLoggedIn ? "30px" : 0,
          maxWidth: isLoggedIn ? "1600px" : "100%"
        }}>
          {activeTab === "welcome" && (
            <WelcomeView 
              theme={theme}
              setTheme={setTheme}
              onLogin={(role, name) => {
                setActiveRole(role);
                setCurrentUser(name);
                setIsLoggedIn(true);
                setActiveTab("dashboard");
                addToast(`Logged in successfully as ${name}`, "success");
              }}
            />
          )}

          {activeTab === "dashboard" && (
            <DashboardView 
              virtualMachines={virtualMachines} 
              securityRules={securityRules}
              databaseTelemetry={databaseTelemetry}
              systemLogs={systemLogs}
              triggerBackup={triggerBackup}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === "compute" && (
            <ComputeView 
              virtualMachines={virtualMachines} 
              setVirtualMachines={setVirtualMachines}
              dockerContainers={dockerContainers}
              setDockerContainers={setDockerContainers}
              activeRole={activeRole}
            />
          )}

          {activeTab === "networking" && (
            <NetworkingView 
              securityRules={securityRules} 
              setSecurityRules={setSecurityRules}
              activeRole={activeRole}
            />
          )}

          {activeTab === "databases" && (
            <DatabasesView 
              databaseTelemetry={databaseTelemetry} 
              setDatabaseTelemetry={setDatabaseTelemetry}
              operationalRecords={operationalRecords}
              setOperationalRecords={setOperationalRecords}
              triggerBackup={triggerBackup}
              activeRole={activeRole}
            />
          )}

          {activeTab === "workflows" && (
            <WorkflowsView 
              workflowTasks={workflowTasks} 
              setWorkflowTasks={setWorkflowTasks}
              activeRole={activeRole}
            />
          )}

          {activeTab === "monitoring" && (
            <MonitoringView 
              systemLogs={systemLogs} 
              setSystemLogs={setSystemLogs}
              virtualMachines={virtualMachines}
            />
          )}

          {activeTab === "executive" && (
            <ExecutiveView 
              activeRole={activeRole}
            />
          )}

          {activeTab === "pricing" && (
            <PricingView 
              activeRole={activeRole}
            />
          )}
        </div>

      </main>

    </div>
  );
}
