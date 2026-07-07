import { useState, useRef, useEffect, type ReactNode } from "react";
import { Toaster, toast } from "sonner";
import svgPaths from "@/imports/1/svg-ss1mqlde4i";
import TopNav from "@/imports/TopNav/index";
import BulkUploadView from "./components/BulkUploadView";
import DetailView from "./components/DetailView";
import BankToBankPage from "@/imports/108-1/index";
import BankToBankFilledPage from "@/imports/110/index";
import BankToBankValidatedPage from "@/imports/109/index";

type Role = "Maker" | "Checker";

// ─── Role switch dialog ───────────────────────────────────────────────────────

function RoleSwitchDialog({ targetRole, onCancel, onConfirm }: { targetRole: Role; onCancel: () => void; onConfirm: () => void }) {
  const isMaker = targetRole === "Maker";
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.4)" }}>
      <div className="bg-[#fdfdfd] rounded-[12px] p-[32px] flex flex-col gap-[24px] items-center shadow-xl" style={{ width: 440 }}>
        {/* Icon */}
        <div className="bg-[#f0f5ff] rounded-full flex items-center justify-center size-[64px]">
          <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
            <path d="M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z" stroke="#002C76" strokeWidth="1.5"/>
            <path d="M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z" stroke="#002C76" strokeWidth="1.5"/>
            <path d="M19 11L21 13L19 15" stroke="#002C76" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M21 13H15" stroke="#002C76" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        {/* Text */}
        <div className="flex flex-col gap-[8px] items-center text-center">
          <p className="font-['Poppins:semibold',sans-serif] text-[#424242] text-[18px] leading-[28px]">Switch to {targetRole} Role?</p>
          <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[14px] leading-[22px]">
            {isMaker
              ? "You will be switched to Maker role and can create and submit payroll instructions."
              : "You will be switched to Checker role and can approve or reject submitted payroll instructions."}
          </p>
        </div>
        {/* Buttons */}
        <div className="flex gap-[16px] w-full">
          <button
            className="flex-1 h-[44px] relative rounded-[8px] flex items-center justify-center border border-[#b0b0b0] hover:border-[#002c76] transition-colors"
            onClick={onCancel}
          >
            <p className="font-['Poppins:medium',sans-serif] text-[#666] text-[14px] leading-[23px]">Cancel</p>
          </button>
          <button
            className="flex-1 h-[44px] bg-[#002c76] rounded-[8px] flex items-center justify-center hover:bg-[#001d57] transition-colors"
            onClick={onConfirm}
          >
            <p className="font-['Poppins:medium',sans-serif] text-[#fdfdfd] text-[14px] leading-[23px]">Confirm</p>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Status Badge ───────────────────────────────────────────────────────────

type StatusState = "Approve" | "Reject" | "Info" | "Warning" | "Neutral";

function StatusBadge({ state = "Approve", label }: { state?: StatusState; label: string }) {
  const bg =
    state === "Neutral" ? "bg-[#f5f5f5]" :
    state === "Warning" ? "bg-[#fef7eb]" :
    state === "Info"    ? "bg-[#ecf6fe]" :
    state === "Reject"  ? "bg-[#fef0f0]" :
                          "bg-[#e8fde8]";
  const rounded = state === "Reject" ? "rounded-[16px]" : "rounded-[20px]";
  const color =
    state === "Neutral" ? "#424242" :
    state === "Warning" ? "#d28107" :
    state === "Info"    ? "#0b7ad5" :
    state === "Reject"  ? "#b30909" :
                          "#008a00";
  const dotPath = state === "Warning" ? svgPaths.p8372600 : svgPaths.p37be1300;
  const dotVB   = state === "Warning" ? "0 0 8 8" : "0 0 5.33333 5.33333";
  return (
    <div className={`flex h-[27px] items-center pl-[4px] pr-[12px] py-[4px] shrink-0 ${bg} ${rounded}`}>
      <div className="flex items-center justify-center p-[4px] size-[24px]">
        <div className="relative size-[16px]">
          <div className="flex items-center justify-center size-full">
            <div className="flex items-center justify-center p-[10px] size-full">
              <div className="absolute inset-[33.33%]">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={dotVB}>
                  <path d={dotPath} fill={`var(--fill-0, ${color})`} />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="font-['Poppins:regular',sans-serif] text-[12px] leading-[19px] whitespace-nowrap" style={{ color }}>{label}</p>
    </div>
  );
}

// ─── Payroll Card ────────────────────────────────────────────────────────────

type Currency = "MMK" | "USD";

type CardData = {
  status: StatusState;
  statusLabel: string;
  approvalDate: string;
  paymentDate: string;
  transferType: string;
  currency: Currency;
  remark?: string;
};

function formatTotalAmount(currency: Currency) {
  return currency === "USD" ? "150,000,000 USD" : "150,000,000 MMK";
}

