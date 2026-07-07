import { useState } from "react";
import svgPaths1 from "@/imports/1/svg-ss1mqlde4i";
import TopNav from "@/imports/TopNav/index";
import svgPaths108 from "@/imports/108/svg-17vhhwjnyp";

// ─── Approve / Reject confirmation dialog ─────────────────────────────────────

function DecisionDialog({
  type,
  onCancel,
  onConfirm,
}: {
  type: "Approve" | "Reject";
  onCancel: () => void;
  onConfirm: (remark: string) => void;
}) {
  const [remark, setRemark] = useState("");
  const isApprove = type === "Approve";
  const accentBg  = isApprove ? "bg-[#002c76]" : "bg-[#b30909]";
  const accentHov = isApprove ? "hover:bg-[#001d57]" : "hover:bg-[#9a0707]";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.4)" }}>
      <div className="bg-[#fdfdfd] rounded-[12px] p-[32px] flex flex-col gap-[20px]" style={{ width: 520 }}>
        {/* Title */}
        <div className="flex items-center justify-between">
          <p className="font-['Poppins:semibold',sans-serif] text-[#424242] text-[18px] leading-[29px]">
            {isApprove ? "Approve Confirmation" : "Reject Confirmation"}
          </p>
          <button onClick={onCancel} className="text-[#b0b0b0] hover:text-[#424242] transition-colors text-[20px] leading-none">✕</button>
        </div>
        <div className="h-px w-full bg-[#E6E6E6]" />
        {/* Description */}
        <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[14px] leading-[22px]">
          {isApprove
            ? "Are you sure you want to approve this payroll instruction? This action cannot be undone."
            : "Are you sure you want to reject this payroll instruction? Please provide a reason below."}
        </p>
        {/* Remarks / Reason */}
        <div className="flex flex-col gap-[8px]">
          <div className="flex gap-[4px] items-center font-['Poppins:medium',sans-serif] text-[#666] text-[14px] leading-[23px]">
            <span>{isApprove ? "Remarks" : "Reason"}</span><span className="text-[#b30909]">*</span>
          </div>
          <div className="relative rounded-[8px]">
            <div aria-hidden className="absolute border border-[#b0b0b0] inset-0 pointer-events-none rounded-[8px]" />
            <textarea
              className="w-full h-[100px] px-[12px] py-[8px] font-['Poppins:regular',sans-serif] text-[14px] leading-[23px] text-[#424242] placeholder-[#b0b0b0] bg-transparent resize-none outline-none rounded-[8px]"
              placeholder="Write down remark"
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
            />
          </div>
        </div>
        {/* Buttons */}
        <div className="flex gap-[16px] justify-end">
          <button
            className="h-[40px] px-[24px] relative rounded-[8px] flex items-center justify-center border border-[#b0b0b0] hover:border-[#424242] transition-colors"
            onClick={onCancel}
          >
            <p className="font-['Poppins:medium',sans-serif] text-[#666] text-[14px] leading-[23px]">Cancel</p>
          </button>
          <button
            className={`h-[40px] px-[24px] ${accentBg} ${accentHov} rounded-[8px] flex items-center justify-center transition-colors ${!remark ? "opacity-50 cursor-not-allowed" : ""}`}
            disabled={!remark}
            onClick={() => onConfirm(remark)}
          >
            <p className="font-['Poppins:medium',sans-serif] text-[#fdfdfd] text-[14px] leading-[23px]">
              {isApprove ? "Approve" : "Reject"}
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Types ───────────────────────────────────────────────────────────────────

export type DetailCard = {
  status: "Approve" | "Reject" | "Info" | "Warning" | "Neutral";
  statusLabel: string;
  approvalDate: string;
  paymentDate: string;
  transferType: string;
  currency: "MMK" | "USD";
  remark?: string;
};

function formatTotalAmount(currency: "MMK" | "USD") {
  return currency === "USD" ? "150,000,000 USD" : "150,000,000 MMK";
}

// ─── Status badge ─────────────────────────────────────────────────────────────

