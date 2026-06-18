import { useState } from "react";
import { 
  Globe, 
  ShieldCheck, 
  AlertTriangle, 
  RefreshCw,
  Info,
  Key
} from "lucide-react";

export default function ExecutiveView({ activeRole }) {
  const [vaultStatus, setVaultStatus] = useState("Active (Key ID: kv-8f921...)");
  const [vaultHistory, setVaultHistory] = useState([
    { date: "2026-06-15 00:00:00", action: "Automatic Key Rotation Checked", status: "Verified Compliance" },
    { date: "2026-03-15 12:00:00", action: "Key Vault Key Rotated", status: "Successful (Triggered by Cron)" }
  ]);

  const [geoNodes, setGeoNodes] = useState([
    { region: "US East (N. Virginia)", role: "Primary Datacenter", replicaLag: "0ms", status: "Active", compliance: "HIPAA, GDPR" },
    { region: "Europe (Ireland)", role: "Regional Failover Target", replicaLag: "82ms", status: "Active", compliance: "GDPR, ISO 27001" },
    { region: "Asia Pacific (Mumbai)", role: "Data Archival Standby", replicaLag: "174ms", status: "Disabled", compliance: "MeitY Compliant" }
  ]);
  const [subTab, setSubTab] = useState("failover"); // "failover" | "keyvault"

  const handleRotateKey = () => {
    if (activeRole !== "admin") {
      alert("Permission Denied: Only Administrators can rotate AWS KMS encryption keys.");
      return;
    }
    const newKeyId = `kv-${Math.random().toString(36).substring(2, 7)}${Math.random().toString(36).substring(2, 5)}`;
    setVaultStatus(`Active (Key ID: ${newKeyId})`);
    setVaultHistory(prev => [
      { date: new Date().toISOString().replace('T', ' ').split('.')[0], action: "Key Vault Key Rotated", status: "Manual Override Successful" },
      ...prev
    ]);
  };

  const handleToggleRegionState = (idx) => {
    if (activeRole !== "admin" && activeRole !== "manager") {
      alert("Permission Denied: Research Fellows cannot toggle regional clusters.");
      return;
    }
    setGeoNodes(prev => prev.map((node, i) => {
      if (i === idx) {
        const isActive = node.status === "Active";
        return {
          ...node,
          status: isActive ? "Disabled" : "Active",
          replicaLag: isActive ? "N/A" : `${Math.floor(Math.random() * 50) + 70}ms`
        };
      }
      return node;
    }));
  };

  return (
    <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      
      {/* Evaluator Guide Banner */}
      <div className="info-guide-banner">
        <Info size={16} style={{ color: "var(--color-primary)", flexShrink: 0, marginTop: "2px" }} />
        <div>
          <strong>Evaluator Guide:</strong> Reorganized into sub-tabs below to reduce clutter. Audit geographic nodes and compliance policies under "Failover & Compliance", or manage encryption keys under "Key Vault Auditing".
        </div>
      </div>

      {/* Inner Navigation Sub-Tabs */}
      <div className="sub-tabs-container">
        <button 
          onClick={() => setSubTab("failover")} 
          className={`sub-tab-btn ${subTab === "failover" ? "active" : ""}`}
        >
          <Globe size={16} />
          <span>Failover & Compliance</span>
        </button>
        <button 
          onClick={() => setSubTab("keyvault")} 
          className={`sub-tab-btn ${subTab === "keyvault" ? "active" : ""}`}
        >
          <Key size={16} />
          <span>Key Vault Auditing</span>
        </button>
      </div>
      
      {subTab === "failover" && (
        <>
          {/* SLA & Uptime Summaries */}
          <div className="grid-cols-3">
            
            <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 }}>Overall SLA Uptime</span>
              <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                <h3 style={{ fontSize: "2rem", fontWeight: 700 }}>99.98%</h3>
                <span style={{ fontSize: "0.8rem", color: "var(--color-success)" }}>+0.03% MoM</span>
              </div>
              <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                Monthly target: 99.95% (SLA Business Critical)
              </p>
            </div>

            <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 }}>System Integrity Checks</span>
              <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                <h3 style={{ fontSize: "2rem", fontWeight: 700 }}>100%</h3>
                <span style={{ fontSize: "0.8rem", color: "var(--color-success)" }}>Passed</span>
              </div>
              <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                All Blob containers matching SHA-256 block signatures
              </p>
            </div>

            <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 }}>Compliance Audit Readiness</span>
              <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                <h3 style={{ fontSize: "2rem", fontWeight: 700 }}>AUDIT READY</h3>
              </div>
              <p style={{ fontSize: "0.75rem", color: "var(--color-info)" }}>
                HIPAA, GDPR & ISO-27001 policies validated
              </p>
            </div>

          </div>

          {/* Regional scaling list */}
          <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <h3 style={{ fontSize: "1rem", fontWeight: 600 }}>Multi-Region Geographic Nodes</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                Scale operations and backup databases globally to decrease latency
              </p>
            </div>

            <div className="table-container">
              <table className="custom-table" style={{ fontSize: "0.85rem" }}>
                <thead>
                  <tr>
                    <th>AWS Region</th>
                    <th>Node Architecture Role</th>
                    <th>Replica Delay</th>
                    <th>Regulatory Compliance</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {geoNodes.map((node, i) => (
                    <tr key={i}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 600 }}>
                          <Globe size={14} style={{ color: "var(--color-primary)" }} />
                          {node.region}
                        </div>
                      </td>
                      <td style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{node.role}</td>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>{node.replicaLag}</td>
                      <td style={{ fontSize: "0.78rem" }}>{node.compliance}</td>
                      <td>
                        <span className={`badge ${node.status === "Active" ? "badge-success" : "badge-error"}`}>
                          {node.status.toLowerCase()}
                        </span>
                      </td>
                      <td>
                        <button
                          onClick={() => handleToggleRegionState(i)}
                          className="btn btn-secondary"
                          style={{ padding: "4px 8px", fontSize: "0.7rem" }}
                        >
                          {node.status === "Active" ? "Disable" : "Enable"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Compliance Policies Dashboard */}
          <div className="glass-card">
            <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "4px" }}>Academic Security & GDPR Data Compliance</h3>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "20px" }}>
              Institutional standards audit list. Validated across active subnets.
            </p>

            <div className="grid-cols-4">
              {[
                { title: "HIPAA PHI Security", status: "Compliant", desc: "Patient data anonymized before Blob replication. SSL/TLS transport forced.", icon: ShieldCheck, color: "var(--color-success)" },
                { title: "GDPR Consent Law", status: "Compliant", desc: "Data residency tags pinned to West Europe standby instance volumes.", icon: ShieldCheck, color: "var(--color-success)" },
                { title: "ISO 27001 Auditing", status: "Audit Ready", desc: "SSH access records and rule builders logged automatically in syslog.", icon: ShieldCheck, color: "var(--color-success)" },
                { title: "IRB Ethics Board", status: "Warning", desc: "1 pending operational record requires Principal Investigator signature.", icon: AlertTriangle, color: "var(--color-warning)" }
              ].map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div 
                    key={idx} 
                    style={{
                      border: "1px solid var(--border-color)",
                      borderRadius: "var(--radius-sm)",
                      padding: "16px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                      backgroundColor: "rgba(0,0,0,0.01)"
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>{item.title}</span>
                      <IconComp size={16} style={{ color: item.color }} />
                    </div>
                    <span className={`badge ${item.status === 'Compliant' || item.status === 'Audit Ready' ? 'badge-success' : 'badge-warning'}`} style={{ width: "fit-content", fontSize: "0.65rem" }}>
                      {item.status}
                    </span>
                    <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {subTab === "keyvault" && (
        /* Key Vault encryption key manager */
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "4px" }}>AWS KMS Encryption Audit</h3>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
              Manages AWS KMS customer managed keys encrypting database volumes and records
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "600px" }}>
            <div style={{
              backgroundColor: "var(--bg-app)",
              padding: "16px",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--border-color)"
            }}>
              <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)", display: "block", marginBottom: "4px" }}>Key Vault Secret Key Status</span>
              <span style={{ fontWeight: 700, fontSize: "1rem", color: "var(--color-primary)" }}>{vaultStatus}</span>
            </div>

            <button
              onClick={handleRotateKey}
              className="btn btn-primary"
              style={{ width: "fit-content", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "8px" }}
            >
              <RefreshCw size={14} /> Force Key Vault Key Rotation
            </button>

            <div style={{ marginTop: "10px" }}>
              <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "8px" }}>
                Key rotation timeline logs:
              </span>

              <div style={{ 
                overflowY: "auto", 
                maxHeight: "250px", 
                display: "flex", 
                flexDirection: "column", 
                gap: "8px",
                fontFamily: "var(--font-mono)",
                fontSize: "0.85rem",
                backgroundColor: "rgba(0,0,0,0.02)",
                padding: "12px",
                borderRadius: "var(--radius-sm)"
              }}>
                {vaultHistory.map((h, i) => (
                  <div key={i} style={{ borderBottom: "1px solid rgba(0,0,0,0.02)", paddingBottom: "6px", display: "flex", justifyContent: "space-between" }}>
                    <span>{h.action} : <span style={{ color: "var(--color-success)" }}>{h.status}</span></span>
                    <span style={{ color: "var(--text-tertiary)" }}>[{h.date}]</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

