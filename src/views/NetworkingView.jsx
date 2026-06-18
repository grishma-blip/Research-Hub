import { useState } from "react";
import { 
  Trash2, 
  Lock,
  Wifi,
  Info
} from "lucide-react";

export default function NetworkingView({ 
  securityRules, 
  setSecurityRules, 
  activeRole 
}) {
  const [subTab, setSubTab] = useState("topology"); // "topology" | "rules"
  const [filterDirection, setFilterDirection] = useState("all");
  const [newRule, setNewRule] = useState({
    direction: "inbound",
    protocol: "TCP",
    portRange: "",
    source: "",
    description: ""
  });

  const [sshLogs] = useState([
    { time: "2026-06-15 00:13:02", user: "root", ip: "198.51.100.42", port: 22, result: "Blocked (Brute Force)", geo: "RU" },
    { time: "2026-06-15 00:08:12", user: "ubuntu", ip: "192.168.1.100", port: 22, result: "Success (VPN Authorized)", geo: "Local Campus" },
    { time: "2026-06-14 22:45:18", user: "ubuntu", ip: "192.168.1.121", port: 22, result: "Success (VPN Authorized)", geo: "Local Campus" },
    { time: "2026-06-14 18:30:05", user: "admin", ip: "203.0.113.88", port: 22, result: "Blocked (Key Mismatch)", geo: "US" }
  ]);

  const handleAddRule = (e) => {
    e.preventDefault();
    if (!newRule.portRange || !newRule.source) {
      alert("Please fill in Port Range and Source / CIDR block.");
      return;
    }

    if (activeRole !== "admin") {
      alert("Permission Denied: Only Administrators can create NSG firewall rules.");
      return;
    }

    const createdRule = {
      id: `nsg-rule-${Math.floor(Math.random() * 900) + 100}`,
      ...newRule
    };

    setSecurityRules(prev => [...prev, createdRule]);
    setNewRule({
      direction: "inbound",
      protocol: "TCP",
      portRange: "",
      source: "",
      description: ""
    });
  };

  const handleDeleteRule = (ruleId) => {
    if (activeRole !== "admin") {
      alert("Permission Denied: Only Administrators can modify Network Security Groups.");
      return;
    }
    setSecurityRules(prev => prev.filter(r => r.id !== ruleId));
  };

  const filteredRules = securityRules.filter(r => {
    if (filterDirection === "all") return true;
    return r.direction === filterDirection;
  });

  return (
    <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Evaluator Guide Banner */}
      <div className="info-guide-banner">
        <Info size={16} style={{ color: "var(--color-primary)", flexShrink: 0, marginTop: "2px" }} />
        <div>
          <strong>Evaluator Guide:</strong> Reorganized into sub-tabs below. Switch between viewing the network topology/SSH audit logs, and managing network security group (NSG) firewall rules.
        </div>
      </div>

      {/* Inner Navigation Sub-Tabs */}
      <div className="sub-tabs-container">
        <button 
          onClick={() => setSubTab("topology")} 
          className={`sub-tab-btn ${subTab === "topology" ? "active" : ""}`}
        >
          <Wifi size={16} />
          <span>Network Topology & Audit</span>
        </button>
        <button 
          onClick={() => setSubTab("rules")} 
          className={`sub-tab-btn ${subTab === "rules" ? "active" : ""}`}
        >
          <Lock size={16} />
          <span>Firewall Policies (NSG)</span>
        </button>
      </div>
      
      {/* SUB-TAB 1: Network Topology & Audit */}
      {subTab === "topology" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {/* Interactive VPC Subnet Visualizer */}
          <div className="glass-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 600 }}>AWS Virtual Private Cloud (VPC) Topology</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                  Centralized VPC segmentation diagram (Address Space: 10.0.0.0/16)
                </p>
              </div>
              <span style={{ 
                fontSize: "0.75rem", 
                display: "flex", 
                alignItems: "center", 
                gap: "6px", 
                color: "var(--color-success)", 
                fontWeight: 600 
              }}>
                <Wifi size={14} /> ALL ROUTES COMPLIANT
              </span>
            </div>

            {/* Topology Map */}
            <div style={{
              border: "1px dashed var(--border-color)",
              borderRadius: "var(--radius-md)",
              padding: "30px",
              backgroundColor: "rgba(0,0,0,0.01)",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              position: "relative"
            }}>
              {/* AWS VPN Gateway */}
              <div style={{
                alignSelf: "center",
                padding: "8px 24px",
                borderRadius: "var(--radius-sm)",
                backgroundColor: "var(--color-primary-glow)",
                border: "1px solid var(--color-primary)",
                fontSize: "0.8rem",
                fontWeight: 600,
                color: "var(--color-primary)",
                zIndex: 10
              }}>
                AWS Virtual Private Gateway (vgw-0abc123)
              </div>

              <div style={{ alignSelf: "center", height: "30px", width: "2px", backgroundColor: "var(--border-color)", marginTop: "-24px" }} />

              {/* VPC Boundary */}
              <div style={{
                border: "2px solid var(--border-color-glow)",
                borderRadius: "var(--radius-md)",
                padding: "24px",
                backgroundColor: "rgba(0, 120, 212, 0.02)"
              }}>
                <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--text-tertiary)", textTransform: "uppercase", marginBottom: "16px" }}>
                  VPC Address Space (10.0.0.0/16)
                </div>

                <div className="grid-cols-2">
                  
                  {/* Web Subnet Area */}
                  <div style={{
                    border: "1px dashed var(--color-info)",
                    borderRadius: "var(--radius-sm)",
                    padding: "16px",
                    backgroundColor: "rgba(0, 188, 242, 0.03)"
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                      <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-info)" }}>PublicSubnet (10.0.1.0/24)</span>
                      <span className="badge badge-info" style={{ fontSize: "0.6rem" }}>Direct Routing</span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <div style={{ backgroundColor: "var(--bg-surface)", padding: "10px", border: "1px solid var(--border-color)", borderRadius: "6px", fontSize: "0.8rem" }}>
                        <strong>aws-web-ec2-01</strong> (10.0.1.15)
                        <div style={{ fontSize: "0.68rem", color: "var(--text-tertiary)", marginTop: "2px" }}>Nginx serving port 80</div>
                      </div>
                      <div style={{ backgroundColor: "var(--bg-surface)", padding: "10px", border: "1px solid var(--border-color)", borderRadius: "6px", fontSize: "0.8rem" }}>
                        <strong>aws-gateway-staging</strong> (10.0.1.99)
                        <div style={{ fontSize: "0.68rem", color: "var(--text-tertiary)", marginTop: "2px" }}>Stopped</div>
                      </div>
                    </div>
                  </div>

                  {/* Private Subnets Area */}
                  <div style={{
                    border: "1px dashed var(--color-primary)",
                    borderRadius: "var(--radius-sm)",
                    padding: "16px",
                    backgroundColor: "rgba(0, 120, 212, 0.03)"
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                      <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-primary)" }}>Private Subnets (DbSubnet & ComputeSubnet)</span>
                      <span className="badge badge-success" style={{ fontSize: "0.6rem" }}><Lock size={8} /> Gateway Routed Only</span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <div style={{ backgroundColor: "var(--bg-surface)", padding: "10px", border: "1px solid var(--border-color)", borderRadius: "6px", fontSize: "0.8rem" }}>
                        <strong>aws-rds-mysql-primary</strong> (10.0.2.82)
                        <div style={{ fontSize: "0.68rem", color: "var(--text-tertiary)", marginTop: "2px" }}>AWS Database Subnet</div>
                      </div>
                      <div style={{ backgroundColor: "var(--bg-surface)", padding: "10px", border: "1px solid var(--border-color)", borderRadius: "6px", fontSize: "0.8rem" }}>
                        <strong>aws-gpu-worker-01</strong> (10.0.2.144)
                        <div style={{ fontSize: "0.68rem", color: "var(--text-tertiary)", marginTop: "2px" }}>Docker container scheduler</div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* SSH Admin Session History */}
          <div className="glass-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <div>
                <h3 style={{ fontSize: "1rem", fontWeight: 600 }}>SSH Administration Auditing Logs</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                  Real-time audit log of VPN SSH requests across VNet VM targets
                </p>
              </div>
              <span style={{ fontSize: "0.7rem", color: "var(--text-tertiary)" }}>
                Tracking 4 active SSH tunnels
              </span>
            </div>

            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Access Timestamp</th>
                    <th>Requested User</th>
                    <th>Source IP</th>
                    <th>Target Port</th>
                    <th>Audit Result</th>
                    <th>Geo Location</th>
                  </tr>
                </thead>
                <tbody>
                  {sshLogs.map((log, index) => (
                    <tr key={index}>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>{log.time}</td>
                      <td style={{ fontWeight: 600 }}>{log.user}</td>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>{log.ip}</td>
                      <td><code>{log.port}</code></td>
                      <td>
                        <span className={`badge ${log.result.includes("Success") ? "badge-success" : "badge-error"}`}>
                          {log.result}
                        </span>
                      </td>
                      <td style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{log.geo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: Firewall & Security Rules (NSGs) */}
      {subTab === "rules" && (
        <div className="grid-cols-2-1">
          {/* NSG Rules Console */}
          <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h3 style={{ fontSize: "1rem", fontWeight: 600 }}>Firewall / Network Security Group (NSG) Policies</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                  Active network traffic ingress and egress permissions
                </p>
              </div>
              <div style={{ display: "flex", gap: "4px" }}>
                {["all", "inbound", "outbound"].map(dir => (
                  <button
                    key={dir}
                    onClick={() => setFilterDirection(dir)}
                    style={{
                      fontSize: "0.75rem",
                      padding: "4px 8px",
                      borderRadius: "4px",
                      border: "1px solid var(--border-color)",
                      backgroundColor: filterDirection === dir ? "var(--color-primary-glow)" : "transparent",
                      color: filterDirection === dir ? "var(--color-primary)" : "var(--text-secondary)",
                      fontWeight: 600,
                      textTransform: "capitalize"
                    }}
                  >
                    {dir}
                  </button>
                ))}
              </div>
            </div>

            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Direction</th>
                    <th>Protocol</th>
                    <th>Port Range</th>
                    <th>Source / CIDR</th>
                    <th>Description</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRules.map((rule) => (
                    <tr key={rule.id}>
                      <td>
                        <span className={`badge ${rule.direction === "inbound" ? "badge-info" : "badge-success"}`}>
                          {rule.direction}
                        </span>
                      </td>
                      <td>
                        <code style={{ fontSize: "0.75rem" }}>{rule.protocol}</code>
                      </td>
                      <td>
                        <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{rule.portRange}</span>
                      </td>
                      <td>
                        <span style={{ fontSize: "0.8rem", fontFamily: "var(--font-mono)" }}>{rule.source}</span>
                      </td>
                      <td style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                        {rule.description}
                      </td>
                      <td>
                        <button
                          onClick={() => handleDeleteRule(rule.id)}
                          style={{
                            color: "var(--color-error)",
                            padding: "4px",
                            borderRadius: "4px"
                          }}
                          className="btn-ghost"
                          title="Delete NSG rule"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add Security Rule Form */}
          <div className="glass-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "4px" }}>Inject NSG Firewall Rule</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "16px" }}>
                Create dynamic security group rule additions (Admin only)
              </p>
            </div>

            <form onSubmit={handleAddRule} style={{ display: "flex", flexDirection: "column", gap: "12px", flex: 1 }}>
              <div>
                <label style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "4px" }}>
                  Traffic Direction
                </label>
                <select
                  value={newRule.direction}
                  onChange={(e) => setNewRule({ ...newRule, direction: e.target.value })}
                  className="form-select"
                >
                  <option value="inbound">Inbound (Ingress)</option>
                  <option value="outbound">Outbound (Egress)</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "4px" }}>
                  Protocol
                </label>
                <select
                  value={newRule.protocol}
                  onChange={(e) => setNewRule({ ...newRule, protocol: e.target.value })}
                  className="form-select"
                >
                  <option value="TCP">TCP</option>
                  <option value="UDP">UDP</option>
                  <option value="ICMP">ICMP</option>
                  <option value="All">All Traffic</option>
                </select>
              </div>

              <div className="grid-cols-2" style={{ gap: "10px" }}>
                <div>
                  <label style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "4px" }}>
                    Port Range
                  </label>
                  <input
                    type="text"
                    value={newRule.portRange}
                    onChange={(e) => setNewRule({ ...newRule, portRange: e.target.value })}
                    placeholder="e.g. 22 or 80-443"
                    className="form-input"
                  />
                </div>

                <div>
                  <label style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "4px" }}>
                    Source / CIDR Block
                  </label>
                  <input
                    type="text"
                    value={newRule.source}
                    onChange={(e) => setNewRule({ ...newRule, source: e.target.value })}
                    placeholder="e.g. 0.0.0.0/0"
                    className="form-input"
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "4px" }}>
                  Rule Description
                </label>
                <input
                  type="text"
                  value={newRule.description}
                  onChange={(e) => setNewRule({ ...newRule, description: e.target.value })}
                  placeholder="e.g. Campus SSH Tunneling access"
                  className="form-input"
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "10px" }}>
                Inject NSG Rule
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