function StatusBadge({ state, label }: { state: DetailCard["status"]; label: string }) {
  const cfg = {
    Approve:  { bg: "bg-[#e8fde8]", text: "text-[#008a00]", dot: "#008A00" },
    Warning:  { bg: "bg-[#fef7eb]", text: "text-[#d28107]", dot: "#d28107" },
    Info:     { bg: "bg-[#ecf6fe]", text: "text-[#0b7ad5]", dot: "#0B7AD5" },
    Reject:   { bg: "bg-[#fef0f0]", text: "text-[#b30909]", dot: "#B30909" },
    Neutral:  { bg: "bg-[#f5f5f5]", text: "text-[#424242]", dot: "#424242" },
  }[state];
  const rounded = state === "Reject" ? "rounded-[16px]" : "rounded-[20px]";
  return (
    <div className={`flex gap-[4px] h-[27px] items-center justify-center px-[12px] py-[4px] relative ${rounded} shrink-0 ${cfg.bg}`}>
      <div className="flex items-center justify-center p-[4px] size-[24px]">
        <div className="relative size-[16px]">
          <div className="flex items-center justify-center p-[10px] size-full">
            <div className="absolute inset-[33.33%]">
              <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 5.33333 5.33333">
                <path d={svgPaths1.p37be1300} fill={cfg.dot} />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className={`font-['Poppins:regular',sans-serif] leading-[19px] text-[12px] text-right whitespace-nowrap ${cfg.text}`}>{label}</p>
    </div>
  );
}

// ─── Mini file icons ──────────────────────────────────────────────────────────

function XlsSmall() {
  return (
    <div className="h-[31.395px] relative shrink-0 w-[27px]">
      <div className="absolute bottom-3/4 left-[69.77%] right-0 top-0">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.16279 7.84884">
          <path d={svgPaths108.p12ffda80} fill="#B0B7BD" />
        </svg>
      </div>
      <div className="absolute inset-[0_0_0_11.63%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.8604 31.3955">
          <path d={svgPaths108.p2419ea00} fill="#E2E5E7" />
        </svg>
      </div>
      <div className="absolute bottom-[56%] left-[77.91%] right-0 top-1/4">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.96512 5.96512">
          <path d={svgPaths108.p2a02cf00} fill="#CAD1D8" />
        </svg>
      </div>
      <div className="absolute bg-[#cad1d8] bottom-[12%] left-[11.63%] right-[13.95%] rounded-br-[1.256px] top-1/2" />
      <div className="absolute bg-[#008a00] inset-[46%_13.95%_16%_0] rounded-[2px]" />
      <p className="absolute font-semibold inset-[52%_27.91%_18%_18.6%] leading-[8.942px] text-[7.36px] text-white whitespace-nowrap" style={{ fontFamily: "Inter, sans-serif" }}>XLS</p>
    </div>
  );
}

// ─── Section header ───────────────────────────────────────────────────────────

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="bg-[#f0f5ff] h-[60px] relative rounded-[8px] w-full flex items-center justify-center">
      <p className="font-['Roboto:SemiBold',sans-serif] font-semibold leading-[32px] text-[#424242] text-[24px] whitespace-nowrap">{title}</p>
    </div>
  );
}

// ─── Detail View ──────────────────────────────────────────────────────────────

