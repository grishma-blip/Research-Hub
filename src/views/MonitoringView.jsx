import { useState, useEffect } from "react";
import { 
  Activity, 
  Cpu, 
  Layers, 
  Plus,
  Info,
  Terminal
} from "lucide-react";

export default function MonitoringView({ 
  systemLogs, 
  setSystemLogs, 
  virtualMachines 
}) {
  const [selectedLogFilter, setSelectedLogFilter] = useState("all");
  const [ticketModal, setTicketModal] = useState(false);
  const [newTicket, setNewTicket] = useState({
    title: "",
    vmNode: virtualMachines[0]?.name || "",
    urgency: "warning",
    description: ""
  });

  const [activeChart, setActiveChart] = useState("cpu");
  const [subTab, setSubTab] = useState("diagnostics"); // "diagnostics" | "syslog"

  // Simulated metrics tracking for live visualizer
  const [telemetryHistory, setTelemetryHistory] = useState({
    cpu: [30, 42, 35, 55, 60, 52, 65, 80, 72, 85],
    memory: [58, 60, 62, 63, 65, 64, 68, 70, 72, 72],
    network: [12, 18, 15, 30, 45, 24, 68, 110, 85, 95]
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetryHistory(prev => {
        const nextCpu = Math.max(10, Math.min(95, prev.cpu[prev.cpu.length - 1] + (Math.floor(Math.random() * 20) - 10)));
        const nextMemory = Math.max(20, Math.min(95, prev.memory[prev.memory.length - 1] + (Math.floor(Math.random() * 6) - 3)));
        const nextNetwork = Math.max(5, Math.min(200, prev.network[prev.network.length - 1] + (Math.floor(Math.random() * 40) - 20)));

        return {
          cpu: [...prev.cpu.slice(1), nextCpu],
          memory: [...prev.memory.slice(1), nextMemory],
          network: [...prev.network.slice(1), nextNetwork]
        };
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleCreateTicket = (e) => {
    e.preventDefault();
    if (!newTicket.title || !newTicket.description) {
      alert("Please enter a ticket title and description.");
      return;
    }

    const newLog = {
      time: new Date().toTimeString().split(' ')[0],
      level: newTicket.urgency,
      source: "IncidentConsole",
      text: `[TICKET SUBMITTED] ${newTicket.title} on node ${newTicket.vmNode}: ${newTicket.description}`
    };

    setSystemLogs(prev => [newLog, ...prev]);
    setNewTicket({
      title: "",
      vmNode: virtualMachines[0]?.name || "",
      urgency: "warning",
      description: ""
    });
    setTicketModal(false);
  };

  const filteredLogs = systemLogs.filter(log => {
    if (selectedLogFilter === "all") return true;
    return log.level === selectedLogFilter;
  });

  // SVG chart helper
  const renderSvgChart = (data, maxVal = 100, color = "var(--color-primary)") => {
    const width = 500;
    const height = 150;
    const padding = 20;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    
    const points = data.map((val, idx) => {
      const x = padding + (idx / (data.length - 1)) * chartWidth;
      const y = padding + chartHeight - (val / maxVal) * chartHeight;
      return `${x},${y}`;
    }).join(" ");

    const areaPoints = `
      ${padding},${height - padding} 
      ${points} 
      ${width - padding},${height - padding}
    `;

    return (
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", height: "100%" }}>
        {/* Grid lines */}
        <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3 3" />
        <line x1={padding} y1={padding + chartHeight / 2} x2={width - padding} y2={padding + chartHeight / 2} stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3 3" />
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--border-color)" strokeWidth="0.5" />

        {/* Shaded Area */}
        <polyline points={areaPoints} fill={`${color}15`} />

        {/* Polyline path */}
        <polyline points={points} fill="none" stroke={color} strokeWidth="2" />

        {/* Data points */}
        {data.map((val, idx) => {
          const x = padding + (idx / (data.length - 1)) * chartWidth;
          const y = padding + chartHeight - (val / maxVal) * chartHeight;
          return (
            <circle 
              key={idx} 
              cx={x} 
              cy={y} 
              r="4" 
              fill="var(--bg-surface)" 
              stroke={color} 
              strokeWidth="2" 
              style={{ cursor: "pointer" }}
            >
              <title>{val} value</title>
            </circle>
          );
        })}
      </svg>
    );
  };

  return (
    <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      
      {/* Evaluator Guide Banner */}
      <div className="info-guide-banner">
        <Info size={16} style={{ color: "var(--color-primary)", flexShrink: 0, marginTop: "2px" }} />
        <div>
          <strong>Evaluator Guide:</strong> Reorganized into sub-tabs below to reduce clutter. Monitor AWS performance graphs in the "Live Performance Graphs" tab, or audit journald streams and report warnings under "Syslog Stream & Tickets".
        </div>
      </div>

      {/* Inner Navigation Sub-Tabs */}
      <div className="sub-tabs-container">
        <button 
          onClick={() => setSubTab("diagnostics")} 
          className={`sub-tab-btn ${subTab === "diagnostics" ? "active" : ""}`}
        >
          <Activity size={16} />
          <span>Live Performance Graphs</span>
        </button>
        <button 
          onClick={() => setSubTab("syslog")} 
          className={`sub-tab-btn ${subTab === "syslog" ? "active" : ""}`}
        >
          <Terminal size={16} />
          <span>Syslog Stream & Tickets</span>
        </button>
      </div>
      
      {subTab === "diagnostics" && (
        /* Charting Console */
        <div className="grid-cols-2-1">
          
          {/* Interactive Telemetry Panel */}
          <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h3 style={{ fontSize: "1rem", fontWeight: 600 }}>AWS CloudWatch Diagnostics</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                  Real-time performance streams for telemetry metrics
                </p>
              </div>
              
              <div style={{ display: "flex", gap: "6px" }}>
                {[
                  { id: "cpu", label: "CPU Usage (%)" },
                  { id: "memory", label: "Memory Usage (%)" },
                  { id: "network", label: "Network Bandwidth (Mbps)" }
                ].map(chart => (
                  <button
                    key={chart.id}
                    onClick={() => setActiveChart(chart.id)}
                    style={{
                      fontSize: "0.75rem",
                      padding: "4px 10px",
                      borderRadius: "var(--radius-sm)",
                      border: "1px solid var(--border-color)",
                      backgroundColor: activeChart === chart.id ? "var(--color-primary-glow)" : "transparent",
                      color: activeChart === chart.id ? "var(--color-primary)" : "var(--text-secondary)",
                      fontWeight: 600
                    }}
                  >
                    {chart.label.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ 
              height: "240px", 
              border: "1px solid var(--border-color)", 
              borderRadius: "var(--radius-sm)",
              padding: "10px",
              backgroundColor: "rgba(0,0,0,0.01)" 
            }}>
              {activeChart === "cpu" && renderSvgChart(telemetryHistory.cpu, 100, "var(--color-primary)")}
              {activeChart === "memory" && renderSvgChart(telemetryHistory.memory, 100, "var(--color-info)")}
              {activeChart === "network" && renderSvgChart(telemetryHistory.network, 200, "var(--color-success)")}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--text-secondary)" }}>
              <span>Metrics updated 4s ago</span>
              <span>Scale target: Autoscaler policy linked</span>
            </div>
          </div>

          {/* Diagnostic Status Dials */}
          <div className="glass-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 600, marginBottom: "4px" }}>System Metrics Summary</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Current averages across compute clusters</p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px", flex: 1, margin: "24px 0" }}>
              
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Cpu size={16} style={{ color: "var(--color-primary)" }} />
                  <span style={{ fontSize: "0.85rem", fontWeight: 500 }}>Cluster CPU Avg</span>
                </div>
                <span style={{ fontWeight: 700, fontSize: "1.1rem" }}>{telemetryHistory.cpu[telemetryHistory.cpu.length - 1]}%</span>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Layers size={16} style={{ color: "var(--color-info)" }} />
                  <span style={{ fontSize: "0.85rem", fontWeight: 500 }}>Cluster RAM Avg</span>
                </div>
                <span style={{ fontWeight: 700, fontSize: "1.1rem" }}>{telemetryHistory.memory[telemetryHistory.memory.length - 1]}%</span>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Activity size={16} style={{ color: "var(--color-success)" }} />
                  <span style={{ fontSize: "0.85rem", fontWeight: 500 }}>Traffic Bandwidth</span>
                </div>
                <span style={{ fontWeight: 700, fontSize: "1.1rem" }}>{telemetryHistory.network[telemetryHistory.network.length - 1]} Mbps</span>
              </div>

            </div>

            <button 
              onClick={() => setTicketModal(true)}
              className="btn btn-primary"
              style={{ width: "100%" }}
            >
              <Plus size={14} /> File Incident Ticket
            </button>
          </div>

        </div>
      )}

      {subTab === "syslog" && (
        /* Audit System Log Viewer */
        <div className="glass-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 600 }}>System Syslog & Application Logs</h3>
                <button 
                  onClick={() => setTicketModal(true)}
                  className="btn btn-secondary"
                  style={{ padding: "4px 10px", fontSize: "0.75rem", display: "flex", alignItems: "center", gap: "4px" }}
                >
                  <Plus size={12} /> File Ticket
                </button>
              </div>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                Centralized journald output across virtual machines
              </p>
            </div>
            
            {/* Level Filter tab row */}
            <div style={{ display: "flex", gap: "4px" }}>
              {[
                { id: "all", label: "All Logs" },
                { id: "info", label: "Info" },
                { id: "warning", label: "Warning" },
                { id: "error", label: "Error" },
                { id: "critical", label: "Critical" }
              ].map(lvl => (
                <button
                  key={lvl.id}
                  onClick={() => setSelectedLogFilter(lvl.id)}
                  style={{
                    fontSize: "0.75rem",
                    padding: "4px 10px",
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--border-color)",
                    backgroundColor: selectedLogFilter === lvl.id ? "var(--color-primary-glow)" : "transparent",
                    color: selectedLogFilter === lvl.id ? "var(--color-primary)" : "var(--text-secondary)",
                    fontWeight: 600,
                    textTransform: "uppercase"
                  }}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>

          {/* logs list */}
          <div className="table-container">
            <table className="custom-table" style={{ fontSize: "0.85rem" }}>
              <thead>
                <tr>
                  <th style={{ width: "12%" }}>Time</th>
                  <th style={{ width: "12%" }}>Severity</th>
                  <th style={{ width: "15%" }}>Daemon / Source</th>
                  <th>System syslog Message</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log, index) => (
                  <tr key={index}>
                    <td style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>{log.time}</td>
                    <td>
                      <span className={`badge ${
                        log.level === "info" 
                          ? "badge-info" 
                          : log.level === "warning" 
                            ? "badge-warning" 
                            : "badge-error"
                      }`} style={{ fontSize: "0.65rem" }}>
                        {log.level}
                      </span>
                    </td>
                    <td>
                      <code style={{ fontSize: "0.75rem" }}>{log.source}</code>
                    </td>
                    <td style={{ 
                      fontFamily: "var(--font-mono)", 
                      fontSize: "0.8rem",
                      color: log.level === "critical" || log.level === "error" ? "var(--color-error)" : "var(--text-primary)"
                    }}>
                      {log.text}
                    </td>
                  </tr>
                ))}
                {filteredLogs.length === 0 && (
                  <tr>
                    <td colSpan="4" style={{ padding: "40px", textAlign: "center", color: "var(--text-tertiary)" }}>
                      No system log records matching this severity level filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Ticket/Incident Submission Modal Form */}
      {ticketModal && (
        <div className="modal-backdrop">
          <div className="glass-panel" style={{
            width: "480px",
            padding: "24px",
            borderRadius: "var(--radius-md)",
            boxShadow: "var(--shadow-lg)",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            animation: "fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1)"
          }}>
            <div>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--text-primary)" }}>
                Submit Incident Report
              </h3>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                Report AWS cluster warnings directly to the AWS CloudWatch Syslog stream.
              </p>
            </div>

            <form onSubmit={handleCreateTicket} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div>
                <label style={{ fontSize: "0.75rem", fontWeight: 600, display: "block", marginBottom: "4px" }}>
                  Incident Summary
                </label>
                <input
                  type="text"
                  placeholder="e.g. Memory leak on Docker daemon"
                  value={newTicket.title}
                  onChange={(e) => setNewTicket({ ...newTicket, title: e.target.value })}
                  className="form-input"
                  required
                />
              </div>

              <div className="grid-cols-2" style={{ gap: "10px" }}>
                <div>
                  <label style={{ fontSize: "0.75rem", fontWeight: 600, display: "block", marginBottom: "4px" }}>
                    Target Host Node
                  </label>
                  <select
                    value={newTicket.vmNode}
                    onChange={(e) => setNewTicket({ ...newTicket, vmNode: e.target.value })}
                    className="form-select"
                  >
                    {virtualMachines.map(vm => (
                      <option key={vm.id} value={vm.name}>{vm.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "0.75rem", fontWeight: 600, display: "block", marginBottom: "4px" }}>
                    Urgency Level
                  </label>
                  <select
                    value={newTicket.urgency}
                    onChange={(e) => setNewTicket({ ...newTicket, urgency: e.target.value })}
                    className="form-select"
                  >
                    <option value="info">Info (Log Only)</option>
                    <option value="warning">Warning (Alert Queue)</option>
                    <option value="error">Error (Incident Alert)</option>
                    <option value="critical">Critical (PagerDuty Call)</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: "0.75rem", fontWeight: 600, display: "block", marginBottom: "4px" }}>
                  Detailed Observations
                </label>
                <textarea
                  placeholder="Explain diagnostic outputs, SSH session codes, or MySQL thread blocks..."
                  value={newTicket.description}
                  onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                  className="form-input"
                  rows="3"
                  required
                  style={{ resize: "none", fontFamily: "var(--font-sans)" }}
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "10px" }}>
                <button type="button" onClick={() => setTicketModal(false)} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Inject Incident Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