function PayrollCard({ card, onViewDetails }: { card: CardData; onViewDetails: () => void }) {
  const isDefault = true;
  return (
    <div className="bg-[#fdfdfd] relative rounded-[16px] w-full" style={{ minHeight: 199 }}>
      <div aria-hidden className="absolute border border-[#e6e6e6] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-col gap-[16px] p-[16px] size-full">
        {/* Title row */}
        <div className="flex items-start justify-between w-full">
          <p className="font-['Poppins:semibold',sans-serif] text-[#424242] text-[18px] leading-[29px] whitespace-nowrap">
            Royal Distribution Co.LTD &apos;s July 2025 Payroll
          </p>
          {/* Download icon */}
          <div className="overflow-clip relative size-[24px]">
            <div className="absolute inset-[9.38%_9.37%_9.37%_9.37%]">
              <div className="absolute inset-[-3.85%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
                  <path d={svgPaths.p34ae8b00} fill="var(--fill-0, black)" stroke="var(--stroke-0, #002C76)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Data row */}
        <div className="flex items-start justify-between w-full">
          <div className="flex items-center justify-between w-[726px]">
            {/* Total Amount */}
            <div className="flex flex-col gap-[8px]">
              <div className="flex gap-[4px] items-center">
                <div className="overflow-clip relative size-[16px]">
                  <div className="absolute inset-[9.38%_5.21%]">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3333 13">
                      <path d={svgPaths.p33eb7380} fill="var(--fill-0, #666666)" />
                    </svg>
                  </div>
                </div>
                <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[15px] leading-[24px] whitespace-nowrap">Total Amount</p>
              </div>
              <p className="font-['Poppins:medium',sans-serif] text-[#424242] text-[16px] leading-[26px] whitespace-nowrap">{formatTotalAmount(card.currency)}</p>
            </div>
            {/* Approval Date */}
            <div className="flex flex-col gap-[8px]">
              <div className="flex gap-[4px] items-center">
                <div className="overflow-clip relative size-[16px]">
                  <div className="absolute inset-[4.17%_8.33%]">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 14.6667">
                      <path d={svgPaths.p1c06cd40} fill="var(--fill-0, #666666)" />
                    </svg>
                  </div>
                </div>
                <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[15px] leading-[24px] whitespace-nowrap">Approval Date</p>
              </div>
              <p className="font-['Poppins:medium',sans-serif] text-[#424242] text-[16px] leading-[26px] whitespace-nowrap">{card.approvalDate}</p>
            </div>
            {/* Payment Date */}
            <div className="flex flex-col gap-[8px]">
              <div className="flex gap-[4px] items-center">
                <div className="overflow-clip relative size-[16px]">
                  <div className="absolute inset-[4.17%_8.33%]">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 14.6667">
                      <path d={svgPaths.p3ccefa00} fill="var(--fill-0, #666666)" />
                    </svg>
                  </div>
                </div>
                <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[15px] leading-[24px] whitespace-nowrap">Payment Date</p>
              </div>
              <p className="font-['Poppins:medium',sans-serif] text-[#424242] text-[16px] leading-[26px] whitespace-nowrap">{card.paymentDate}</p>
            </div>
            {/* Transfer Type */}
            <div className="flex flex-col gap-[8px]">
              <div className="flex gap-[4px] items-center">
                <div className="overflow-clip relative size-[16px]">
                  <div className="absolute inset-[5.21%_13.54%]">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 14.3333">
                      <path d={svgPaths.p220ea180} fill="var(--fill-0, #666666)" />
                    </svg>
                  </div>
                </div>
                <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[15px] leading-[24px] whitespace-nowrap">Transfer Type</p>
              </div>
              <p className="font-['Poppins:medium',sans-serif] text-[#424242] text-[16px] leading-[26px] whitespace-nowrap">{card.transferType}</p>
            </div>
          </div>
          <StatusBadge state={card.status} label={card.statusLabel} />
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-[#E6E6E6]" />

        {/* Footer row */}
        <div className="flex gap-[16px] items-center justify-end w-full">
          <div className="flex flex-1 items-center min-w-0">
            <div className="flex gap-[16px] items-center">
              <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[15px] leading-[24px] whitespace-nowrap">
                Uploaded Date : <span className="font-['Poppins:Medium',sans-serif] text-[#424242]">1 Mar, 2026</span>
              </p>
              <div className="w-px h-[14px] bg-[#949494]" />
              <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[15px] leading-[24px] whitespace-nowrap">
                No. of Transaction: <span className="font-['Poppins:Medium',sans-serif] text-[#424242]">20</span>
              </p>
            </div>
          </div>

          <div className="flex gap-[4px] items-center cursor-pointer" onClick={onViewDetails}>
            <p className="font-['Poppins:regular',sans-serif] text-[#002c76] text-[15px] leading-[24px] whitespace-nowrap">View Details</p>
            <div className="relative size-[16px]">
              <div className="absolute inset-[20.83%_33.33%]">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.33333 9.33333">
                  <path clipRule="evenodd" d={svgPaths.pf3bf470} fill="var(--fill-0, #002C76)" fillRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Pagination ──────────────────────────────────────────────────────────────

function PageNum({ n, active }: { n: string; active?: boolean }) {
  return (
    <div className={`flex flex-col items-center justify-center p-[10px] relative rounded-[4px] size-[25px] ${active ? "bg-[#002c76]" : ""}`}>
      {!active && <div aria-hidden className="absolute border border-[#b0b0b0] border-solid inset-0 pointer-events-none rounded-[4px]" />}
      <p className={`font-['Poppins:medium',sans-serif] text-[12px] leading-[19px] whitespace-nowrap ${active ? "text-[#fdfdfd]" : "text-[#666]"}`}>{n}</p>
    </div>
  );
}

function Pagination() {
  return (
    <div className="flex h-[71px] items-center justify-between px-[24px] py-[16px] w-full">
      <div className="flex gap-[12px] items-center">
        <div className="flex gap-[8px] items-center">
          <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[13px] leading-[21px] whitespace-nowrap">Show</p>
          <div className="flex gap-[4px] h-[25px] items-center justify-center px-[8px] relative rounded-[4px]">
            <div aria-hidden className="absolute border border-[#b0b0b0] border-solid inset-0 pointer-events-none rounded-[4px]" />
            <p className="font-['Poppins:medium',sans-serif] text-[#666] text-[12px] leading-[19px] whitespace-nowrap">10</p>
            <div className="overflow-clip relative size-[8px]">
              <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]">
                <div className="absolute inset-[-37.5%_-18.75%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5 3.5">
                    <path d={svgPaths.p386b1100} stroke="var(--stroke-0, #666666)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[13px] leading-[21px] whitespace-nowrap">entries</p>
        </div>
        <div className="w-px h-[25px] bg-[#B0B0B0]" />
        <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[13px] leading-[21px] whitespace-nowrap">Total : 150</p>
      </div>
      <div className="flex gap-[12px] items-center">
        {/* Prev */}
        <div className="flex flex-col items-center justify-center p-[10px] relative rounded-[4px] size-[25px]">
          <div aria-hidden className="absolute border border-[#b0b0b0] border-solid inset-0 pointer-events-none rounded-[4px]" />
          <div className="flex items-center justify-center p-[4px] size-[24px]">
            <div className="overflow-clip relative size-[16px]">
              <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4">
                <div className="absolute inset-[-9.38%_-18.75%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5 9.5">
                    <path d={svgPaths.p2db25d10} stroke="var(--stroke-0, #B0B0B0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <PageNum n="1" active />
        <PageNum n="2" />
        <PageNum n="3" />
        <PageNum n="4" />
        <PageNum n="5" />
        <p className="font-['Poppins:medium',sans-serif] text-[#424242] text-[12px] leading-[19px] whitespace-nowrap">......</p>
        <PageNum n="15" />
        {/* Next */}
        <div className="flex flex-col items-center justify-center p-[10px] relative rounded-[4px] size-[25px]">
          <div aria-hidden className="absolute border border-[#b0b0b0] border-solid inset-0 pointer-events-none rounded-[4px]" />
          <div className="flex items-center justify-center p-[4px] size-[24px]">
            <div className="overflow-clip relative size-[16px]">
              <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4">
                <div className="absolute inset-[-9.38%_-18.75%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5 9.5">
                    <path d={svgPaths.p265cdb80} stroke="var(--stroke-0, #666666)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Cards data ───────────────────────────────────────────────────────────────

const DEFAULT_CARDS: CardData[] = [
  {
    status: "Approve",
    statusLabel: "Approved",
    approvalDate: "3 Mar, 2026",
    paymentDate: "3 Mar 2026",
    transferType: "Bank to Bank",
    currency: "MMK",
  },
  {
    status: "Info",
    statusLabel: "Submitted",
    approvalDate: "-",
    paymentDate: "-",
    transferType: "Bank to Wallet",
    currency: "MMK",
  },
  {
    status: "Reject",
    statusLabel: "Rejected",
    approvalDate: "3 Mar 2026",
    paymentDate: "-",
    transferType: "Bank to Bank",
    currency: "MMK",
  },
];

// ─── App ─────────────────────────────────────────────────────────────────────

const PENDING_CARD: CardData = {
  status: "Info",
  statusLabel: "Submitted",
  approvalDate: "-",
  paymentDate: "-",
  transferType: "Bank to Bank",
  currency: "MMK",
};

type TransferMode = "bank-to-bank" | "bank-to-wallet";

const TRANSFER_MODES: { id: TransferMode; icon: ReactNode; title: string; desc: string }[] = [
  {
    id: "bank-to-bank",
    icon: (
      <svg width="56" height="56" fill="none" viewBox="0 0 56 56">
        <rect width="56" height="56" rx="14" fill="#EEF3FF"/>
        <path d="M14 40V26M20 40V26M36 40V26M42 40V26" stroke="#002C76" strokeWidth="2" strokeLinecap="round"/>
        <path d="M11 26H45" stroke="#002C76" strokeWidth="2" strokeLinecap="round"/>
        <path d="M28 14L45 22H11L28 14Z" fill="#002C76"/>
        <path d="M11 40H45" stroke="#002C76" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Bank to Bank",
    desc: "Transfer payroll funds directly between bank accounts. Suitable for employees with registered bank accounts.",
  },
  {
    id: "bank-to-wallet",
    icon: (
      <svg width="56" height="56" fill="none" viewBox="0 0 56 56">
        <rect width="56" height="56" rx="14" fill="#EEF3FF"/>
        {/* Bank building */}
        <path d="M11 30V21M16 30V21M21 30V21" stroke="#002C76" strokeWidth="2" strokeLinecap="round"/>
        <path d="M8 21H24" stroke="#002C76" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 14L24 20H8L16 14Z" fill="#002C76"/>
        <path d="M8 30H24" stroke="#002C76" strokeWidth="2" strokeLinecap="round"/>
        {/* Arrow */}
        <path d="M26 26H33" stroke="#002C76" strokeWidth="2" strokeLinecap="round" strokeDasharray="2.5 1.5"/>
        <path d="M31 23L34.5 26L31 29" stroke="#002C76" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        {/* Phone/Wallet */}
        <rect x="36" y="17" width="10" height="18" rx="2" stroke="#002C76" strokeWidth="2"/>
        <path d="M39 33H43" stroke="#002C76" strokeWidth="2" strokeLinecap="round"/>
        <path d="M36 21H46" stroke="#002C76" strokeWidth="1.6"/>
        <path d="M36 30H46" stroke="#002C76" strokeWidth="1.6"/>
      </svg>
    ),
    title: "Bank to Wallet",
    desc: "Transfer payroll funds from a bank account to a mobile wallet. Ideal for employees using mobile payment services.",
  },
];

function TransferModeView({ userName, role, onBack, onContinue }: {
  userName: string;
  role: Role;
  onBack: () => void;
  onContinue: (mode: TransferMode) => void;
}) {
  const [selected, setSelected] = useState<TransferMode | null>(null);

  return (
    <div className="bg-[#fafafa] min-h-screen" style={{ minWidth: 1440 }}>
      <div className="h-[104px] w-full sticky top-0 z-10">
        <TopNav userName={userName} role={role} />
      </div>

      <div className="flex" style={{ minHeight: "calc(100vh - 104px)" }}>
        {/* Sidebar */}
        <div className="bg-[#fdfdfd] w-[240px] shrink-0 relative p-[16px] flex flex-col gap-[16px]">
          <div aria-hidden className="absolute border-[#f5f5f5] border-r inset-0 pointer-events-none" />
          <div className="flex flex-col gap-[4px] w-full">
            <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[11px] leading-[18px]">Payroll Services</p>
            <div className="bg-[#f0f5ff] flex gap-[8px] items-center p-[8px] rounded-[8px]">
              <svg width="16" height="16" fill="none" viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="2" stroke="#002C76" strokeWidth="1.3"/><path d="M4 6H12M4 9H9" stroke="#002C76" strokeWidth="1.3" strokeLinecap="round"/></svg>
              <p className="font-['Poppins:regular',sans-serif] text-[#002c76] text-[15px] leading-[24px]">Payroll Instruction</p>
            </div>
          </div>
        </div>

        {/* Main */}
        <div className="flex flex-col flex-1 min-w-0">
          {/* Title bar */}
          <div className="bg-[#fdfdfd] h-[100px] flex items-center px-[24px] py-[16px] w-full">
            <div className="flex flex-col items-start">
              <p className="font-['Poppins:semibold',sans-serif] text-[#4d4d4d] text-[22px] leading-[36px]">Payroll Instruction</p>
              {/* Breadcrumb */}
              <div className="flex gap-[4px] items-center py-[4px]">
                {[
                  { label: "Payroll Services", click: onBack },
                  { label: "Payroll Instruction", click: onBack },
                  { label: "Transfer Mode", click: undefined },
                ].map(({ label, click }, i, arr) => (
                  <div key={label} className="flex items-center gap-[4px]">
                    <p
                      className={`font-['Poppins:regular',sans-serif] text-[13px] leading-[21px] whitespace-nowrap ${click ? "text-[#666] cursor-pointer hover:text-[#002c76]" : "text-[#002c76]"}`}
                      onClick={click}
                    >{label}</p>
                    {i < arr.length - 1 && (
                      <svg width="6" height="10" fill="none" viewBox="0 0 6 10">
                        <path d="M1 1L5 5L1 9" stroke="#666666" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col items-center justify-center flex-1 px-[24px] py-[48px] gap-[40px]">
            {/* Heading */}
            <div className="flex flex-col gap-[8px] items-center text-center">
              <p className="font-['Poppins:semibold',sans-serif] text-[#424242] text-[24px] leading-[36px]">Choose Transfer Mode</p>
              <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[15px] leading-[24px]">Select the transfer type for this payroll instruction to continue.</p>
            </div>

            {/* Mode cards */}
            <div className="flex gap-[24px] w-full" style={{ maxWidth: 860 }}>
              {TRANSFER_MODES.map((m) => {
                const active = selected === m.id;
                return (
                  <button
                    key={m.id}
                    className={`flex-1 flex flex-col gap-[24px] items-start p-[32px] rounded-[16px] border-2 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#002c76] bg-[#f0f5ff] shadow-[0_4px_20px_rgba(0,44,118,0.12)]"
                        : "border-[#e6e6e6] bg-[#fdfdfd] hover:border-[#b0c4e8] hover:bg-[#f8faff] shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                    }`}
                    onClick={() => setSelected(m.id)}
                  >
                    {/* Icon + title */}
                    <div className="flex flex-col gap-[16px] items-start w-full">
                      {m.icon}
                      <p className={`font-['Poppins:semibold',sans-serif] text-[20px] leading-[30px] ${active ? "text-[#002c76]" : "text-[#424242]"}`}>
                        {m.title}
                      </p>
                    </div>
                    {/* Description */}
                    <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[14px] leading-[22px]">{m.desc}</p>
                    {/* Radio indicator */}
                    <div className={`w-[20px] h-[20px] rounded-full border-2 flex items-center justify-center ${active ? "border-[#002c76] bg-[#002c76]" : "border-[#b0b0b0]"}`}>
                      {active && <div className="w-[8px] h-[8px] rounded-full bg-white" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Continue button */}
            <button
              className={`h-[48px] px-[48px] rounded-[8px] font-['Poppins:medium',sans-serif] text-[16px] leading-[26px] transition-colors ${
                selected
                  ? "bg-[#002c76] text-[#fdfdfd] hover:bg-[#001d57] cursor-pointer"
                  : "bg-[#e6e6e6] text-[#b0b0b0] cursor-not-allowed"
              }`}
              disabled={!selected}
              onClick={() => selected && onContinue(selected)}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<"list" | "transfer-mode" | "bank-to-bank" | "bank-to-wallet" | "bulk-upload" | "detail">("list");
  const [cards, setCards] = useState<CardData[]>(DEFAULT_CARDS);
  const [detailCard, setDetailCard] = useState<CardData | null>(null);
  const [role, setRole] = useState<Role>("Checker");
  const [userName, setUserName] = useState("Seint Sinsar Lwin");
  const [showRoleDialog, setShowRoleDialog] = useState(false);
  const [fileChosen, setFileChosen] = useState(false);
  const [validated, setValidated] = useState(false);
  const [modeChangePopup, setModeChangePopup] = useState<"USD" | "MMK" | null>(null);
  const [confirmedMode, setConfirmedMode] = useState<"MMK to MMK" | "USD to USD" | null>(null);
  const MMK_ACCOUNT = "36473646364736473";
  const USD_ACCOUNT = "82946173502819463";

  function handleSubmitted(remark: string) {
    const transferType = Math.random() < 0.5 ? "Bank to Bank" : "Bank to Wallet";
    setCards((prev) => [{ ...PENDING_CARD, remark, transferType }, ...prev]);
    setView("list");
  }

  function handleViewDetail(card: CardData) {
    setDetailCard(card);
    setView("detail");
  }

  function handleCheckerDecision(decision: "Approve" | "Reject", remark: string) {
    if (!detailCard) return;
    const newCard: CardData =
      decision === "Approve"
        ? { ...detailCard, status: "Approve", statusLabel: "Approved", approvalDate: "3 Mar, 2026", paymentDate: "3 Mar 2026", remark }
        : { ...detailCard, status: "Reject", statusLabel: "Rejected", approvalDate: "-", paymentDate: "-", remark };
    setCards((prev) => [newCard, ...prev]);
    toast.success(decision === "Approve" ? "Payroll successfully approved" : "Payroll successfully rejected");
    setView("list");
  }

  const visibleCards = cards;

  if (view === "transfer-mode") {
    return (
      <>
        <Toaster position="top-right" richColors />
        <TransferModeView
          userName={userName}
          role={role}
          onBack={() => setView("list")}
          onContinue={(mode) => setView(mode === "bank-to-bank" ? "bank-to-bank" : "bank-to-wallet")}
        />
      </>
    );
  }

  // ── Mode change popup (USD / MMK) ─────────────────────────────────────────────
  const ModeChangePopup = () => {
    const isUSD = modeChangePopup === "USD";
    const targetMode = isUSD ? "USD to USD" : "MMK to MMK";
    const account = isUSD ? USD_ACCOUNT : MMK_ACCOUNT;
    const currency = isUSD ? "USD" : "MMK";

    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.45)" }}>
        <div className="bg-[#fdfdfd] rounded-[12px] p-[32px] flex flex-col gap-[24px]" style={{ width: 520 }}>
          <div className="flex flex-col gap-[16px] items-center text-center">
            <div className="bg-[#fef7eb] rounded-full flex items-center justify-center size-[64px] shrink-0">
              <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
                <path d="M12 9v4M12 17h.01" stroke="#D28107" strokeWidth="2" strokeLinecap="round"/>
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="#D28107" strokeWidth="2" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className="font-['Poppins:semibold',sans-serif] text-[#424242] text-[18px] leading-[28px]">{currency} Bank Account Change Notice</p>
            <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[14px] leading-[22px]">
              Your disbursement mode will change to{" "}
              <span className="font-['Poppins:semibold',sans-serif] text-[#424242]">{targetMode}</span>.
              Your bank account number will be updated to the following {currency} bank account. Please review and confirm.
            </p>
            <div className="bg-[#f0f5ff] rounded-[8px] p-[16px] w-full text-left">
              <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[12px] leading-[18px] mb-[4px]">{currency} Bank Account Number</p>
              <p className="font-['Poppins:semibold',sans-serif] text-[#002c76] text-[20px] leading-[30px]">{account}</p>
            </div>
          </div>
          <div className="flex gap-[12px] justify-end">
            <button onClick={() => setModeChangePopup(null)}
              className="h-[44px] px-[24px] rounded-[8px] border border-[#b0b0b0] hover:border-[#424242]">
              <p className="font-['Poppins:medium',sans-serif] text-[#666] text-[14px] leading-[23px]">Cancel</p>
            </button>
            <button onClick={() => {
              setConfirmedMode(isUSD ? "USD to USD" : null);
              setModeChangePopup(null);
            }}
              className="h-[44px] px-[24px] bg-[#002c76] hover:bg-[#001d57] rounded-[8px]">
              <p className="font-['Poppins:medium',sans-serif] text-[#fdfdfd] text-[14px] leading-[23px]">Confirm</p>
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (view === "bank-to-bank" || view === "bank-to-wallet") {
    const isWallet = view === "bank-to-wallet";

    const resetBankFlow = () => {
      setFileChosen(false);
      setValidated(false);
      setConfirmedMode(null);
      setModeChangePopup(null);
    };

    const handleBankClick = (e: React.MouseEvent) => {
      const el = e.target as HTMLElement;

      const breadcrumbs = el.closest('[data-name="Breadcrumbs"]');
      if (breadcrumbs) {
        const crumbEl = el.closest("p");
        if (crumbEl && breadcrumbs.contains(crumbEl)) {
          const text = crumbEl.textContent?.trim() ?? "";
          if (text === "Payroll Services" || text === "Payroll Instruction") {
            resetBankFlow();
            setView("list");
            return;
          }
          if (text === "Transfer Mode") {
            resetBankFlow();
            setView("transfer-mode");
            return;
          }
        }
        return;
      }

      // "Choose File" / mode-change buttons use data-name="Button-Box"
      const buttonBox = el.closest('[data-name="Button-Box"]');
      if (buttonBox) {
        const text = buttonBox.textContent?.trim() ?? "";
        if (text === "Choose File")  { setFileChosen(true); return; }
        if (!isWallet && buttonBox.closest('[data-name="Button"]')?.className.includes("w-[200px]")) {
          setModeChangePopup(confirmedMode === "USD to USD" ? "MMK" : "USD");
          return;
        }
        return;
      }

      // "Reset", "Validate", and "Submit" use data-name="Standard Button"
      const stdBtn = el.closest('[data-name="Standard Button"]');
      if (stdBtn) {
        const text = stdBtn.textContent?.trim() ?? "";
        if (text === "Submit" && stdBtn.closest('[data-name="Title"]') && validated) {
          const transferType = isWallet ? "Bank to Wallet" : "Bank to Bank";
          const currency: Currency = confirmedMode === "USD to USD" ? "USD" : "MMK";
          setCards((prev) => [{ ...PENDING_CARD, transferType, currency }, ...prev]);
          toast.success("Successfully submitted to checker", { duration: 3000 });
          resetBankFlow();
          setView("list");
          return;
        }
        if (text === "Reset") {
          setFileChosen(false);
          setValidated(false);
          return;
        }
        if (text === "Validate" && fileChosen && !validated) {
          setValidated(true);
          // Auto-scroll to the table area
          setTimeout(() => {
            const results = document.querySelector('.b2b-wrap [data-name="Results"]');
            if (results) results.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 150);
        }
      }
    };

    return (
      <>
        <Toaster position="top-right" richColors />
        {modeChangePopup && <ModeChangePopup />}
        <div
          className="b2b-wrap"
          data-mode={confirmedMode ?? ""}
          data-file-chosen={fileChosen ? "true" : undefined}
          data-validated={validated ? "true" : undefined}
          data-wallet={isWallet ? "true" : undefined}
          style={{ minHeight: "100vh", position: "relative" }}
          onClick={handleBankClick}
        >
          <style>{`
            /* ── Responsive layout: 100vw = always the current device viewport ── */

            /* Hide embedded navs inside all page roots, but not our TopNav */
            .b2b-wrap [data-name="108"] > [data-name="Top nav"],
            .b2b-wrap [data-name="110"] > [data-name="Top nav"],
            .b2b-wrap [data-name="109"] > [data-name="Top nav"] {
              display: none !important;
            }

            /* Give all page roots a minimum height so absolutely-positioned
               children (Title, Sidebar, content) are actually visible */
            .b2b-wrap [data-name="108"],
            .b2b-wrap [data-name="110"],
            .b2b-wrap [data-name="109"] {
              min-height: 1300px !important;
            }

            /* Shift ALL absolutely-positioned children up by 104px
               (the height of the hidden embedded nav) */
            .b2b-wrap [data-name="Title"] {
              top: 0 !important;
            }
            .b2b-wrap [data-name="Side Navigation"] {
              top: 0 !important;
            }
            /* Content frame: was top:233px → shift up 104px → top:129px */
            .b2b-wrap .w-\\[1158px\\] {
              top: 129px !important;
              width: calc(100vw - 262px) !important;
            }

            /* Content frame (Frame41): was w-[1158px] at left-[262px].
               Fill the viewport after the 262px sidebar — works on any device. */
            .b2b-wrap .w-\\[1158px\\] {
              width: calc(100vw - 262px) !important;
            }

            /* Table: fills 100% of the content frame.
               Scrolls horizontally only when columns exceed available width. */
            .b2b-wrap [data-name="Results"] {
              width: 100% !important;
              overflow-x: auto !important;
              overflow-y: clip !important;
            }

            /* ── Banner: make it flex so Total Amount sits left, Radio sits right ── */
            .b2b-wrap [data-name="Banner"] {
              display: flex !important;
              align-items: center !important;
              justify-content: space-between !important;
              padding: 0 28px !important;
            }
            /* Frame20: dissolve centering wrapper into Banner's flex context */
            .b2b-wrap [data-name="Banner"] > div:last-child {
              display: contents !important;
              position: static !important;
              transform: none !important;
              width: auto !important;
            }
            /* Frame23 (Total Amount): let it shrink to its text */
            .b2b-wrap [data-name="Banner"] > div:last-child > div:first-child {
              flex: 0 0 auto !important;
              width: auto !important;
              height: auto !important;
            }

            /* ── Breadcrumbs: clickable parent crumbs ── */
            .b2b-wrap [data-name="Breadcrumbs"] p.text-\\[\\#666\\] {
              cursor: pointer;
            }
            .b2b-wrap [data-name="Breadcrumbs"] p.text-\\[\\#666\\]:hover {
              color: #002c76 !important;
            }

            /* ── Bank card: "MMK to MMK" disbursement mode text → amber color ── */
            .b2b-wrap div:has(> [data-name="Button"]) > div > p:last-child {
              color: #D28107 !important;
            }

            /* ── Bank to Wallet: hide the Change USD to USD button ──
               The button wrapper has data-name="Button" and w-[200px] (unique to it).
               The Download Sample File button also has data-name="Button" but no w-[200px]. */
            .b2b-wrap[data-wallet="true"] [data-name="Button"].w-\\[200px\\] {
              display: none !important;
            }

            /* ── USD mode: change "MMK to MMK" label on card to "USD to USD" ── */
            .b2b-wrap[data-mode="USD to USD"] div:has(> [data-name="Button"].w-\\[200px\\]) > div > p:last-child {
              color: transparent !important;
              position: relative !important;
            }
            .b2b-wrap[data-mode="USD to USD"] div:has(> [data-name="Button"].w-\\[200px\\]) > div > p:last-child::after {
              content: "USD to USD";
              position: absolute;
              left: 0;
              top: 0;
              color: #D28107 !important;
              white-space: nowrap;
            }

            /* ── USD mode: swap CTA to "Change MMK to MMK" ── */
            .b2b-wrap[data-mode="USD to USD"] [data-name="Button"].w-\\[200px\\] [data-name="Write here"] > p {
              color: transparent !important;
              position: relative !important;
            }
            .b2b-wrap[data-mode="USD to USD"] [data-name="Button"].w-\\[200px\\] [data-name="Write here"] > p::after {
              content: "Change MMK to MMK";
              position: absolute;
              left: 50%;
              top: 50%;
              transform: translate(-50%, -50%);
              color: white !important;
              white-space: nowrap;
            }

            /* ── USD mode: update bank account label and number on card ── */
            .b2b-wrap[data-mode="USD to USD"] [data-name="Frame"] > .absolute.flex-col > p:nth-child(1) {
              color: transparent !important;
              position: relative !important;
            }
            .b2b-wrap[data-mode="USD to USD"] [data-name="Frame"] > .absolute.flex-col > p:nth-child(1)::after {
              content: "Bank Account Number (USD)";
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              color: #fdfdfd !important;
              white-space: nowrap;
            }
            .b2b-wrap[data-mode="USD to USD"] [data-name="Frame"] > .absolute.flex-col > p:nth-child(2) {
              color: transparent !important;
              position: relative !important;
            }
            .b2b-wrap[data-mode="USD to USD"] [data-name="Frame"] > .absolute.flex-col > p:nth-child(2)::after {
              content: "${USD_ACCOUNT}";
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              color: #fdfdfd !important;
              white-space: nowrap;
            }

            /* ── USD mode: banner total amount — 0 USD until file chosen & validated ── */
            .b2b-wrap[data-mode="USD to USD"] [data-name="Banner"] [data-name="Textbox"] + p {
              color: transparent !important;
              position: relative !important;
            }
            .b2b-wrap[data-mode="USD to USD"] [data-name="Banner"] [data-name="Textbox"] + p::after {
              content: "0 USD";
              position: absolute;
              left: 0;
              top: 0;
              color: #fdfdfd !important;
              white-space: nowrap;
            }
            .b2b-wrap[data-mode="USD to USD"][data-file-chosen="true"][data-validated="true"] [data-name="Banner"] [data-name="Textbox"] + p::after {
              content: "150,000,000 USD";
            }

            /* ── Radio stepper: fix positions broken by "absolute contents" ── */
            /* Group5 → XLSX Recorded dot: offset left-29.5+46.5=76, top-15 */
            .b2b-wrap [data-name="radio"] > div > div:nth-child(1) > div {
              left: 76px !important;
              top: 15px !important;
            }
            /* Group5 → XLSX Recorded label: offset left-29.5, top-31 */
            .b2b-wrap [data-name="radio"] > div > div:nth-child(1) > p {
              left: 29.5px !important;
              top: 31px !important;
            }
            /* Group6 → Validation Verify dot: offset left-185+51=236, top-15 */
            .b2b-wrap [data-name="radio"] > div > div:nth-child(2) > div {
              left: 236px !important;
              top: 15px !important;
            }
            /* Group6 → Validation Verify label: offset left-185, top-31 */
            .b2b-wrap [data-name="radio"] > div > div:nth-child(2) > p {
              left: 185px !important;
              top: 31px !important;
            }
          `}</style>
          {/* Disable Reset/Validate when no file chosen */}
          {!fileChosen && (
            <style>{`
              .b2b-wrap [data-name="Standard Button"] {
                pointer-events: none !important;
                opacity: 0.45 !important;
              }
            `}</style>
          )}
          {/* Enable Submit button after validation */}
          {validated && (
            <style>{`
              .b2b-wrap [data-name="Title"] [data-name="Standard Button"] {
                background-color: #002c76 !important;
                cursor: pointer !important;
              }
              .b2b-wrap [data-name="Title"] [data-name="Standard Button"] p {
                color: #fdfdfd !important;
              }
            `}</style>
          )}
          {validated
            ? <BankToBankValidatedPage />
            : fileChosen
              ? <BankToBankFilledPage />
              : <BankToBankPage />
          }
        </div>
      </>
    );
  }

  if (view === "bulk-upload") {
    return (
      <>
        <Toaster position="top-right" richColors />
        <BulkUploadView userName={userName} role={role} onBack={() => setView("list")} onSubmitted={handleSubmitted} />
      </>
    );
  }

  if (view === "detail" && detailCard) {
    return (
      <>
        <Toaster position="top-right" richColors />
        <DetailView
          userName={userName}
          role={role}
          card={detailCard}
          onBack={() => setView("list")}
          onDecision={handleCheckerDecision}
        />
      </>
    );
  }

  return (
    <>
    <Toaster position="top-right" richColors />
    {showRoleDialog && (
      <RoleSwitchDialog
        targetRole={role === "Checker" ? "Maker" : "Checker"}
        onCancel={() => setShowRoleDialog(false)}
        onConfirm={() => {
          if (role === "Checker") {
            setUserName("Alex");
            setRole("Maker");
          } else {
            setUserName("Seint Sinsar Lwin");
            setRole("Checker");
          }
          setShowRoleDialog(false);
        }}
      />
    )}
    <div className="bg-[#fafafa] min-h-screen relative" style={{ minWidth: 1440 }}>

      {/* Top Nav — click profile area to switch role */}
      <div className="h-[104px] w-full sticky top-0 z-10 relative">
        <TopNav userName={userName} role={role} />
        {/* Transparent overlay on the right (profile) side to keep role-switch on click */}
        <div
          className="absolute top-0 right-0 h-full w-[220px] cursor-pointer"
          onClick={() => setShowRoleDialog(true)}
          title="Click to switch role"
        />
      </div>

      <div className="flex" style={{ minHeight: "calc(100vh - 104px)" }}>

        {/* Sidebar */}
        <div className="bg-[#fdfdfd] flex flex-col gap-[16px] p-[16px] relative w-[240px] shrink-0">
          <div aria-hidden className="absolute border-[#f5f5f5] border-r border-solid inset-0 pointer-events-none" />
          {/* Payroll Services section */}
          <div className="flex flex-col gap-[4px] w-full">
            <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[11px] leading-[18px] w-full">Payroll Services</p>
            <div className="bg-[#f0f5ff] flex gap-[8px] items-center p-[8px] rounded-[8px] w-full">
              <div className="flex items-center justify-center p-[4px] size-[24px]">
                <div className="overflow-clip relative size-[16px]">
                  <div className="absolute inset-[9.38%]">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.9998 12.9998">
                      <path d={svgPaths.p15b75180} fill="var(--fill-0, #002C76)" />
                    </svg>
                  </div>
                </div>
              </div>
              <p className="font-['Poppins:regular',sans-serif] text-[#002c76] text-[15px] leading-[24px]">Payroll Instruction</p>
            </div>
          </div>
          {/* Divider */}
          <div className="h-px w-full bg-[#E6E6E6]" />
          {/* Pay Advance section */}
          <div className="flex flex-col gap-[4px] w-full">
            <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[11px] leading-[18px] w-full">Pay Advance</p>
            <div className="flex flex-col gap-[12px] w-full">
              {/* Pay Windows */}
              <div className="flex gap-[8px] items-center p-[8px] rounded-[8px] w-full">
                <div className="flex items-center justify-center p-[4px] size-[24px]">
                  <div className="overflow-clip relative size-[16px]">
                    <div className="absolute inset-[5.27%_5.27%_5.23%_5.21%]">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3238 14.3206">
                        <path d={svgPaths.p34bf4280} fill="var(--fill-0, #424242)" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Poppins:regular',sans-serif] text-[#424242] text-[15px] leading-[24px]">Pay Windows</p>
              </div>
              {/* Employee Upload */}
              <div className="flex gap-[8px] items-center p-[8px] rounded-[8px] w-full">
                <div className="flex items-center justify-center p-[4px] size-[24px]">
                  <div className="overflow-clip relative size-[16px]">
                    <div className="absolute inset-[9.37%]">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13.0001">
                        <path d={svgPaths.p20dd3900} fill="var(--fill-0, #424242)" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Poppins:regular',sans-serif] text-[#424242] text-[15px] leading-[24px]">Employee Upload</p>
              </div>
              {/* Employee */}
              <div className="flex gap-[8px] items-center p-[8px] rounded-[8px] w-full">
                <div className="flex items-center justify-center p-[4px] size-[24px]">
                  <div className="overflow-clip relative size-[16px]">
                    <div className="absolute inset-[9.38%_5.21%]">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3333 13">
                        <path d={svgPaths.p111add80} fill="var(--fill-0, #424242)" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Poppins:regular',sans-serif] text-[#424242] text-[15px] leading-[24px]">Employee</p>
              </div>
              {/* Report */}
              <div className="flex gap-[8px] items-center p-[8px] rounded-[8px] w-full">
                <div className="flex items-center justify-center p-[4px] size-[24px]">
                  <div className="overflow-clip relative size-[16px]">
                    <div className="absolute inset-[5.08%_13.42%]">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.7071 14.3737">
                        <path d={svgPaths.p382a0280} fill="var(--fill-0, #424242)" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="flex-1 font-['Poppins:regular',sans-serif] text-[#424242] text-[15px] leading-[24px]">Report</p>
                <div className="flex items-center justify-center p-[4px] size-[24px]">
                  <div className="relative size-[16px]">
                    <div className="absolute inset-[33.33%_20.83%]">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 5.33333">
                        <path clipRule="evenodd" d={svgPaths.p23cd8f00} fill="var(--fill-0, #424242)" fillRule="evenodd" />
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
          <div className="bg-[#fdfdfd] relative w-full">
            <div className="flex gap-[16px] items-center px-[24px] py-[16px] w-full">
              <div className="flex flex-1 flex-col items-start overflow-clip">
                <div className="flex items-center gap-[8px]">
                  <p className="font-['Poppins:semibold',sans-serif] text-[#4d4d4d] text-[22px] leading-[36px] whitespace-nowrap">Payroll Instruction</p>
                  {/* Help icon */}
                  <div className="flex items-center justify-center p-[4px] rounded-[8px] size-[40px]">
                    <div className="flex items-center justify-center p-[4px] size-[24px]">
                      <div className="overflow-clip relative size-[16px]">
                        <div className="absolute inset-[5.21%]">
                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3333 14.3333">
                            <path d={svgPaths.p3bb18700} fill="var(--fill-0, #002C76)" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Breadcrumbs */}
                <div className="flex gap-[4px] items-center py-[4px]">
                  <p
                    className="font-['Poppins:regular',sans-serif] text-[#666] text-[13px] leading-[21px] whitespace-nowrap cursor-pointer hover:text-[#002c76]"
                    onClick={() => setView("list")}
                  >Payroll Services</p>
                  <div className="flex items-center justify-center p-[4px] size-[24px]">
                    <div className="overflow-clip relative size-[16px]">
                      <div className="absolute inset-[21.88%_34.38%]">
                        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.99992 8.99992">
                          <path d={svgPaths.p1957980} fill="var(--fill-0, #666666)" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <p className="font-['Poppins:regular',sans-serif] text-[#002c76] text-[13px] leading-[21px] whitespace-nowrap">Payroll Instruction</p>
                </div>
              </div>
              {/* Upload button — hidden for Checker */}
              {role === "Maker" && (
              <div className="bg-[#002c76] flex h-[48px] items-center justify-center gap-[4px] px-[16px] py-[8px] rounded-[8px] cursor-pointer" onClick={() => setView("transfer-mode")}>
                <div className="flex items-center justify-center p-[4px] size-[32px]">
                  <div className="overflow-clip relative size-[24px]">
                    <div className="absolute inset-[17.71%]">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.5 15.5">
                        <path d={svgPaths.p15933280} fill="var(--fill-0, #FDFDFD)" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Poppins:medium',sans-serif] text-[#fdfdfd] text-[16px] leading-[26px] whitespace-nowrap">Create Payroll</p>
              </div>
              )}
            </div>
          </div>

          {/* Filter bar */}
          <div className="bg-[#fdfdfd] h-[80px] relative w-full">
            <div className="flex items-center px-[24px] py-[16px] size-full">
              <div className="flex flex-1 gap-[16px] items-center">
                {/* Search */}
                <div className="flex-1 relative rounded-[8px]">
                  <div aria-hidden className="absolute border border-[#eff0f6] border-solid inset-0 pointer-events-none rounded-[8px]" />
                  <div className="flex gap-[8px] items-center px-[16px] py-[10px]">
                    <div className="overflow-clip relative size-[16px]">
                      <div className="absolute inset-[8.33%_12.5%_12.5%_8.33%]">
                        <div className="absolute inset-[-5.92%]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1667 14.1667">
                            <path d={svgPaths.p2009e700} stroke="var(--stroke-0, #666666)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <p className="font-['Poppins:Medium',sans-serif] text-[#666] text-[12px] leading-[16px] whitespace-nowrap">Search your file name</p>
                  </div>
                </div>
                {/* Uploaded Date filter */}
                <div className="flex gap-[8px] items-center px-[16px] py-[10px] relative rounded-[8px] w-[152px]">
                  <div aria-hidden className="absolute border border-[#eff0f6] border-solid inset-0 pointer-events-none rounded-[8px]" />
                  <p className="flex-1 font-['Poppins:Medium',sans-serif] text-[#666] text-[12px] leading-[16px]">Uploaded Date</p>
                  <div className="overflow-clip relative size-[16px]">
                    <div className="absolute inset-[4.17%_8.33%]">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 14.6667">
                        <path d={svgPaths.p11921180} fill="var(--fill-0, #666666)" />
                      </svg>
                    </div>
                  </div>
                </div>
                {/* All Status filter */}
                <div className="flex gap-[8px] items-center justify-center px-[16px] py-[10px] relative rounded-[8px]">
                  <div aria-hidden className="absolute border border-[#eff0f6] border-solid inset-0 pointer-events-none rounded-[8px]" />
                  <div className="overflow-clip relative size-[16px]">
                    <div className="absolute bottom-1/4 left-[16.67%] right-[12.5%] top-1/4">
                      <div className="absolute inset-[-9.38%_-6.62%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 9.5">
                          <path d={svgPaths.p26c7eae0} stroke="var(--stroke-0, #666666)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <p className="font-['Poppins:Medium',sans-serif] text-[#666] text-[12px] leading-[16px] whitespace-nowrap">All Status</p>
                  <div className="overflow-clip relative size-[16px]">
                    <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]">
                      <div className="absolute inset-[-18.75%_-9.38%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.5 5.5">
                          <path d={svgPaths.p14416700} stroke="var(--stroke-0, #666666)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cards list */}
          <div className="flex flex-col gap-[16px] p-[24px]">
            {visibleCards.map((card, i) => (
              <PayrollCard key={i} card={card} onViewDetails={() => handleViewDetail(card)} />
            ))}
          </div>

          {/* Pagination */}
          <div className="bg-[#fdfdfd] mt-auto border-t border-[#f5f5f5]">
            <Pagination />
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
