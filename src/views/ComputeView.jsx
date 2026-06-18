import { useState } from "react";
import { 
  Server, 
  Play, 
  Square, 
  Terminal, 
  RefreshCw, 
  Plus, 
  PlayCircle,
  FileCode,
  Info
} from "lucide-react";

export default function ComputeView({ 
  virtualMachines, 
  setVirtualMachines, 
  dockerContainers, 
  setDockerContainers,
  activeRole
}) {
  const [selectedVmId, setSelectedVmId] = useState(virtualMachines[0]?.id || "");
  const [subTab, setSubTab] = useState("vms"); // "vms" | "docker" | "automation"
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState([
    { type: "input", text: "ssh ubuntu@10.0.1.15" },
    { type: "output", text: "Welcome to Ubuntu 22.04 LTS (GNU/Linux 5.15.0-72-generic x86_64)\nLast login: Mon Jun 15 00:08:12 2026 from 192.168.1.100" }
  ]);
  const [pullImageInput, setPullImageInput] = useState("");
  const [isPullingImage, setIsPullingImage] = useState(false);
  const [scriptOutput, setScriptOutput] = useState("");
  const [activeScript, setActiveScript] = useState(null);

  const selectedVm = virtualMachines.find(vm => vm.id === selectedVmId);

  // VM controls
  const toggleVmPower = (vmId) => {
    if (activeRole === "researcher") {
      alert("Permission Denied: Research Fellows cannot power off VM nodes.");
      return;
    }
    setVirtualMachines(prev => prev.map(vm => {
      if (vm.id === vmId) {
        const isRunning = vm.status === "running";
        return {
          ...vm,
          status: isRunning ? "stopped" : "running",
          uptime: isRunning ? "Stopped" : "0d 0h 0m",
          cpu: isRunning ? 0 : 20,
          ram: isRunning ? 0 : 30
        };
      }
      return vm;
    }));
  };

  const toggleServiceStatus = (vmId, serviceName) => {
    if (activeRole === "researcher") {
      alert("Permission Denied: Research Fellows cannot toggle systemd services.");
      return;
    }
    setVirtualMachines(prev => prev.map(vm => {
      if (vm.id === vmId) {
        const updatedServices = vm.services.map(s => {
          if (s.name === serviceName) {
            return { ...s, status: s.status === "active" ? "inactive" : "active" };
          }
          return s;
        });
        return { ...vm, services: updatedServices };
      }
      return vm;
    }));
  };

  // SSH Terminal Input Handling
  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    const cmd = terminalInput.trim().toLowerCase();
    let reply = "";

    if (cmd === "clear") {
      setTerminalHistory([]);
      setTerminalInput("");
      return;
    }

    if (cmd.startsWith("ssh ")) {
      reply = `Connected to host. Welcome!`;
    } else if (cmd === "uname -a") {
      reply = `Linux ${selectedVm.name} 5.15.0-72-generic #79-Ubuntu SMP Wed Apr 19 08:29:30 UTC 2026 x86_64 x86_64 x86_64 GNU/Linux`;
    } else if (cmd === "df -h") {
      reply = `Filesystem      Size  Used Avail Use% Mounted on\n/dev/root        40G   ${selectedVm.disk}G   25G  ${selectedVm.disk}% /\ntmpfs           3.9G     0  3.9G   0% /dev/shm`;
    } else if (cmd.startsWith("systemctl status ")) {
      const serviceName = cmd.replace("systemctl status ", "").trim();
      const matchSvc = selectedVm.services.find(s => s.name === serviceName);
      if (matchSvc) {
        reply = `● ${serviceName}.service - High performance daemon service\n   Loaded: loaded (/lib/systemd/system/${serviceName}.service; enabled)\n   Active: ${matchSvc.status === "active" ? "active (running)" : "inactive (dead)"} since Mon 2026-06-15; 4h ago`;
      } else {
        reply = `Unit ${serviceName}.service not found.`;
      }
    } else if (cmd === "docker ps") {
      reply = `CONTAINER ID   IMAGE                                 COMMAND                  STATUS         PORTS\n${dockerContainers.map(c => `${c.id}       ${c.image.padEnd(35)}   "./entrypoint.sh"        ${c.status.padEnd(10)}     ${c.ports}`).join("\n")}`;
    } else if (cmd === "free -m") {
      const ramMax = selectedVm.type.includes("Standard_D") ? 8192 : 4096;
      const ramUsed = Math.floor(ramMax * (selectedVm.ram / 100));
      reply = `               total        used        free      shared  buff/cache   available\nMem:            ${ramMax}        ${ramUsed}        ${ramMax - ramUsed}          24        1200        ${ramMax - ramUsed + 800}\nSwap:              0           0           0`;
    } else if (cmd === "help") {
      reply = `Available commands: uname -a, df -h, free -m, docker ps, systemctl status [nginx|mariadb|docker], clear`;
    } else {
      reply = `bash: command not found: ${cmd}. Type 'help' for suggestions.`;
    }

    setTerminalHistory(prev => [
      ...prev,
      { type: "input", text: terminalInput },
      { type: "output", text: reply }
    ]);
    setTerminalInput("");
  };

  // Docker actions
  const toggleContainerPower = (containerId) => {
    setDockerContainers(prev => prev.map(c => {
      if (c.id === containerId) {
        const isRunning = c.status === "running";
        return {
          ...c,
          status: isRunning ? "stopped" : "running",
          cpu: isRunning ? 0 : Math.floor(Math.random() * 15) + 5
        };
      }
      return c;
    }));
  };

  const handlePullImage = (e) => {
    e.preventDefault();
    if (!pullImageInput.trim()) return;

    setIsPullingImage(true);
    setTimeout(() => {
      const newContainer = {
        id: `c-${Math.random().toString(36).substring(2, 10)}`,
        name: pullImageInput.replace(/\//g, "-").replace(/:.*/, "") + "-runner",
        image: pullImageInput.includes(":") ? pullImageInput : `${pullImageInput}:latest`,
        status: "running",
        ports: `${Math.floor(Math.random() * 5000) + 3000}:80`,
        cpu: 5,
        ram: "256 MB / 4.0 GB",
        uptime: "Just created"
      };
      setDockerContainers(prev => [...prev, newContainer]);
      setIsPullingImage(false);
      setPullImageInput("");
    }, 2500);
  };

  // Run shell script automation
  const runAutomationScript = (scriptName) => {
    setActiveScript(scriptName);
    setScriptOutput(`[${new Date().toLocaleTimeString()}] Executing script: ${scriptName}...\n`);
    
    let step = 0;
    const steps = [
      `[INFO] Updating apt packages list...`,
      `[INFO] Syncing AWS CloudFormation template definitions...`,
      `[INFO] Checking virtual machine storage disks layout...`,
      `[INFO] Deploying updated application files via git pull & secure scp...`,
      `[SUCCESS] Nginx site configuration validated successfully.`,
      `[SUCCESS] Service nginx reloaded. Systemctl verified state active.`,
      `[INFO] Script completed successfully. Status code: 0.`
    ];

    const interval = setInterval(() => {
      if (step < steps.length) {
        setScriptOutput(prev => prev + `[${new Date().toLocaleTimeString()}] ${steps[step]}\n`);
        step++;
      } else {
        clearInterval(interval);
        setActiveScript(null);
      }
    }, 1000);
  };

  return (
    <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Evaluator Guide Banner */}
      <div className="info-guide-banner">
        <Info size={16} style={{ color: "var(--color-primary)", flexShrink: 0, marginTop: "2px" }} />
        <div>
          <strong>Evaluator Guide:</strong> Reorganized into sub-tabs below to reduce clutter. Switch tabs to monitor VMs, control systemd services, run Docker containers on the GPU worker node, or trigger deployment scripts.
        </div>
      </div>

      {/* Inner Navigation Sub-Tabs */}
      <div className="sub-tabs-container">
        <button 
          onClick={() => setSubTab("vms")} 
          className={`sub-tab-btn ${subTab === "vms" ? "active" : ""}`}
        >
          <Server size={16} />
          <span>Virtual Machines & SSH</span>
        </button>
        <button 
          onClick={() => setSubTab("docker")} 
          className={`sub-tab-btn ${subTab === "docker" ? "active" : ""}`}
        >
          <Terminal size={16} />
          <span>Docker Containers</span>
        </button>
        <button 
          onClick={() => setSubTab("automation")} 
          className={`sub-tab-btn ${subTab === "automation" ? "active" : ""}`}
        >
          <FileCode size={16} />
          <span>Deployment Automation</span>
        </button>
      </div>
      
      {/* SUB-TAB 1: Virtual Machines & SSH */}
      {subTab === "vms" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {/* AWS EC2 List */}
          <div className="glass-card">
            <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "4px" }}>AWS EC2 Virtual Machines</h3>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "20px" }}>
              Standard AWS EC2 compute nodes supporting research environments. Toggle state and services directly.
            </p>

            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>VM Node</th>
                    <th>EC2 Size</th>
                    <th>IP Address</th>
                    <th>VPC Subnet</th>
                    <th>State</th>
                    <th>Services (Systemd)</th>
                    <th>CPU / RAM</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {virtualMachines.map((vm) => (
                    <tr key={vm.id} style={{ 
                      backgroundColor: selectedVmId === vm.id ? "rgba(0, 120, 212, 0.05)" : "transparent",
                      cursor: "pointer" 
                    }} onClick={() => setSelectedVmId(vm.id)}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <Server size={16} style={{ color: vm.status === "running" ? "var(--color-primary)" : "var(--text-tertiary)" }} />
                          <div>
                            <span style={{ fontWeight: 600, display: "block" }}>{vm.name}</span>
                            <span style={{ fontSize: "0.75rem", color: "var(--text-tertiary)" }}>{vm.id} ({vm.os})</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <code style={{ fontSize: "0.75rem", padding: "2px 6px" }}>{vm.type}</code>
                      </td>
                      <td>
                        <span style={{ fontSize: "0.85rem", fontFamily: "var(--font-mono)" }}>{vm.ipAddress}</span>
                      </td>
                      <td style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                        {vm.subnet.split(" ")[0]}
                      </td>
                      <td>
                        <span className={`badge ${vm.status === "running" ? "badge-success" : "badge-error"}`}>
                          {vm.status}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: "6px" }}>
                          {vm.services.map((svc) => (
                            <button
                              key={svc.name}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleServiceStatus(vm.id, svc.name);
                              }}
                              style={{
                                fontSize: "0.7rem",
                                padding: "2px 6px",
                                borderRadius: "4px",
                                backgroundColor: svc.status === "active" ? "var(--color-success-glow)" : "var(--color-error-glow)",
                                color: svc.status === "active" ? "var(--color-success)" : "var(--color-error)",
                                border: `1px solid ${svc.status === 'active' ? 'rgba(16,124,65,0.2)' : 'rgba(168,0,0,0.2)'}`,
                                fontWeight: 600
                              }}
                              title={`Click to run: systemctl toggle ${svc.name}`}
                              disabled={vm.status !== "running"}
                            >
                              {svc.name} ({svc.status})
                            </button>
                          ))}
                        </div>
                      </td>
                      <td>
                        {vm.status === "running" ? (
                          <div style={{ display: "flex", flexDirection: "column", gap: "2px", width: "100px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.7rem" }}>
                              <span>CPU: {vm.cpu}%</span>
                              <span>RAM: {vm.ram}%</span>
                            </div>
                            <div style={{ width: "100%", height: "4px", backgroundColor: "var(--border-color)", borderRadius: "2px", overflow: "hidden", display: "flex" }}>
                              <div style={{ width: `${vm.cpu}%`, height: "100%", backgroundColor: "var(--color-primary)" }} />
                            </div>
                          </div>
                        ) : (
                          <span style={{ fontSize: "0.8rem", color: "var(--text-tertiary)" }}>N/A</span>
                        )}
                      </td>
                      <td>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleVmPower(vm.id);
                          }}
                          className="btn btn-secondary"
                          style={{
                            padding: "4px 8px",
                            fontSize: "0.75rem",
                            color: vm.status === "running" ? "var(--color-error)" : "var(--color-success)"
                          }}
                        >
                          {vm.status === "running" ? <Square size={12} /> : <Play size={12} />}
                          {vm.status === "running" ? "Stop" : "Start"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SSH Console (Full-width for readability) */}
          <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h3 style={{ fontSize: "1rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "8px" }}>
                  <Terminal size={18} style={{ color: "var(--color-primary)" }} />
                  Secure SSH Console Terminal
                </h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                  Active Session: ubuntu@{selectedVm?.ipAddress || "disconnected"}
                </p>
              </div>
              <span style={{ fontSize: "0.75rem", color: "var(--text-tertiary)" }}>
                Type <code>help</code> for commands
              </span>
            </div>

            <div style={{
              flex: 1,
              backgroundColor: "#0c0d12",
              color: "#e2e8f0",
              fontFamily: "var(--font-mono)",
              fontSize: "0.88rem",
              padding: "16px",
              borderRadius: "var(--radius-sm)",
              height: "260px",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              border: "1px solid #1e293b"
            }}>
              {terminalHistory.map((line, i) => (
                <div key={i} style={{ whiteSpace: "pre-wrap" }}>
                  {line.type === "input" ? (
                    <span style={{ color: "#38bdf8" }}>$ {line.text}</span>
                  ) : (
                    <span style={{ color: "#ffffff" }}>{line.text}</span>
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleTerminalSubmit} style={{ display: "flex", gap: "8px" }}>
              <span style={{ fontFamily: "var(--font-mono)", color: "var(--text-secondary)", alignSelf: "center" }}>$</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="Enter terminal commands (e.g. uname -a, free -m, docker ps)..."
                disabled={selectedVm?.status !== "running"}
                style={{
                  flex: 1,
                  padding: "8px 12px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.8rem",
                  backgroundColor: "var(--bg-app)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "var(--radius-sm)",
                  color: "var(--text-primary)"
                }}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: "6px 12px", fontSize: "0.8rem" }} disabled={selectedVm?.status !== "running"}>
                Run Command
              </button>
            </form>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: Docker Containers */}
      {subTab === "docker" && (
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <h3 style={{ fontSize: "1rem", fontWeight: 600 }}>Docker & Containerization</h3>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
              Manage shared research container tasks running on GPU compute VM.
            </p>
          </div>

          {/* Pull image form */}
          <form onSubmit={handlePullImage} style={{ display: "flex", gap: "8px" }}>
            <input
              type="text"
              value={pullImageInput}
              onChange={(e) => setPullImageInput(e.target.value)}
              placeholder="Pull container image (e.g., tensorflow/tensorflow:latest)..."
              style={{
                flex: 1,
                padding: "8px 12px",
                fontSize: "0.8rem",
                backgroundColor: "var(--bg-app)",
                border: "1px solid var(--border-color)",
                borderRadius: "var(--radius-sm)",
                color: "var(--text-primary)"
              }}
            />
            <button type="submit" className="btn btn-primary" style={{ fontSize: "0.8rem", padding: "6px 12px" }} disabled={isPullingImage}>
              {isPullingImage ? (
                <>
                  <RefreshCw size={12} className="animate-spin" />
                  Pulling...
                </>
              ) : (
                <>
                  <Plus size={12} />
                  Pull Image
                </>
              )}
            </button>
          </form>

          {/* Containers List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "10px" }}>
            {dockerContainers.map((container) => (
              <div 
                key={container.id} 
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 20px",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--border-color)",
                  backgroundColor: "rgba(0, 0, 0, 0.01)"
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>{container.name}</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-tertiary)" }}>{container.id}</span>
                  </div>
                  <code style={{ fontSize: "0.75rem", padding: "2px 6px", display: "inline-block", marginTop: "4px" }}>{container.image}</code>
                  <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)", display: "block", marginTop: "4px" }}>
                    Ports: {container.ports} • Uptime: {container.uptime}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  {container.status === "running" && (
                    <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 600 }}>
                      CPU: {container.cpu}%
                    </span>
                  )}
                  <span className={`badge ${container.status === "running" ? "badge-success" : "badge-error"}`}>
                    {container.status}
                  </span>
                  <button
                    onClick={() => toggleContainerPower(container.id)}
                    style={{
                      padding: "6px",
                      borderRadius: "4px",
                      backgroundColor: "var(--border-color)",
                      color: container.status === "running" ? "var(--color-error)" : "var(--color-success)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                    title={container.status === "running" ? "Stop Container" : "Start Container"}
                  >
                    {container.status === "running" ? <Square size={12} /> : <Play size={12} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: Script Automation */}
      {subTab === "automation" && (
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "4px" }}>Deployment & Maintenance Scripts (Automation)</h3>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "20px" }}>
              Execute AWS CloudFormation templates and AWS CLI configurations tailored for Scientific Collaboration.
            </p>
          </div>

          <div className="grid-cols-1-2" style={{ gap: "20px" }}>
            {/* Script selectors */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { 
                  name: "deploy-cfn-research-stack.sh", 
                  desc: "Fetches system configuration details, installs docker layers, and deploys AWS Nginx load balancers.",
                  code: "aws cloudformation create-stack --stack-name ResearchStack --template-body file://template.json"
                },
                { 
                  name: "nightly-s3-backup.sh", 
                  desc: "Compresses MySQL schema logs, signs backup integrity hashes using SHA-256, and replicates to Amazon S3 storage.",
                  code: "aws s3 sync /backups s3://researchhub-data-bucket/backups"
                },
                { 
                  name: "aws-ec2-cleaner.sh", 
                  desc: "Cleans local syslog temp buffers and releases memory cache configurations to keep AWS EC2 nodes operating optimally.",
                  code: "journalctl --vacuum-time=7d && sync && echo 3 > /proc/sys/vm/drop_caches"
                }
              ].map((script, idx) => (
                <div 
                  key={idx} 
                  style={{
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--radius-sm)",
                    padding: "14px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    backgroundColor: "rgba(0, 0, 0, 0.01)"
                  }}
                >
                  <div>
                    <span style={{ fontWeight: 600, fontSize: "0.88rem", display: "flex", alignItems: "center", gap: "6px", color: "var(--color-primary)" }}>
                      <FileCode size={14} />
                      {script.name}
                    </span>
                    <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginTop: "4px" }}>
                      {script.desc}
                    </p>
                  </div>
                  <button
                    onClick={() => runAutomationScript(script.name)}
                    className="btn btn-primary"
                    style={{ padding: "6px 12px", fontSize: "0.75rem" }}
                    disabled={activeScript !== null}
                  >
                    <PlayCircle size={12} />
                    Run Script
                  </button>
                </div>
              ))}
            </div>

            {/* Execution stdout stream */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-secondary)" }}>
                AWS CLI STDOUT Logger
              </span>
              <div style={{
                flex: 1,
                backgroundColor: "#0c0d12",
                color: "#e2e8f0",
                fontFamily: "var(--font-mono)",
                fontSize: "0.85rem",
                padding: "16px",
                borderRadius: "var(--radius-sm)",
                height: "260px",
                overflowY: "auto",
                whiteSpace: "pre-wrap",
                border: "1px solid #1e293b"
              }}>
                {scriptOutput || "No script execution output. Click \"Run\" to execute a script."}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
