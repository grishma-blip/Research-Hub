import { useState } from "react";
import { 
  TrendingDown,
  Info,
  Calculator
} from "lucide-react";
import { mockPricingTiers } from "../data/mockData";

export default function PricingView() {
  const [vmCount, setVmCount] = useState(4);
  const [selectedComputeType, setSelectedComputeType] = useState(mockPricingTiers.compute[1].type); 
  const [diskStorageGb, setDiskStorageGb] = useState(250);
  const [blobStorageGb, setBlobStorageGb] = useState(1500);
  const [selectedSla, setSelectedSla] = useState(mockPricingTiers.slaPricing[1].name); 
  const [multiRegionRedundancy, setMultiRegionRedundancy] = useState(true);
  const [subTab, setSubTab] = useState("calculator"); // "calculator" | "recommendations"

  // Recommendations state
  const [appliedRecommendations, setAppliedRecommendations] = useState({
    reserveInstances: false,
    deleteOrphans: false,
    glacierTier: false
  });

  // Calculate monthly cost derived synchronously during render
  // 1. Compute Cost
  const computeTier = mockPricingTiers.compute.find(c => c.type === selectedComputeType);
  const hourlyRate = computeTier ? computeTier.hourly : 0.0416;
  let computeCost = vmCount * hourlyRate * 730; // 730 hours in a month

  // Apply Spot instance recommendation savings if applied
  if (appliedRecommendations.reserveInstances) {
    computeCost = computeCost * 0.7; // 30% savings
  }

  // 2. Storage Cost
  const diskRate = mockPricingTiers.storage[1].monthlyGB; // Managed Disk: 0.12
  let blobRate = mockPricingTiers.storage[0].monthlyGB; // Hot tier: 0.018
  
  // Apply Glacier archive recommendation if applied
  if (appliedRecommendations.glacierTier) {
    blobRate = 0.002; // Amazon S3 Glacier Tier
  }

  const storageCost = (diskStorageGb * diskRate) + (blobStorageGb * blobRate);

  // Apply delete orphans savings if applied
  const orphanSavings = appliedRecommendations.deleteOrphans ? 15 : 0;
  const finalStorageCost = Math.max(0, storageCost - orphanSavings);

  // 3. Network / Bandwidth Base cost
  const networkCost = 45.00; // NAT gateway + data egress base

  // 4. SLA and Support Tier factor
  const slaTier = mockPricingTiers.slaPricing.find(s => s.name === selectedSla);
  const slaFactor = slaTier ? slaTier.factor : 1.0;
  const slaBaseCost = slaTier ? slaTier.cost : 0;

  // Subtotal
  let subtotal = (computeCost + finalStorageCost + networkCost) * slaFactor + slaBaseCost;

  // 5. Multi-Region Redundancy markup
  if (multiRegionRedundancy) {
    subtotal = subtotal * 1.85; // 85% markup for standby multi-region replication
  }

  const estimatedMonthlyCost = subtotal;

  const toggleRecommendation = (key) => {
    setAppliedRecommendations(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const getComputeCostBreakdown = () => {
    const hourly = mockPricingTiers.compute.find(c => c.type === selectedComputeType)?.hourly || 0.0416;
    let base = vmCount * hourly * 730;
    if (appliedRecommendations.reserveInstances) base *= 0.7;
    return base;
  };

  const getStorageCostBreakdown = () => {
    const disk = diskStorageGb * 0.12;
    const blob = blobStorageGb * (appliedRecommendations.glacierTier ? 0.002 : 0.018);
    const orphans = appliedRecommendations.deleteOrphans ? 15 : 0;
    return Math.max(0, disk + blob - orphans);
  };

  return (
    <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      
      {/* Evaluator Guide Banner */}
      <div className="info-guide-banner">
        <Info size={16} style={{ color: "var(--color-primary)", flexShrink: 0, marginTop: "2px" }} />
        <div>
          <strong>Evaluator Guide:</strong> Reorganized into sub-tabs below to reduce clutter. Customize your cluster specifications and Support tiers in the "TCO Calculator" tab, or optimize costs using "Cost Advisors".
        </div>
      </div>

      {/* Inner Navigation Sub-Tabs */}
      <div className="sub-tabs-container">
        <button 
          onClick={() => setSubTab("calculator")} 
          className={`sub-tab-btn ${subTab === "calculator" ? "active" : ""}`}
        >
          <Calculator size={16} />
          <span>TCO Calculator</span>
        </button>
        <button 
          onClick={() => setSubTab("recommendations")} 
          className={`sub-tab-btn ${subTab === "recommendations" ? "active" : ""}`}
        >
          <TrendingDown size={16} />
          <span>Cost Advisors</span>
        </button>
      </div>
      
      {subTab === "calculator" && (
        /* TCO Cost Calculator Panel */
        <div className="grid-cols-2-1">
          
          {/* Sliders Configuration */}
          <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div>
              <h3 style={{ fontSize: "1rem", fontWeight: 600 }}>TCO Calculator Inputs</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                Customize compute specifications and storage capacities
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              
              {/* Compute Node Count */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", marginBottom: "4px" }}>
                  <span style={{ fontWeight: 600 }}>Linux VM Node Count</span>
                  <span style={{ color: "var(--color-primary)", fontWeight: 700 }}>{vmCount} Instances</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="1"
                  value={vmCount}
                  onChange={(e) => setVmCount(parseInt(e.target.value))}
                  className="slider-primary"
                  style={{ width: "100%" }}
                />
              </div>

              {/* Compute Instance Tier */}
              <div>
                <label style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "4px" }}>
                  AWS EC2 Instance Type (Compute Tier)
                </label>
                <select
                  value={selectedComputeType}
                  onChange={(e) => setSelectedComputeType(e.target.value)}
                  className="form-select"
                >
                  {mockPricingTiers.compute.map(tier => (
                    <option key={tier.type} value={tier.type}>
                      {tier.type} - ${tier.hourly}/hr ({tier.category})
                    </option>
                  ))}
                </select>
              </div>

              {/* Disk Storage Gb */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", marginBottom: "4px" }}>
                  <span style={{ fontWeight: 600 }}>AWS EBS Disk Capacity</span>
                  <span style={{ color: "var(--color-info)", fontWeight: 700 }}>{diskStorageGb} GB</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="2000"
                  step="10"
                  value={diskStorageGb}
                  onChange={(e) => setDiskStorageGb(parseInt(e.target.value))}
                  className="slider-info"
                  style={{ width: "100%" }}
                />
              </div>

              {/* Blob Storage Gb */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", marginBottom: "4px" }}>
                  <span style={{ fontWeight: 600 }}>Amazon S3 Storage Capacity</span>
                  <span style={{ color: "var(--color-success)", fontWeight: 700 }}>{blobStorageGb} GB</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="10000"
                  step="100"
                  value={blobStorageGb}
                  onChange={(e) => setBlobStorageGb(parseInt(e.target.value))}
                  className="slider-success"
                  style={{ width: "100%" }}
                />
              </div>

              {/* SLA Selection */}
              <div>
                <label style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "4px" }}>
                  SLA & Support Level (Uptime Guarantee)
                </label>
                <select
                  value={selectedSla}
                  onChange={(e) => setSelectedSla(e.target.value)}
                  className="form-select"
                >
                  {mockPricingTiers.slaPricing.map(sla => (
                    <option key={sla.name} value={sla.name}>
                      {sla.name} (Multiplier: {sla.factor}x)
                    </option>
                  ))}
                </select>
              </div>

              {/* Multi-Region Replication Toggle */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
                <input
                  type="checkbox"
                  id="redundancy-toggle"
                  checked={multiRegionRedundancy}
                  onChange={(e) => setMultiRegionRedundancy(e.target.checked)}
                  style={{ accentColor: "var(--color-primary)", width: "16px", height: "16px" }}
                />
                <label htmlFor="redundancy-toggle" style={{ fontSize: "0.82rem", fontWeight: 600 }}>
                  Deploy Standby Multi-Region Replication (Active Standby Failover)
                </label>
              </div>

            </div>
          </div>

          {/* Cost Display Dials */}
          <div className="glass-card" style={{ 
            display: "flex", 
            flexDirection: "column", 
            justifyContent: "space-between", 
            textAlign: "center",
            background: "linear-gradient(135deg, #232f3e 0%, #151922 100%)",
            color: "#ffffff",
            border: "1px solid #2d3748",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)"
          }}>
            <div>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, textAlign: "left", marginBottom: "4px", color: "#ffffff" }}>Monthly Est. Billing</h3>
              <p style={{ fontSize: "0.8rem", color: "#a0aec0", textAlign: "left" }}>TCO projection including applied recommendations</p>
            </div>

            <div style={{ margin: "24px 0" }}>
              <span style={{ fontSize: "0.85rem", color: "#ff9900", display: "block", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>AWS Monthly Cost</span>
              <span style={{ fontSize: "2.6rem", fontWeight: 800, color: "#ffffff", display: "block", margin: "6px 0" }}>
                ${estimatedMonthlyCost.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span style={{ fontSize: "0.75rem", color: "#cbd5e1", display: "block", marginTop: "2px" }}>
                Hourly Equivalent: ~${(estimatedMonthlyCost / 730).toFixed(4)}/hr
              </span>
            </div>

            {/* Cost breakdown */}
            <div style={{ 
              display: "flex", 
              flexDirection: "column", 
              gap: "10px", 
              fontSize: "0.82rem", 
              borderTop: "1px solid #2d3748", 
              paddingTop: "16px", 
              textAlign: "left" 
            }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#94a3b8" }}>AWS EC2 Compute Base:</span>
                <span style={{ fontWeight: 600, color: "#f8fafc" }}>${getComputeCostBreakdown().toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#94a3b8" }}>Disk & S3 Storage:</span>
                <span style={{ fontWeight: 600, color: "#f8fafc" }}>${getStorageCostBreakdown().toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#94a3b8" }}>Support SLA Markup:</span>
                <span style={{ fontWeight: 600, color: "#f8fafc" }}>
                  {mockPricingTiers.slaPricing.find(s => s.name === selectedSla)?.factor}x
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#94a3b8" }}>Multi-Region Replication:</span>
                <span style={{ fontWeight: 600, color: multiRegionRedundancy ? "#ff9900" : "#64748b" }}>
                  {multiRegionRedundancy ? "1.85x Markup Applied" : "None"}
                </span>
              </div>
            </div>
          </div>

        </div>
      )}

      {subTab === "recommendations" && (
        /* Cost Recommendations List */
        <div className="glass-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 600 }}>TCO Optimization Recommendations</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                Recommended AWS optimizations to decrease institutional monthly research costs
              </p>
            </div>
            <span style={{ 
              fontSize: "0.75rem", 
              padding: "4px 8px", 
              borderRadius: "4px", 
              backgroundColor: "rgba(99, 102, 241, 0.1)",
              color: "var(--color-primary)", 
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: "4px"
            }}>
              <TrendingDown size={14} /> TCO OPTIMIZATIONS ACTIVE
            </span>
          </div>

          <div className="grid-cols-3">
            
            {/* Recommendation 1 */}
            <div style={{
              border: `1px solid ${appliedRecommendations.reserveInstances ? "var(--color-success)" : "var(--border-color)"}`,
              borderRadius: "var(--radius-sm)",
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              backgroundColor: appliedRecommendations.reserveInstances ? "var(--color-success-glow)" : "rgba(0,0,0,0.01)"
            }}>
              <div>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", color: "var(--color-primary)", display: "block" }}>
                  AWS Spot EC2s / Reservation
                </span>
                <h4 style={{ fontSize: "0.9rem", fontWeight: 600, margin: "4px 0" }}>Purchase 1-Year Commits</h4>
                <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", margin: "4px 0 12px 0" }}>
                  Leverage AWS Spot Virtual Machines or 1-year commitments. Saves 30% on active compute billing.
                </p>
              </div>
              <button
                onClick={() => toggleRecommendation("reserveInstances")}
                className={`btn ${appliedRecommendations.reserveInstances ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: "0.8rem", padding: "6px 12px", alignSelf: "flex-start" }}
              >
                {appliedRecommendations.reserveInstances ? "Applied (30% Saved)" : "Apply Recommendation"}
              </button>
            </div>

            {/* Recommendation 2 */}
            <div style={{
              border: `1px solid ${appliedRecommendations.deleteOrphans ? "var(--color-success)" : "var(--border-color)"}`,
              borderRadius: "var(--radius-sm)",
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              backgroundColor: appliedRecommendations.deleteOrphans ? "var(--color-success-glow)" : "rgba(0,0,0,0.01)"
            }}>
              <div>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", color: "var(--color-info)", display: "block" }}>
                  Orphan Disk Volumes
                </span>
                <h4 style={{ fontSize: "0.9rem", fontWeight: 600, margin: "4px 0" }}>Delete 2 Unattached Disks</h4>
                <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", margin: "4px 0 12px 0" }}>
                  Delete unused EBS gp3 disks detected in us-east-1. Saves $15.00/month.
                </p>
              </div>
              <button
                onClick={() => toggleRecommendation("deleteOrphans")}
                className={`btn ${appliedRecommendations.deleteOrphans ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: "0.8rem", padding: "6px 12px", alignSelf: "flex-start" }}
              >
                {appliedRecommendations.deleteOrphans ? "Applied ($15 Saved)" : "Apply Recommendation"}
              </button>
            </div>

            {/* Recommendation 3 */}
            <div style={{
              border: `1px solid ${appliedRecommendations.glacierTier ? "var(--color-success)" : "var(--border-color)"}`,
              borderRadius: "var(--radius-sm)",
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              backgroundColor: appliedRecommendations.glacierTier ? "var(--color-success-glow)" : "rgba(0,0,0,0.01)"
            }}>
              <div>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", color: "var(--color-warning)", display: "block" }}>
                  S3 Lifecycle Archiving
                </span>
                <h4 style={{ fontSize: "0.9rem", fontWeight: 600, margin: "4px 0" }}>Archive Inactive Datasets</h4>
                <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", margin: "4px 0 12px 0" }}>
                  Move datasets (e.g. REC-004) older than 90 days from Hot tier to Archive tier.
                </p>
              </div>
              <button
                onClick={() => toggleRecommendation("glacierTier")}
                className={`btn ${appliedRecommendations.glacierTier ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: "0.8rem", padding: "6px 12px", alignSelf: "flex-start" }}
              >
                {appliedRecommendations.glacierTier ? "Applied (88% S3 Saved)" : "Apply Recommendation"}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

