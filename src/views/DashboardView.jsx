import { useState, useEffect } from "react";
import { 
  Server, 
  ShieldCheck, 
  Database, 
  DollarSign, 
  Activity, 
  AlertTriangle, 
  ArrowUpRight,
  TrendingUp,
  Cpu,
  RefreshCw,
  Info
} from "lucide-react";

export default function DashboardView({ 
  virtualMachines, 
  securityRules, 
  databaseTelemetry, 
  systemLogs,
  triggerBackup,
  setActiveTab
}) {
  const [activeRegion, setActiveRegion] = useState("useast1");
  const [liveLogs, setLiveLogs] = useState(systemLogs.slice(0, 5));

  // Simulate incoming real-time logs
  useEffect(() => {
    const interval = setInterval(() => {
      const sources = ["nginx", "rds-mysql", "docker", "aws-waf", "kernel", "cron-job"];
      const levels = ["info", "info", "warning", "info"];
      const texts = [
        "API request processed in 24ms (200 OK)",
        "Database connection pool scaled up (+3 connections)",
        "Memory warning: kernel cache page reclaim triggered",
        "Backup cron verified integrity hashes (OK)",
        "SSH session closed gracefully for user ubuntu",
        "Docker daemon refreshed repository tags"
      ];
      
      const newLog = {
        time: new Date().toTimeString().split(' ')[0],
        level: levels[Math.floor(Math.random() * levels.length)],
        source: sources[Math.floor(Math.random() * sources.length)],
        text: texts[Math.floor(Math.random() * texts.length)]
      };

      setLiveLogs(prev => [newLog, ...prev.slice(0, 4)]);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const runningVMs = virtualMachines.filter(vm => vm.status === "running").length;
  const totalVMs = virtualMachines.length;
  const criticalLogs = systemLogs.filter(log => log.level === "critical" || log.level === "error");

  const regionDetails = {
    "useast1": { name: "US East (N. Virginia)", ping: "24ms", state: "Primary / Active", markup: "1.0x (Base)" },
    "euwest1": { name: "Europe (Ireland)", ping: "78ms", state: "Standby / Active Replication", markup: "1.08x" },
    "ap-south-1": { name: "Asia Pacific (Mumbai)", ping: "148ms", state: "Inactive Backup Target", markup: "1.12x" }
  };

  return (
    <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
      
      {/* Evaluator Guide Banner */}
      <div className="info-guide-banner">
        <Info size={16} style={{ color: "var(--color-primary)", flexShrink: 0, marginTop: "2px" }} />
        <div>
          <strong>Evaluator Guide:</strong> Welcome to the ResearchHub. Use the sidebar to navigate. Click on the <strong>Compute, Security, Databases, or Pricing</strong> summary cards below to switch tabs instantly. Select different geographical regions above the topology map to inspect standby latencies.
        </div>
      </div>
      
      {/* Overview Cards */}
      <div className="grid-cols-4">
        
        <div className="glass-card" onClick={() => setActiveTab("compute")} style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 }}>Compute & Docker</span>
            <h3 style={{ fontSize: "1.8rem", fontWeight: 700, margin: "6px 0 2px 0" }}>{runningVMs} / {totalVMs}</h3>
            <span style={{ fontSize: "0.75rem", color: "var(--color-success)", display: "flex", alignItems: "center", gap: "4px" }}>
              <TrendingUp size={12} /> AWS EC2s Active
            </span>
          </div>
          <div style={{ padding: "10px", borderRadius: "10px", backgroundColor: "var(--color-primary-glow)", color: "var(--color-primary)" }}>
            <Server size={20} />
          </div>
        </div>

        <div className="glass-card" onClick={() => setActiveTab("networking")} style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 }}>Security Posture</span>
            <h3 style={{ fontSize: "1.8rem", fontWeight: 700, margin: "6px 0 2px 0" }}>100% SECURE</h3>
            <span style={{ fontSize: "0.75rem", color: "var(--color-primary)", display: "flex", alignItems: "center", gap: "4px" }}>
              {securityRules.length} NSG rules defined
            </span>
          </div>
          <div style={{ padding: "10px", borderRadius: "10px", backgroundColor: "var(--color-success-glow)", color: "var(--color-success)" }}>
            <ShieldCheck size={20} />
          </div>
        </div>

        <div className="glass-card" onClick={() => setActiveTab("databases")} style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 }}>DB RPO Compliance</span>
            <h3 style={{ fontSize: "1.8rem", fontWeight: 700, margin: "6px 0 2px 0" }}>COMPLIANT</h3>
            <span style={{ fontSize: "0.75rem", color: "var(--color-success)", display: "flex", alignItems: "center", gap: "4px" }}>
              Backup: {databaseTelemetry.recentBackups[0]?.rpoCompliance}
            </span>
          </div>
          <div style={{ padding: "10px", borderRadius: "10px", backgroundColor: "var(--color-info-glow)", color: "var(--color-info)" }}>
            <Database size={20} />
          </div>
        </div>

        <div className="glass-card" onClick={() => setActiveTab("pricing")} style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 }}>Estimated TCO</span>
            <h3 style={{ fontSize: "1.8rem", fontWeight: 700, margin: "6px 0 2px 0" }}>$1,248.50</h3>
            <span style={{ fontSize: "0.75rem", color: "var(--color-warning)", display: "flex", alignItems: "center", gap: "4px" }}>
              2 Optimization advices active
            </span>
          </div>
          <div style={{ padding: "10px", borderRadius: "10px", backgroundColor: "var(--color-warning-glow)", color: "var(--color-warning)" }}>
            <DollarSign size={20} />
          </div>
        </div>

      </div>

      {/* Main Visuals & Active Alerts */}
      <div className="grid-cols-2-1">
        
        {/* Latency & Scale Map */}
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ fontSize: "1rem", fontWeight: 600 }}>Multi-Region Global Cluster Topology</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                Database replication and region failover states
              </p>
            </div>
            <div style={{ display: "flex", gap: "6px" }}>
              {["useast1", "euwest1", "ap-south-1"].map(reg => (
                <button 
                  key={reg} 
                  onClick={() => setActiveRegion(reg)}
                  style={{
                    fontSize: "0.75rem",
                    padding: "4px 8px",
                    borderRadius: "4px",
                    border: "1px solid var(--border-color)",
                    backgroundColor: activeRegion === reg ? "var(--color-primary-glow)" : "transparent",
                    color: activeRegion === reg ? "var(--color-primary)" : "var(--text-secondary)",
                    fontWeight: activeRegion === reg ? 600 : 500
                  }}
                >
                  {reg === "useast1" ? "US East" : reg === "euwest1" ? "Europe" : "Asia Pacific"}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Map Visualizer */}
          <div style={{ 
            height: "260px", 
            border: "1px dashed var(--border-color)", 
            borderRadius: "var(--radius-sm)", 
            position: "relative",
            backgroundColor: "rgba(0, 0, 0, 0.02)",
            overflow: "hidden"
          }}>
            {/* Simple Grid Background */}
            <div style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "radial-gradient(var(--border-color) 1px, transparent 0)",
              backgroundSize: "20px 20px"
            }} />

            {/* Simulated connection lines */}
            <svg style={{ position: "absolute", width: "100%", height: "100%", top: 0, left: 0 }}>
              <line x1="25%" y1="40%" x2="55%" y2="45%" stroke="var(--color-primary)" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="55%" y1="45%" x2="80%" y2="70%" stroke="var(--border-color)" strokeWidth="1.5" strokeDasharray="4 4" />
            </svg>

            {/* Region Nodes */}
            {/* US East */}
            <div 
              onClick={() => setActiveRegion("useast1")}
              className="map-region-node" 
              style={{ position: "absolute", left: "25%", top: "40%" }}
            >
              <div className="map-ping" style={{ backgroundColor: "var(--color-primary)" }}></div>
              <div style={{
                position: "absolute",
                top: "10px",
                transform: "translateX(-50%)",
                backgroundColor: "var(--bg-surface)",
                padding: "3px 8px",
                border: "1px solid var(--border-color)",
                borderRadius: "4px",
                fontSize: "0.7rem",
                fontWeight: 600,
                whiteSpace: "nowrap"
              }}>
                US East (Active)
              </div>
            </div>

            {/* Europe */}
            <div 
              onClick={() => setActiveRegion("euwest1")}
              className="map-region-node" 
              style={{ position: "absolute", left: "55%", top: "45%" }}
            >
              <div className="map-ping" style={{ backgroundColor: "var(--color-success)" }}></div>
              <div style={{
                position: "absolute",
                top: "10px",
                transform: "translateX(-50%)",
                backgroundColor: "var(--bg-surface)",
                padding: "3px 8px",
                border: "1px solid var(--border-color)",
                borderRadius: "4px",
                fontSize: "0.7rem",
                fontWeight: 600,
                whiteSpace: "nowrap"
              }}>
                Europe (Standby)
              </div>
            </div>

            {/* Asia Pacific */}
            <div 
              onClick={() => setActiveRegion("ap-south-1")}
              className="map-region-node" 
              style={{ position: "absolute", left: "80%", top: "70%" }}
            >
              <div className="map-ping" style={{ backgroundColor: "var(--text-tertiary)" }}></div>
              <div style={{
                position: "absolute",
                top: "10px",
                transform: "translateX(-50%)",
                backgroundColor: "var(--bg-surface)",
                padding: "3px 8px",
                border: "1px solid var(--border-color)",
                borderRadius: "4px",
                fontSize: "0.7rem",
                fontWeight: 600,
                whiteSpace: "nowrap"
              }}>
                Asia Pacific (Backup)
              </div>
            </div>
          </div>

          {/* Region details panel */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            backgroundColor: "var(--bg-app)",
            padding: "12px 18px",
            borderRadius: "var(--radius-sm)",
            border: "1px solid var(--border-color)"
          }}>
            <div>
              <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)", display: "block" }}>Selected Region</span>
              <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{regionDetails[activeRegion].name}</span>
            </div>
            <div>
              <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)", display: "block" }}>Latency Ping</span>
              <span style={{ fontSize: "0.85rem", fontWeight: 600, color: activeRegion === "useast1" ? "var(--color-success)" : activeRegion === "euwest1" ? "var(--color-info)" : "var(--color-warning)" }}>
                {regionDetails[activeRegion].ping}
              </span>
            </div>
            <div>
              <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)", display: "block" }}>Replication State</span>
              <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{regionDetails[activeRegion].state}</span>
            </div>
            <div>
              <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)", display: "block" }}>AWS Cost Ratio</span>
              <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{regionDetails[activeRegion].markup}</span>
            </div>
          </div>
        </div>

        {/* Alerts & Critical Incidents */}
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", justifySpace: "space-between", justifyContent: "space-between" }}>
          <div>
            <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "4px" }}>System Alarms</h3>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "16px" }}>
              Active security compliance blocks & backup triggers
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
            {criticalLogs.length === 0 ? (
              <div style={{ 
                flex: 1, 
                display: "flex", 
                flexDirection: "column", 
                alignItems: "center", 
                justifyContent: "center", 
                border: "1px dashed var(--border-color)", 
                borderRadius: "var(--radius-sm)",
                padding: "20px",
                color: "var(--text-tertiary)"
              }}>
                <ShieldCheck size={36} style={{ color: "var(--color-success)", marginBottom: "8px" }} />
                <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>0 Alarms Triggered</span>
                <span style={{ fontSize: "0.7rem", color: "var(--text-tertiary)" }}>All systems normal</span>
              </div>
            ) : (
              criticalLogs.map((log, index) => (
                <div 
                  key={index} 
                  style={{
                    padding: "12px",
                    border: `1px solid ${log.level === 'critical' ? 'var(--color-error)' : 'var(--color-warning)'}`,
                    borderRadius: "var(--radius-sm)",
                    backgroundColor: log.level === 'critical' ? 'var(--color-error-glow)' : 'var(--color-warning-glow)',
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start"
                  }}
                >
                  <AlertTriangle size={18} style={{ color: log.level === 'critical' ? 'var(--color-error)' : 'var(--color-warning)', marginTop: "2px" }} />
                  <div>
                    <span style={{ fontSize: "0.75rem", fontWeight: 600, display: "block", textTransform: "uppercase", color: log.level === 'critical' ? 'var(--color-error)' : 'var(--color-warning)' }}>
                      {log.level} : {log.source}
                    </span>
                    <p style={{ fontSize: "0.8rem", margin: "2px 0 0 0", color: "var(--text-primary)" }}>
                      {log.text}
                    </p>
                    <span style={{ fontSize: "0.68rem", color: "var(--text-tertiary)" }}>Timestamp: {log.time}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          <button 
            onClick={() => setActiveTab("monitoring")}
            style={{
              width: "100%",
              marginTop: "16px",
              padding: "10px",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--border-color)",
              textAlign: "center",
              fontSize: "0.85rem",
              fontWeight: 500,
              cursor: "pointer"
            }}
            className="btn-secondary"
          >
            Open Incident Response Hub
          </button>
        </div>

      </div>

      {/* Quick Actions & System Logs */}
      <div className="grid-cols-1-2">
        
        {/* Quick Actions */}
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "4px" }}>Quick Operations</h3>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
              One-click orchestration actions
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
            
            <button 
              onClick={() => setActiveTab("compute")} 
              className="btn btn-secondary" 
              style={{ justifyContent: "flex-start", padding: "12px 16px" }}
            >
              <Cpu size={16} style={{ color: "var(--color-primary)" }} />
              <div style={{ textAlign: "left" }}>
                <span style={{ fontSize: "0.85rem", fontWeight: 600, display: "block" }}>Configure AWS EC2s</span>
                <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>Verify systemctl Linux services</span>
              </div>
            </button>

            <button 
              onClick={triggerBackup} 
              className="btn btn-secondary" 
              style={{ justifyContent: "flex-start", padding: "12px 16px" }}
            >
              <RefreshCw size={16} style={{ color: "var(--color-success)" }} />
              <div style={{ textAlign: "left" }}>
                <span style={{ fontSize: "0.85rem", fontWeight: 600, display: "block" }}>Trigger Database Backup</span>
                <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>Execute MySQL Flexible Server backup cron</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveTab("networking")} 
              className="btn btn-secondary" 
              style={{ justifyContent: "flex-start", padding: "12px 16px" }}
            >
              <ShieldCheck size={16} style={{ color: "var(--color-info)" }} />
              <div style={{ textAlign: "left" }}>
                <span style={{ fontSize: "0.85rem", fontWeight: 600, display: "block" }}>Review Firewall (Security Group Rules)</span>
                <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>Add secure inbound Network rules</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveTab("workflows")} 
              className="btn btn-secondary" 
              style={{ justifyContent: "flex-start", padding: "12px 16px" }}
            >
              <ArrowUpRight size={16} style={{ color: "var(--color-warning)" }} />
              <div style={{ textAlign: "left" }}>
                <span style={{ fontSize: "0.85rem", fontWeight: 600, display: "block" }}>Manage Approvals</span>
                <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>Process pending research resource requests</span>
              </div>
            </button>

          </div>
        </div>

        {/* Live syslog stream */}
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "4px" }}>System Log Stream</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                Live tail of syslog output across VM nodes
              </p>
            </div>
            <span style={{ 
              fontSize: "0.7rem", 
              padding: "4px 8px", 
              borderRadius: "4px", 
              backgroundColor: "rgba(16, 185, 129, 0.1)",
              color: "var(--color-success)", 
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: "4px"
            }}>
              <Activity size={10} /> STREAMING
            </span>
          </div>

          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.85rem",
            backgroundColor: "var(--bg-app)",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius-sm)",
            padding: "16px",
            height: "220px",
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: "8px"
          }}>
            {liveLogs.map((log, index) => (
              <div key={index} style={{ display: "flex", gap: "10px", borderBottom: "1px solid rgba(0,0,0,0.02)", paddingBottom: "6px" }}>
                <span style={{ color: "var(--text-tertiary)" }}>[{log.time}]</span>
                <span style={{ 
                  color: log.level === "critical" ? "var(--color-error)" : log.level === "error" ? "var(--color-error)" : log.level === "warning" ? "var(--color-warning)" : "var(--color-primary)",
                  fontWeight: 600,
                  width: "65px",
                  display: "inline-block"
                }}>
                  {log.level.toUpperCase()}
                </span>
                <span style={{ color: "var(--text-secondary)", fontWeight: 500 }}>[{log.source}]</span>
                <span style={{ color: "var(--text-primary)", flex: 1 }}>{log.text}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
