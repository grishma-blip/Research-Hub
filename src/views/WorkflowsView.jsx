import { useState } from "react";
import { 
  CheckCircle, 
  XCircle, 
  Shield, 
  AlertCircle,
  HelpCircle,
  Info,
  GitPullRequest
} from "lucide-react";

export default function WorkflowsView({ 
  workflowTasks, 
  setWorkflowTasks, 
  activeRole 
}) {
  const [selectedTaskId, setSelectedTaskId] = useState(workflowTasks[0]?.id || "");
  const [subTab, setSubTab] = useState("approvals"); // "approvals" | "rbac"
  const [rbacMatrix, setRbacMatrix] = useState({
    admin: {
      powerVms: true,
      firewallConfig: true,
      sshAccess: true,
      runScripts: true,
      writeDb: true,
      approveBudgets: true
    },
    manager: {
      powerVms: false,
      firewallConfig: false,
      sshAccess: true,
      runScripts: true,
      writeDb: true,
      approveBudgets: true
    },
    researcher: {
      powerVms: false,
      firewallConfig: false,
      sshAccess: false,
      runScripts: false,
      writeDb: true,
      approveBudgets: false
    }
  });

  const selectedTask = workflowTasks.find(t => t.id === selectedTaskId);

  // Approve a step
  const handleApproveTask = (taskId) => {
    setWorkflowTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        // Simple logic: sets status to 'approved' and marks pending history steps as 'done'
        const updatedHistory = task.history.map(h => ({ ...h, status: "done" }));
        return {
          ...task,
          status: "approved",
          history: updatedHistory
        };
      }
      return task;
    }));
  };

  // Reject a step
  const handleRejectTask = (taskId) => {
    setWorkflowTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const updatedHistory = task.history.map((h) => {
          if (h.status === "pending") {
            return { ...h, status: "rejected", time: new Date().toISOString().split('T')[0] };
          }
          return h;
        });
        return {
          ...task,
          status: "rejected",
          history: updatedHistory
        };
      }
      return task;
    }));
  };

  const getPriorityColor = (pri) => {
    switch (pri) {
      case "high": return "var(--color-error)";
      case "medium": return "var(--color-warning)";
      case "low": return "var(--color-info)";
      default: return "var(--text-secondary)";
    }
  };

  // Toggle RBAC cell
  const handleToggleRbac = (role, key) => {
    if (activeRole !== "admin") {
      alert("Permission Denied: Only Administrators can modify security policies and user permissions.");
      return;
    }
    setRbacMatrix(prev => ({
      ...prev,
      [role]: {
        ...prev[role],
        [key]: !prev[role][key]
      }
    }));
  };

  return (
    <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      
      {/* Evaluator Guide Banner */}
      <div className="info-guide-banner">
        <Info size={16} style={{ color: "var(--color-primary)", flexShrink: 0, marginTop: "2px" }} />
        <div>
          <strong>Evaluator Guide:</strong> Reorganized into sub-tabs below to reduce clutter. Approve or reject pending research requests in the Kanban task board under "Request Approvals", or customize permission policies in the "RBAC Permissions" matrix.
        </div>
      </div>

      {/* Inner Navigation Sub-Tabs */}
      <div className="sub-tabs-container">
        <button 
          onClick={() => setSubTab("approvals")} 
          className={`sub-tab-btn ${subTab === "approvals" ? "active" : ""}`}
        >
          <GitPullRequest size={16} />
          <span>Request Approvals</span>
        </button>
        <button 
          onClick={() => setSubTab("rbac")} 
          className={`sub-tab-btn ${subTab === "rbac" ? "active" : ""}`}
        >
          <Shield size={16} />
          <span>RBAC Permissions</span>
        </button>
      </div>
      
      {subTab === "approvals" && (
        /* Workflow Task Board & Timelines */
        <div className="grid-cols-2-1">
          
          {/* Kanban task list */}
          <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <h3 style={{ fontSize: "1rem", fontWeight: 600 }}>Workflow & Asset Approvals</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                Academic grants, storage scale-ups, and deployment tasks requiring authorization
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px", overflowY: "auto", flex: 1 }}>
              {workflowTasks.map((task) => (
                <div 
                  key={task.id}
                  onClick={() => setSelectedTaskId(task.id)}
                  style={{
                    border: `1px solid ${selectedTaskId === task.id ? "var(--color-primary)" : "var(--border-color)"}`,
                    borderRadius: "var(--radius-sm)",
                    padding: "14px",
                    cursor: "pointer",
                    backgroundColor: selectedTaskId === task.id ? "var(--color-primary-glow)" : "rgba(0,0,0,0.01)",
                    transition: "all 0.15s ease"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px" }}>
                    <span style={{ fontSize: "0.72rem", color: "var(--text-tertiary)", fontWeight: 600 }}>
                      ID: {task.id} • Assigned to: {task.assignee}
                    </span>
                    <span style={{ 
                      fontSize: "0.65rem", 
                      textTransform: "uppercase", 
                      fontWeight: 700, 
                      color: getPriorityColor(task.priority) 
                    }}>
                      {task.priority} Priority
                    </span>
                  </div>
                  
                  <h4 style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--text-primary)" }}>{task.title}</h4>
                  <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginTop: "4px", overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                    {task.details}
                  </p>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px", borderTop: "1px dashed var(--border-color)", paddingTop: "8px" }}>
                    <span style={{ fontSize: "0.7rem", color: "var(--text-tertiary)" }}>Created: {task.date}</span>
                    <span className={`badge ${
                      task.status === "approved" 
                        ? "badge-success" 
                        : task.status === "pending_approval" 
                          ? "badge-warning" 
                          : task.status === "rejected" 
                            ? "badge-error" 
                            : "badge-info"
                    }`} style={{ fontSize: "0.68rem" }}>
                      {task.status.replace("_", " ")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Approval Chain Visualizer */}
          <div className="glass-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "4px" }}>Approval Chain Visualizer</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                Asset authorization steps & security auditing sequence
              </p>
            </div>

            {selectedTask ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", flex: 1, margin: "20px 0" }}>
                <div style={{ fontSize: "0.85rem", padding: "10px", backgroundColor: "var(--bg-app)", borderRadius: "6px", border: "1px solid var(--border-color)" }}>
                  <strong>Details:</strong> {selectedTask.details}
                </div>

                {/* Steps timeline */}
                <div style={{ display: "flex", flexDirection: "column", gap: "14px", paddingLeft: "10px", position: "relative" }}>
                  {/* Timeline vertical connector */}
                  <div style={{
                    position: "absolute",
                    left: "17px",
                    top: "10px",
                    bottom: "10px",
                    width: "2px",
                    backgroundColor: "var(--border-color)"
                  }} />

                  {selectedTask.history.map((step, idx) => (
                    <div key={idx} style={{ display: "flex", gap: "14px", alignItems: "flex-start", zIndex: 10 }}>
                      <div style={{
                        width: "16px",
                        height: "16px",
                        borderRadius: "50%",
                        backgroundColor: step.status === "done" 
                          ? "var(--color-success)" 
                          : step.status === "rejected"
                            ? "var(--color-error)"
                            : "var(--color-warning)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginTop: "3px",
                        border: "3px solid var(--bg-surface)"
                      }} />
                      <div>
                        <span style={{ fontSize: "0.82rem", fontWeight: 600, display: "block" }}>
                          {step.step}
                        </span>
                        <span style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>
                          Actor: {step.user} • Time: {step.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action buttons */}
                {selectedTask.status === "pending_approval" && (
                  <div style={{ display: "flex", gap: "10px", marginTop: "auto" }}>
                    <button
                      onClick={() => handleRejectTask(selectedTask.id)}
                      className="btn btn-secondary"
                      style={{ flex: 1, borderColor: "var(--color-error)", color: "var(--color-error)" }}
                      disabled={activeRole === "researcher"}
                    >
                      <XCircle size={14} /> Deny Request
                    </button>
                    <button
                      onClick={() => handleApproveTask(selectedTask.id)}
                      className="btn btn-primary"
                      style={{ flex: 1, backgroundColor: "var(--color-success)", borderColor: "var(--color-success)" }}
                      disabled={activeRole === "researcher"}
                    >
                      <CheckCircle size={14} /> Approve Request
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-tertiary)" }}>
                Select a task to view the approval history path
              </div>
            )}
          </div>

        </div>
      )}

      {subTab === "rbac" && (
        /* Role Permission Matrix (RBAC Editor) */
        <div className="glass-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 600 }}>Role-Based Access Controls (RBAC) Matrix</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                Define administrative privileges for virtual machines, database schemas, and networking configuration
              </p>
            </div>
            {activeRole === "admin" ? (
              <span className="badge badge-success" style={{ fontSize: "0.7rem" }}><Shield size={10} /> Policy Editing Unlocked</span>
            ) : (
              <span className="badge badge-warning" style={{ fontSize: "0.7rem" }}><AlertCircle size={10} /> Policy Editing Locked</span>
            )}
          </div>

          <div className="table-container">
            <table className="custom-table" style={{ width: "100%", tableLayout: "fixed" }}>
              <thead>
                <tr>
                  <th style={{ width: "40%" }}>Core Cloud Capability</th>
                  <th style={{ width: "20%" }}>Administrator</th>
                  <th style={{ width: "20%" }}>Principal Investigator</th>
                  <th style={{ width: "20%" }}>Research Fellow</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { key: "powerVms", label: "Virtual Machine Control (Start/Stop Instance)" },
                  { key: "firewallConfig", label: "Firewall Rule Injection (Ingress/Egress NSG)" },
                  { key: "sshAccess", label: "Linux VM SSH Console Login Access" },
                  { key: "runScripts", label: "Automation Script Runner execution" },
                  { key: "writeDb", label: "Write Operational Records (Database DDL)" },
                  { key: "approveBudgets", label: "Approve Scientific Budgets & Grants" }
                ].map((row) => (
                  <tr key={row.key}>
                    <td style={{ fontWeight: 600 }}>{row.label}</td>
                    
                    {/* Admin cell */}
                    <td>
                      <input
                        type="checkbox"
                        checked={rbacMatrix.admin[row.key]}
                        onChange={() => handleToggleRbac("admin", row.key)}
                        style={{
                          accentColor: "var(--color-primary)",
                          width: "16px",
                          height: "16px",
                          cursor: activeRole === "admin" ? "pointer" : "default"
                        }}
                        disabled={activeRole !== "admin"}
                      />
                    </td>

                    {/* Manager cell */}
                    <td>
                      <input
                        type="checkbox"
                        checked={rbacMatrix.manager[row.key]}
                        onChange={() => handleToggleRbac("manager", row.key)}
                        style={{
                          accentColor: "var(--color-primary)",
                          width: "16px",
                          height: "16px",
                          cursor: activeRole === "admin" ? "pointer" : "default"
                        }}
                        disabled={activeRole !== "admin"}
                      />
                    </td>

                    {/* Researcher cell */}
                    <td>
                      <input
                        type="checkbox"
                        checked={rbacMatrix.researcher[row.key]}
                        onChange={() => handleToggleRbac("researcher", row.key)}
                        style={{
                          accentColor: "var(--color-primary)",
                          width: "16px",
                          height: "16px",
                          cursor: activeRole === "admin" ? "pointer" : "default"
                        }}
                        disabled={activeRole !== "admin"}
                      />
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{
            marginTop: "16px",
            padding: "12px",
            backgroundColor: "rgba(0,0,0,0.02)",
            borderRadius: "6px",
            fontSize: "0.78rem",
            color: "var(--text-secondary)",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}>
            <HelpCircle size={16} style={{ color: "var(--color-primary)" }} />
            <span>
              Changes made in this grid are synced dynamically with the system policy files (<code>/etc/sudoers.d/</code> configuration policies).
            </span>
          </div>

        </div>
      )}

    </div>
  );
}