export default function DetailView({
  card,
  userName,
  role = "Maker",
  onBack,
  onDecision,
}: {
  card: DetailCard;
  userName: string;
  role?: "Maker" | "Checker";
  onBack: () => void;
  onDecision?: (decision: "Approve" | "Reject", remark: string) => void;
}) {
  const [decisionDialog, setDecisionDialog] = useState<"Approve" | "Reject" | null>(null);

  const isSubmitted = card.statusLabel === "Submitted";
  const isPending   = isSubmitted;
  const showCheckerInfo = card.status === "Approve" || card.status === "Reject";
  const showCheckerActions = role === "Checker" && isSubmitted;

  return (
    <>
    {decisionDialog && (
      <DecisionDialog
        type={decisionDialog}
        onCancel={() => setDecisionDialog(null)}
        onConfirm={(remark) => {
          setDecisionDialog(null);
          onDecision?.(decisionDialog, remark);
        }}
      />
    )}
    <div className="bg-white min-h-screen" style={{ minWidth: 1440 }}>

      {/* Top Nav */}
      <div className="h-[104px] w-full sticky top-0 z-10">
        <TopNav userName={userName} role={role} />
      </div>

      <div className="flex" style={{ minHeight: "calc(100vh - 104px)" }}>

        {/* Sidebar */}
        <div className="bg-[#fdfdfd] flex flex-col gap-[16px] p-[16px] relative w-[240px] shrink-0">
          <div aria-hidden className="absolute border-[#f5f5f5] border-r inset-0 pointer-events-none" />
          <div className="flex flex-col gap-[4px] w-full">
            <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[11px] leading-[18px] w-full">Payroll Services</p>
            <div className="bg-[#f0f5ff] flex gap-[8px] items-center p-[8px] rounded-[8px] w-full">
              <div className="overflow-clip relative size-[16px]">
                <div className="absolute inset-[9.38%]">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.9998 12.9998">
                    <path d={svgPaths1.p15b75180} fill="#002C76" />
                  </svg>
                </div>
              </div>
              <p className="font-['Poppins:regular',sans-serif] text-[#002c76] text-[15px] leading-[24px]">Payroll Instruction</p>
            </div>
          </div>
          <div className="h-px w-full bg-[#E6E6E6]" />
          <div className="flex flex-col gap-[4px] w-full">
            <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[11px] leading-[18px] w-full">Pay Advance</p>
            <div className="flex flex-col gap-[12px] w-full">
              {[
                { d: svgPaths1.p34bf4280, vb: "0 0 14.3238 14.3206", label: "Pay Windows" },
                { d: svgPaths1.p20dd3900, vb: "0 0 13 13.0001",      label: "Employee Upload" },
                { d: svgPaths1.p111add80, vb: "0 0 14.3333 13",      label: "Employee" },
              ].map(({ d, vb, label }) => (
                <div key={label} className="flex gap-[8px] items-center p-[8px] rounded-[8px] w-full">
                  <div className="flex items-center justify-center p-[4px] size-[24px]">
                    <div className="overflow-clip relative size-[16px]">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={vb}>
                        <path d={d} fill="#424242" />
                      </svg>
                    </div>
                  </div>
                  <p className="font-['Poppins:regular',sans-serif] text-[#424242] text-[15px] leading-[24px]">{label}</p>
                </div>
              ))}
              <div className="flex gap-[8px] items-center p-[8px] rounded-[8px] w-full">
                <div className="flex items-center justify-center p-[4px] size-[24px]">
                  <div className="overflow-clip relative size-[16px]">
                    <div className="absolute inset-[5.08%_13.42%]">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.7071 14.3737">
                        <path d={svgPaths1.p382a0280} fill="#424242" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="flex-1 font-['Poppins:regular',sans-serif] text-[#424242] text-[15px] leading-[24px]">Report</p>
                <div className="flex items-center justify-center p-[4px] size-[24px]">
                  <div className="relative size-[16px]">
                    <div className="absolute inset-[33.33%_20.83%]">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 5.33333">
                        <path clipRule="evenodd" d={svgPaths1.p23cd8f00} fill="#424242" fillRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex flex-col flex-1 min-w-0">

          {/* Title bar */}
          <div className="bg-[#fdfdfd] h-[100px] relative w-full flex items-center justify-between px-[24px] py-[16px]">
            <div className="flex flex-1 flex-col items-start overflow-clip min-w-0">
              <p className="font-['Poppins:semibold',sans-serif] text-[#4d4d4d] text-[22px] leading-[36px] whitespace-nowrap">Payroll Instruction</p>
              <div className="flex gap-[4px] items-center py-[4px]">
                {/* Payroll Services */}
                <p
                  className="font-['Poppins:regular',sans-serif] text-[#666] text-[13px] leading-[21px] whitespace-nowrap cursor-pointer hover:text-[#002c76]"
                  onClick={onBack}
                >Payroll Services</p>
                <div className="flex items-center justify-center p-[4px] size-[24px]">
                  <div className="overflow-clip relative size-[16px]">
                    <div className="absolute inset-[21.88%_34.38%]">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.99992 8.99992">
                        <path d={svgPaths1.p1957980} fill="#666666" />
                      </svg>
                    </div>
                  </div>
                </div>
                {/* Payroll Instruction — navigates back to list */}
                <p
                  className="font-['Poppins:regular',sans-serif] text-[#666] text-[13px] leading-[21px] whitespace-nowrap cursor-pointer hover:text-[#002c76]"
                  onClick={onBack}
                >Payroll Instruction</p>
                <div className="flex items-center justify-center p-[4px] size-[24px]">
                  <div className="overflow-clip relative size-[16px]">
                    <div className="absolute inset-[21.88%_34.38%]">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.99992 8.99992">
                        <path d={svgPaths1.p1957980} fill="#666666" />
                      </svg>
                    </div>
                  </div>
                </div>
                {/* Details — current page, not clickable */}
                <p className="font-['Poppins:regular',sans-serif] text-[#002c76] text-[13px] leading-[21px] whitespace-nowrap">Details</p>
              </div>
            </div>
            {/* Action buttons top-right */}
            {showCheckerActions ? (
              /* Checker: Reject + Approve */
              <div className="flex gap-[12px] shrink-0 ml-[16px]">
                <button
                  className="bg-[#b30909] flex h-[40px] items-center justify-center px-[20px] rounded-[8px] hover:bg-[#9a0707] transition-colors"
                  onClick={() => setDecisionDialog("Reject")}
                >
                  <p className="font-['Poppins:medium',sans-serif] text-[#fdfdfd] text-[14px] leading-[23px] whitespace-nowrap">Reject</p>
                </button>
                <button
                  className="bg-[#008a00] flex h-[40px] items-center justify-center px-[20px] rounded-[8px] hover:bg-[#006f00] transition-colors"
                  onClick={() => setDecisionDialog("Approve")}
                >
                  <p className="font-['Poppins:medium',sans-serif] text-[#fdfdfd] text-[14px] leading-[23px] whitespace-nowrap">Approve</p>
                </button>
              </div>
            ) : null}
          </div>

          {/* Detail content */}
          <div className="flex flex-col gap-[23px] items-end p-[24px]">

            {/* Status row */}
            <div className="bg-[#fdfdfd] relative rounded-[8px] w-full">
              <div aria-hidden className="absolute border border-[#e6e6e6] inset-0 pointer-events-none rounded-[8px]" />
              <div className="flex gap-[59px] items-start px-[24px] py-[18px] w-full">
                <p className="flex-1 font-['Poppins:regular',sans-serif] leading-[26px] text-[#424242] text-[16px]">Status</p>
                <StatusBadge state={card.status} label={card.statusLabel} />
              </div>
            </div>

            {/* Detail card */}
            <div className="bg-white drop-shadow-[0px_2px_3.65px_rgba(119,107,107,0.25)] relative rounded-[8px] w-full">
              <div className="flex flex-col gap-[24px] items-end p-[24px] w-full">

                {/* Approval Information */}
                <SectionHeader title="Approval Information" />
                <div className="flex gap-[16px] items-start w-full">
                  {/* Maker panel */}
                  <div className="flex-1 min-w-0 relative rounded-[8px] p-[16px] flex flex-col gap-[16px]">
                    <div aria-hidden className="absolute border border-[#e6e6e6] inset-0 pointer-events-none rounded-[8px]" />
                    {/* Submitted badge */}
                    <div className="bg-[#ecf6fe] flex items-center pl-[4px] pr-[12px] py-[4px] relative rounded-[20px] shrink-0 self-start">
                      <div className="flex items-center justify-center p-[4px] size-[24px]">
                        <div className="relative size-[16px]">
                          <div className="flex items-center justify-center p-[10px] size-full">
                            <div className="absolute inset-[33.33%]">
                              <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 5.33333 5.33333">
                                <path d={svgPaths1.p37be1300} fill="#0B7AD5" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="font-['Poppins:regular',sans-serif] leading-[19px] text-[#0b7ad5] text-[12px] text-right whitespace-nowrap">Submitted</p>
                    </div>
                    {/* Maker */}
                    <div className="flex flex-col gap-[8px]">
                      <p className="font-['Poppins:regular',sans-serif] text-[#949494] text-[15px] leading-[24px]">Maker</p>
                      <p className="font-['Poppins:medium',sans-serif] text-[#424242] text-[15px] leading-[24px]">Seint | 025239</p>
                    </div>
                    {/* Remarks */}
                    <div className="flex flex-col gap-[8px]">
                      <p className="font-['Poppins:regular',sans-serif] text-[#949494] text-[15px] leading-[24px]">Remarks</p>
                      <p className="font-['Poppins:medium',sans-serif] text-[#424242] text-[15px] leading-[24px]">
                        {card.status === "Warning" && card.remark ? card.remark : "Royal Distribution Co.LTD's July 2025 Payroll"}
                      </p>
                    </div>
                  </div>
                  {/* Checker panel */}
                  {showCheckerInfo ? (() => {
                    const isApproved = card.status === "Approve";
                    const badgeBg    = isApproved ? "bg-[#e8fde8]" : "bg-[#fef0f0]";
                    const dotColor   = isApproved ? "#008A00"      : "#B30909";
                    const textColor  = isApproved ? "text-[#008a00]" : "text-[#b30909]";
                    const badgeLabel = isApproved ? "Approved"     : "Rejected";
                    const remark     = isApproved ? "This customer is approved" : "Transaction details do not match the instruction letter.";
                    return (
                      <div className="flex-1 min-w-0 relative rounded-[8px] p-[16px] flex flex-col gap-[16px]">
                        <div aria-hidden className="absolute border border-[#e6e6e6] inset-0 pointer-events-none rounded-[8px]" />
                        {/* Status badge */}
                        <div className={`${badgeBg} flex items-center pl-[4px] pr-[12px] py-[4px] relative rounded-[20px] shrink-0 self-start`}>
                          <div className="flex items-center justify-center p-[4px] size-[24px]">
                            <div className="relative size-[16px]">
                              <div className="flex items-center justify-center p-[10px] size-full">
                                <div className="absolute inset-[33.33%]">
                                  <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 5.33333 5.33333">
                                    <path d={svgPaths1.p37be1300} fill={dotColor} />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                          <p className={`font-['Poppins:regular',sans-serif] leading-[19px] ${textColor} text-[12px] text-right whitespace-nowrap`}>{badgeLabel}</p>
                        </div>
                        {/* Checker name */}
                        <div className="flex flex-col gap-[8px]">
                          <p className="font-['Poppins:regular',sans-serif] text-[#949494] text-[15px] leading-[24px]">Checker</p>
                          <p className="font-['Poppins:medium',sans-serif] text-[#424242] text-[15px] leading-[24px]">Ma Hnin Thida | 025238</p>
                        </div>
                        {/* Checker remarks / reason */}
                        <div className="flex flex-col gap-[8px]">
                          <p className="font-['Poppins:regular',sans-serif] text-[#949494] text-[15px] leading-[24px]">{isApproved ? "Remarks" : "Reason"}</p>
                          <p className="font-['Poppins:medium',sans-serif] text-[#424242] text-[15px] leading-[24px]">{remark}</p>
                        </div>
                      </div>
                    );
                  })() : (
                    <div className="bg-[#fafafa] flex-1 min-w-0 h-[214px] relative rounded-[8px] flex items-center justify-center">
                      <div aria-hidden className="absolute border border-[#e6e6e6] inset-0 pointer-events-none rounded-[8px]" />
                      <p className="font-['Poppins:regular',sans-serif] text-[#b0b0b0] text-[14px] leading-[23px] whitespace-nowrap">{"Checker's information will appear here."}</p>
                    </div>
                  )}
                </div>

                {/* Document Information */}
                <SectionHeader title="Document Information" />
                <div className="flex flex-col gap-[24px] w-full">
                  {/* Row 1: File name | Uploaded Date */}
                  <div className="flex items-center justify-between w-full">
                    <div className="flex flex-1 flex-col gap-[12px] items-start min-w-0">
                      <p className="font-['Poppins:regular',sans-serif] text-[#424242] text-[16px] leading-[26px]">File name</p>
                      <p className="font-['Poppins:Medium',sans-serif] text-[#424242] text-[16px] leading-[26px]">{"Royal Distribution Co.LTD's July 2025 Payroll"}</p>
                    </div>
                    <div className="flex flex-1 flex-col gap-[12px] items-start min-w-0">
                      <p className="font-['Poppins:regular',sans-serif] text-[#424242] text-[16px] leading-[26px]">Uploaded Date</p>
                      <p className="font-['Poppins:Medium',sans-serif] text-[#424242] text-[16px] leading-[26px]">18-March-2025</p>
                    </div>
                  </div>
                  {/* Row 2: Number of Transactions | Approval Date */}
                  <div className="flex items-center justify-between w-full">
                    <div className="flex flex-1 flex-col gap-[12px] items-start min-w-0">
                      <p className="font-['Poppins:regular',sans-serif] text-[#424242] text-[16px] leading-[26px]">Number of Transactions</p>
                      <p className="font-['Poppins:Medium',sans-serif] text-[#424242] text-[16px] leading-[26px]">13</p>
                    </div>
                    <div className="flex flex-1 flex-col gap-[12px] items-start min-w-0">
                      <p className="font-['Poppins:regular',sans-serif] text-[#424242] text-[16px] leading-[26px]">Approval Date</p>
                      <p className="font-['Poppins:Medium',sans-serif] text-[#424242] text-[16px] leading-[26px]">
                        {isPending ? "-" : card.approvalDate}
                      </p>
                    </div>
                  </div>
                  {/* Row 3: Transfer Type | Payment Date */}
                  <div className="flex items-center justify-between w-full">
                    <div className="flex flex-1 flex-col gap-[12px] items-start min-w-0">
                      <p className="font-['Poppins:regular',sans-serif] text-[#424242] text-[16px] leading-[26px]">Transfer Type</p>
                      <p className="font-['Poppins:Medium',sans-serif] text-[#424242] text-[16px] leading-[26px]">{card.transferType}</p>
                    </div>
                    <div className="flex flex-1 flex-col gap-[12px] items-start min-w-0">
                      <p className="font-['Poppins:regular',sans-serif] text-[#424242] text-[16px] leading-[26px]">Payment Date</p>
                      <p className="font-['Poppins:Medium',sans-serif] text-[#424242] text-[16px] leading-[26px]">
                        {isPending ? "-" : card.paymentDate}
                      </p>
                    </div>
                  </div>
                  {/* Row 4: Total Amount */}
                  <div className="flex items-center w-full">
                    <div className="flex flex-1 flex-col gap-[12px] items-start min-w-0">
                      <p className="font-['Poppins:regular',sans-serif] text-[#424242] text-[16px] leading-[26px]">Total Amount</p>
                      <p className="font-['Poppins:Medium',sans-serif] text-[#424242] text-[16px] leading-[26px]">{formatTotalAmount(card.currency)}</p>
                    </div>
                  </div>
                </div>

                {/* Attached Files */}
                <SectionHeader title="Attached Files" />
                <div className="flex flex-col gap-[12px] items-start w-full">
                  <p className="font-['Poppins:regular',sans-serif] text-[#424242] text-[16px] leading-[26px]">Payroll file</p>
                  <div className="bg-[#fdfdfd] flex gap-[15px] items-center px-[12px] py-[6px] relative rounded-[8px] w-[252px]">
                    <div aria-hidden className="absolute border border-[#eee] inset-0 pointer-events-none rounded-[8px]" />
                    <XlsSmall />
                    <div className="flex flex-1 flex-col gap-[4px] items-start min-w-0">
                      <p className="font-['Poppins:Regular',sans-serif] text-[#0b7ad5] text-[14px] leading-[20px] tracking-[0.1px] w-full truncate">Royal Distribution....XSL</p>
                      <p className="font-['Poppins:Regular',sans-serif] text-[#424242] text-[12px] leading-[20px] tracking-[0.1px] w-full">25.2 MB</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
