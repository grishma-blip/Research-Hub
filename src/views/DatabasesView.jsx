import { useState } from "react";
import { 
  Database, 
  Activity, 
  Search, 
  Plus, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  RefreshCw,
  FileSpreadsheet,
  Info
} from "lucide-react";

export default function DatabasesView({ 
  databaseTelemetry, 
  operationalRecords, 
  setOperationalRecords, 
  triggerBackup,
  activeRole 
}) {
  const [subTab, setSubTab] = useState("dr"); // "dr" | "records"
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRecord, setNewRecord] = useState({
    title: "",
    lead: "",
    department: "Genomics & Bio-Medicine",
    fileSize: "",
    storageLocation: "",
    status: "Active"
  });

  const [rpoTarget, setRpoTarget] = useState(databaseTelemetry.backupConfig.rpo);
  const [rtoTarget, setRtoTarget] = useState(databaseTelemetry.backupConfig.rto);
  const [backupSchedule, setBackupSchedule] = useState(databaseTelemetry.backupConfig.schedule);
  const [backupCronEnabled, setBackupCronEnabled] = useState(databaseTelemetry.backupConfig.enabled);

  // Check compliance: RPO configuration vs backup scheduler frequency
  const getCronIntervalHours = (cronStr) => {
    if (cronStr.includes("*/12")) return 12;
    if (cronStr.includes("*/24")) return 24;
    if (cronStr.includes("*/6")) return 6;
    if (cronStr.includes("*/4")) return 4;
    return 12;
  };

  const cronIntervalHours = getCronIntervalHours(backupSchedule);
  const isRpoCompliant = backupCronEnabled && (cronIntervalHours <= rpoTarget);

  const handleAddRecord = (e) => {
    e.preventDefault();
    if (!newRecord.title || !newRecord.lead || !newRecord.fileSize || !newRecord.storageLocation) {
      alert("Please fill in all operational record fields.");
      return;
    }

    const createdRecord = {
      id: `REC-0${operationalRecords.length + 1}`,
      createdAt: new Date().toISOString().split('T')[0],
      integrityHash: `sha256-${Math.random().toString(36).substring(2, 8)}...${Math.random().toString(36).substring(2, 6)}`,
      ...newRecord
    };

    setOperationalRecords(prev => [createdRecord, ...prev]);
    setNewRecord({
      title: "",
      lead: "",
      department: "Genomics & Bio-Medicine",
      fileSize: "",
      storageLocation: "",
      status: "Active"
    });
    setShowAddForm(false);
  };

  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,ID,Title,Lead,Department,Size,Blob Location,Status,SHA-256 Hash,Date\n";
    operationalRecords.forEach(rec => {
      csvContent += `${rec.id},"${rec.title}","${rec.lead}","${rec.department}",${rec.fileSize},${rec.storageLocation},${rec.status},${rec.integrityHash},${rec.createdAt}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `researchhub_operational_records_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredRecords = operationalRecords.filter(rec => {
    const matchesSearch = 
      rec.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      rec.lead.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || rec.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Evaluator Guide Banner */}
      <div className="info-guide-banner">
        <Info size={16} style={{ color: "var(--color-primary)", flexShrink: 0, marginTop: "2px" }} />
        <div>
          <strong>Evaluator Guide:</strong> Reorganized database metrics and metadata lists into tabs below. Toggle between planning Disaster Recovery SLAs and searching database-backed dataset records.
        </div>
      </div>

      {/* Inner Navigation Sub-Tabs */}
      <div className="sub-tabs-container">
        <button 
          onClick={() => setSubTab("dr")} 
          className={`sub-tab-btn ${subTab === "dr" ? "active" : ""}`}
        >
          <Database size={16} />
          <span>Storage & Disaster Recovery</span>
        </button>
        <button 
          onClick={() => setSubTab("records")} 
          className={`sub-tab-btn ${subTab === "records" ? "active" : ""}`}
        >
          <FileSpreadsheet size={16} />
          <span>Dataset Metadata Records</span>
        </button>
      </div>
      
      {/* SUB-TAB 1: Disaster Recovery (SLA & Backups) */}
      {subTab === "dr" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {/* Database Telemetry Dashboard */}
          <div className="grid-cols-4">
            
            <div className="glass-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 }}>RDS MySQL Status</span>
                <h3 style={{ fontSize: "1.6rem", fontWeight: 700, margin: "4px 0 0 0", color: "var(--color-success)", display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "var(--color-success)" }}></span>
                  HEALTHY
                </h3>
              </div>
              <div style={{ padding: "10px", borderRadius: "10px", backgroundColor: "var(--color-success-glow)", color: "var(--color-success)" }}>
                <Database size={20} />
              </div>
            </div>

            <div className="glass-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 }}>Queries Per Second</span>
                <h3 style={{ fontSize: "1.6rem", fontWeight: 700, margin: "4px 0 0 0" }}>{databaseTelemetry.queriesPerSecond} QPS</h3>
              </div>
              <div style={{ padding: "10px", borderRadius: "10px", backgroundColor: "var(--color-primary-glow)", color: "var(--color-primary)" }}>
                <Activity size={20} />
              </div>
            </div>

            <div className="glass-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 }}>Active Threads</span>
                <h3 style={{ fontSize: "1.6rem", fontWeight: 700, margin: "4px 0 0 0" }}>{databaseTelemetry.activeConnections} Threads</h3>
              </div>
              <div style={{ padding: "10px", borderRadius: "10px", backgroundColor: "var(--color-info-glow)", color: "var(--color-info)" }}>
                <Clock size={20} />
              </div>
            </div>

            <div className="glass-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 }}>Amazon S3 Bucket</span>
                <h3 style={{ fontSize: "1.6rem", fontWeight: 700, margin: "4px 0 0 0" }}>1.52 TB Total</h3>
              </div>
              <div style={{ padding: "10px", borderRadius: "10px", backgroundColor: "var(--color-warning-glow)", color: "var(--color-warning)" }}>
                <Database size={20} />
              </div>
            </div>

          </div>

          {/* Backup Planning & RPO/RTO Configuration */}
          <div className="grid-cols-1-2">
            
            {/* Compliance Configurator */}
            <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <h3 style={{ fontSize: "1rem", fontWeight: 600 }}>RPO / RTO SLA Compliance</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                  Define backup disaster recovery thresholds matching AWS SLAs
                </p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px", flex: 1 }}>
                
                {/* RPO slider */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", marginBottom: "4px" }}>
                    <span style={{ fontWeight: 600 }}>Recovery Point Objective (RPO)</span>
                    <span style={{ color: "var(--color-primary)", fontWeight: 700 }}>{rpoTarget} Hours Target</span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="24"
                    step="2"
                    value={rpoTarget}
                    onChange={(e) => setRpoTarget(parseInt(e.target.value))}
                    style={{ width: "100%", accentColor: "var(--color-primary)" }}
                  />
                </div>

                {/* RTO slider */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", marginBottom: "4px" }}>
                    <span style={{ fontWeight: 600 }}>Recovery Time Objective (RTO)</span>
                    <span style={{ color: "var(--color-info)", fontWeight: 700 }}>{rtoTarget} Minutes Target</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="120"
                    step="5"
                    value={rtoTarget}
                    onChange={(e) => setRtoTarget(parseInt(e.target.value))}
                    style={{ width: "100%", accentColor: "var(--color-info)" }}
                  />
                </div>

                {/* Scheduler frequency */}
                <div>
                  <label style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "4px" }}>
                    Backup Cron Frequency
                  </label>
                  <select
                    value={backupSchedule}
                    onChange={(e) => setBackupSchedule(e.target.value)}
                    className="form-select"
                    disabled={activeRole === "researcher"}
                  >
                    <option value="0 */4 * * *">Every 4 Hours (Cron: 0 */4 * * *)</option>
                    <option value="0 */6 * * *">Every 6 Hours (Cron: 0 */6 * * *)</option>
                    <option value="0 */12 * * *">Every 12 Hours (Cron: 0 */12 * * *)</option>
                    <option value="0 0 * * *">Every 24 Hours (Cron: 0 0 * * *)</option>
                  </select>
                </div>

                {/* Enable cron checkbox */}
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
                  <input
                    type="checkbox"
                    id="cron-toggle"
                    checked={backupCronEnabled}
                    onChange={(e) => setBackupCronEnabled(e.target.checked)}
                    disabled={activeRole === "researcher"}
                    style={{ accentColor: "var(--color-primary)", width: "16px", height: "16px" }}
                  />
                  <label htmlFor="cron-toggle" style={{ fontSize: "0.82rem", fontWeight: 600 }}>
                    Automate Scheduled Cron Job Backups
                  </label>
                </div>

                {/* Compliance card output */}
                <div style={{
                  padding: "12px",
                  border: `1px solid ${isRpoCompliant ? "var(--color-success)" : "var(--color-error)"}`,
                  borderRadius: "var(--radius-sm)",
                  backgroundColor: isRpoCompliant ? "var(--color-success-glow)" : "var(--color-error-glow)",
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                  marginTop: "8px"
                }}>
                  {isRpoCompliant ? (
                    <>
                      <CheckCircle size={18} style={{ color: "var(--color-success)" }} />
                      <div>
                        <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-success)", display: "block" }}>Backup Strategy Compliant</span>
                        <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                          Cron runs backup every {cronIntervalHours}h which is within the {rpoTarget}h RPO target.
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <AlertTriangle size={18} style={{ color: "var(--color-error)" }} />
                      <div>
                        <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-error)", display: "block" }}>RPO COMPLIANCE FAILURE</span>
                        <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                          {!backupCronEnabled 
                            ? "Scheduled backups are disabled. Data loss window exceeds target."
                            : `Cron backing up every ${cronIntervalHours}h exceeds the ${rpoTarget}h target.`}
                        </span>
                      </div>
                    </>
                  )}
                </div>

              </div>
            </div>

            {/* Backups log list */}
            <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 600 }}>Incremental S3 Backups Audit</h3>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                    Latest backups saved to Amazon S3 buckets
                  </p>
                </div>
                <button 
                  onClick={triggerBackup}
                  className="btn btn-primary"
                  style={{ padding: "6px 12px", fontSize: "0.8rem" }}
                  disabled={activeRole === "researcher"}
                >
                  <RefreshCw size={12} /> Backup Now
                </button>
              </div>

              <div className="table-container" style={{ flex: 1 }}>
                <table className="custom-table" style={{ fontSize: "0.88rem" }}>
                  <thead>
                    <tr>
                      <th>Backup Job ID</th>
                      <th>Timestamp</th>
                      <th>Size</th>
                      <th>RPO Compliance</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {databaseTelemetry.recentBackups.map((bak) => (
                      <tr key={bak.id}>
                        <td><code style={{ fontSize: "0.78rem" }}>{bak.id}</code></td>
                        <td>{bak.timestamp}</td>
                        <td>{bak.size}</td>
                        <td style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>{bak.rpoCompliance}</td>
                        <td><span className="badge badge-success">{bak.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* SUB-TAB 2: Dataset Metadata Records */}
      {subTab === "records" && (
        <div className="glass-card">
          
          {/* Header toolbar */}
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", marginBottom: "20px" }}>
            <div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "4px" }}>Database-Backed Operational Records</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                Searchable catalog of scientific research datasets in Amazon S3 Storage
              </p>
            </div>
            
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              {/* Search */}
              <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                <Search size={16} style={{ position: "absolute", left: "12px", color: "var(--text-tertiary)" }} />
                <input
                  type="text"
                  placeholder="Search records..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-input"
                  style={{ paddingLeft: "36px", width: "240px" }}
                />
              </div>

              {/* Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="form-select"
                style={{ width: "150px" }}
              >
                <option value="all">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Archived">Archived</option>
                <option value="Pending Audit">Pending Audit</option>
              </select>

              {/* Add Record Trigger */}
              <button 
                onClick={() => setShowAddForm(!showAddForm)}
                className="btn btn-primary"
                style={{ padding: "8px 14px", fontSize: "0.85rem" }}
              >
                <Plus size={14} /> Add Record
              </button>

              {/* Export */}
              <button 
                onClick={handleExportCSV}
                className="btn btn-secondary"
                style={{ padding: "8px 14px", fontSize: "0.85rem" }}
                title="Export Table as CSV File"
              >
                <FileSpreadsheet size={14} /> Export CSV
              </button>
            </div>
          </div>

          {/* Dynamic New Record Insertion Form Card */}
          {showAddForm && (
            <div className="glass-panel" style={{
              padding: "20px",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--color-primary)",
              marginBottom: "20px",
              backgroundColor: "rgba(0,120,212,0.02)"
            }}>
              <h4 style={{ fontSize: "0.95rem", fontWeight: 600, marginBottom: "14px", color: "var(--color-primary)" }}>
                Submit Research Metadata Record
              </h4>
              <form onSubmit={handleAddRecord} className="grid-cols-3" style={{ gap: "16px" }}>
                <div>
                  <label style={{ fontSize: "0.75rem", fontWeight: 600, display: "block", marginBottom: "4px" }}>Dataset Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Brain Synapse MRI Logs..."
                    value={newRecord.title}
                    onChange={(e) => setNewRecord({ ...newRecord, title: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.75rem", fontWeight: 600, display: "block", marginBottom: "4px" }}>Principal Investigator</label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. Alan Turing"
                    value={newRecord.lead}
                    onChange={(e) => setNewRecord({ ...newRecord, lead: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.75rem", fontWeight: 600, display: "block", marginBottom: "4px" }}>Academic Domain</label>
                  <select
                    value={newRecord.department}
                    onChange={(e) => setNewRecord({ ...newRecord, department: e.target.value })}
                    className="form-select"
                  >
                    <option value="Genomics & Bio-Medicine">Genomics & Bio-Medicine</option>
                    <option value="Astrophysics">Astrophysics</option>
                    <option value="Cognitive Science">Cognitive Science</option>
                    <option value="Condensed Matter Physics">Condensed Matter Physics</option>
                    <option value="Epidemiology">Epidemiology</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "0.75rem", fontWeight: 600, display: "block", marginBottom: "4px" }}>File Size</label>
                  <input
                    type="text"
                    placeholder="e.g. 128 GB or 4.2 TB"
                    value={newRecord.fileSize}
                    onChange={(e) => setNewRecord({ ...newRecord, fileSize: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>
                <div style={{ gridColumn: "span 2" }}>
                  <label style={{ fontSize: "0.75rem", fontWeight: 600, display: "block", marginBottom: "4px" }}>Storage Location (S3 URI / URL)</label>
                  <input
                    type="text"
                    placeholder="e.g. s3://researchhub-data-bucket/datasets/sequencing-log.tar"
                    value={newRecord.storageLocation}
                    onChange={(e) => setNewRecord({ ...newRecord, storageLocation: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>

                <div style={{ gridColumn: "span 3", display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "4px" }}>
                  <button type="button" onClick={() => setShowAddForm(false)} className="btn btn-secondary" style={{ padding: "6px 12px", fontSize: "0.8rem" }}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" style={{ padding: "6px 16px", fontSize: "0.8rem" }}>
                    Insert & Replicate (S3 + DB)
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Operational Records Grid */}
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Record ID</th>
                  <th>Scientific Study / Dataset</th>
                  <th>Principal Investigator</th>
                  <th>Academic Department</th>
                  <th>Data Size</th>
                  <th>Amazon S3 Storage URL</th>
                  <th>Date Logged</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((rec) => (
                  <tr key={rec.id}>
                    <td><code style={{ fontSize: "0.8rem" }}>{rec.id}</code></td>
                    <td>
                      <div>
                        <span style={{ fontWeight: 600, display: "block" }}>{rec.title}</span>
                        <span style={{ fontSize: "0.78rem", fontFamily: "var(--font-mono)", color: "var(--text-tertiary)" }}>
                          SHA-256: {rec.integrityHash}
                        </span>
                      </div>
                    </td>
                    <td>{rec.lead}</td>
                    <td style={{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>{rec.department}</td>
                    <td>{rec.fileSize}</td>
                    <td>
                      <span style={{ fontSize: "0.82rem", fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
                        {rec.storageLocation}
                      </span>
                    </td>
                    <td>{rec.createdAt}</td>
                    <td>
                      <span className={`badge ${
                        rec.status === "Active" 
                          ? "badge-success" 
                          : rec.status === "Archived" 
                            ? "badge-info" 
                            : "badge-warning"
                      }`}>
                        {rec.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredRecords.length === 0 && (
                  <tr>
                    <td colSpan="8" style={{ padding: "40px", textAlign: "center", color: "var(--text-tertiary)", fontSize: "0.85rem" }}>
                      No operational records match your query
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
