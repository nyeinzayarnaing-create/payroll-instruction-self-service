import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";
import TopNav from "@/imports/TopNav/index";
import svgPaths1 from "@/imports/1/svg-ss1mqlde4i";
import svgPaths3 from "@/imports/3/svg-0w2htudbqk";
import svgPaths5 from "@/imports/5/svg-u1h27qpjhz";

// ─── Data ─────────────────────────────────────────────────────────────────────

const BANK_ACCOUNTS = [
  { id: "123232343234543213", branch: "404-KAWKAREIK" },
  { id: "234343454345654324", branch: "101-YANGON" },
  { id: "345454565456765435", branch: "202-MANDALAY" },
];

const TABLE_ROWS = [
  { name: "U Aung Aung",  nrc: "12/BAHANA(N)123456", remark: "-" },
  { name: "U Kyaw",       nrc: "12/BAHANA(N)123456", remark: "-" },
  { name: "Daw Aye",      nrc: "12/BAHANA(N)123456", remark: "-" },
  { name: "U Kyaw Kyaw",  nrc: "12/BAHANA(N)123456", remark: "-" },
  { name: "U Khin Mg",    nrc: "12/BAHANA(N)123456", remark: "-" },
  { name: "U Hla",        nrc: "12/BAHANA(N)123456", remark: "Allow Duplicate" },
  { name: "Daw Chit",     nrc: "12/BAHANA(N)123456", remark: "Allow Duplicate" },
  { name: "Daw Chit",     nrc: "12/BAHANA(N)123456", remark: "Allow Duplicate" },
  { name: "Daw Chit",     nrc: "12/BAHANA(N)123456", remark: "Allow Duplicate" },
  { name: "Daw Chit",     nrc: "12/BAHANA(N)123456", remark: "Allow Duplicate" },
];

// ─── Chevron down SVG (reused inline) ────────────────────────────────────────

function ChevronDown({ color = "#666666" }: { color?: string }) {
  return (
    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.99992 4.99992">
      <path d={svgPaths3.p2a326440} fill={color} />
    </svg>
  );
}

// ─── Bank Account Dropdown ────────────────────────────────────────────────────

function BankAccountDropdown({
  selected,
  onSelect,
}: {
  selected: typeof BANK_ACCOUNTS[0] | null;
  onSelect: (acc: typeof BANK_ACCOUNTS[0]) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative w-full">
      {/* Trigger */}
      <div
        className="bg-[#fdfdfd] h-[48px] relative rounded-[8px] w-full cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <div aria-hidden className="absolute border border-[#b0b0b0] inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex gap-[8px] items-center p-[8px] size-full">
          <div className="flex-1 px-[4px]">
            <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[14px] leading-[23px] truncate">
              {selected ? selected.id : "Select Bank Account"}
            </p>
          </div>
          <div className="flex items-center justify-center p-[4px] size-[24px]">
            <div className="overflow-clip relative size-[16px]">
              <div className="absolute inset-[34.38%_21.88%]">
                <ChevronDown />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dropdown list */}
      {open && (
        <div className="absolute left-0 right-0 top-[52px] z-50 bg-[#fdfdfd] rounded-[8px] shadow-[0px_4px_16px_rgba(0,0,0,0.12)] border border-[#e6e6e6] overflow-hidden">
          {BANK_ACCOUNTS.map((acc) => (
            <div
              key={acc.id}
              className={`flex items-center px-[16px] py-[12px] cursor-pointer hover:bg-[#f0f5ff] transition-colors ${selected?.id === acc.id ? "bg-[#f0f5ff]" : ""}`}
              onClick={() => { onSelect(acc); setOpen(false); }}
            >
              <p className="font-['Poppins:regular',sans-serif] text-[#424242] text-[14px] leading-[23px]">{acc.id}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── File upload card (after file selected) ───────────────────────────────────

function FileCard({ name, onRemove }: { name: string; onRemove: () => void }) {
  return (
    <div className="flex flex-col items-center w-full">
      <div className="bg-[#fdfdfd] flex h-[58px] items-start justify-between p-[8px] relative rounded-[8px] w-full max-w-[276px]">
        <div aria-hidden className="absolute border-[#b0b0b0] border-[0.5px] inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-1 gap-[4px] items-start min-w-0">
          {/* File icon */}
          <div className="overflow-clip relative shrink-0 size-[24px]">
            <div className="absolute inset-[8.33%_16.67%]">
              <div className="absolute inset-[-3.25%_-4.06%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.3 21.3">
                  <path d={svgPaths5.p23cd5600} stroke="#1A1A1A" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" />
                </svg>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-[4px] items-start justify-center shrink min-w-0">
            <p className="font-['Poppins:Regular',sans-serif] text-[#0b7ad5] text-[14px] leading-[20px] tracking-[0.1px] truncate max-w-[160px]">{name}</p>
            <div className="flex gap-[4px] items-center">
              <p className="font-['Poppins:Regular',sans-serif] text-[#424242] text-[12px] leading-[20px] tracking-[0.1px] whitespace-nowrap">25.2 MB</p>
              <div className="relative size-[2px]">
                <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 2 2">
                  <circle cx="1" cy="1" fill="#666666" r="1" />
                </svg>
              </div>
              <p className="font-['Poppins:Regular',sans-serif] text-[#008a00] text-[12px] leading-[20px] tracking-[0.1px] whitespace-nowrap">Completed</p>
            </div>
          </div>
        </div>
        <button className="shrink-0 overflow-clip relative size-[24px]" onClick={onRemove}>
          <div className="absolute inset-[29.17%]">
            <div className="absolute inset-[-10%]">
              <svg className="block size-full" fill="none" viewBox="0 0 12 12">
                <path d="M11 1L1 11M1 1L11 11" stroke="#424242" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}

// ─── XLS upload zone ──────────────────────────────────────────────────────────

function XlsZone({ hasFile, onRemove }: { hasFile: boolean; onRemove: () => void }) {
  return (
    <div className="bg-[#f6f9fe] flex flex-col gap-[16px] h-[177px] items-center justify-center relative rounded-[8px] w-full">
      <div aria-hidden className="absolute border border-[#80acf4] border-dashed inset-0 pointer-events-none rounded-[8px]" />
      {/* XLS icon */}
      <div className="h-[50px] relative shrink-0 w-[43px]">
        <div className="absolute bottom-3/4 left-[69.77%] right-0 top-0">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 12.5">
            <path d={svgPaths3.p3f569700} fill="#B0B7BD" />
          </svg>
        </div>
        <div className="absolute inset-[0_0_0_11.63%]">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 38 50">
            <path d={svgPaths3.p319feb00} fill="#E2E5E7" />
          </svg>
        </div>
        <div className="absolute bottom-[56%] left-[77.91%] right-0 top-1/4">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.5 9.5">
            <path d="M9.5 9.5L0 0H9.5V9.5Z" fill="#CAD1D8" />
          </svg>
        </div>
        <div className="absolute bg-[#cad1d8] bottom-[12%] left-[11.63%] right-[13.95%] rounded-br-[2px] top-1/2" />
        <div className="absolute bg-[#008a00] inset-[46%_13.95%_16%_0] rounded-[2px]" />
        <p className="absolute font-semibold inset-[52%_27.91%_18%_18.6%] leading-[14.24px] text-[11.727px] text-white whitespace-nowrap" style={{ fontFamily: "Inter, sans-serif" }}>XLS</p>
      </div>
      {hasFile ? (
        <FileCard name="Royal Distribution....XSL" onRemove={onRemove} />
      ) : (
        <div className="flex flex-col gap-[4px] items-center w-full">
          <p className="font-['Poppins:Medium',sans-serif] text-[rgba(8,8,8,0.96)] text-[16px] leading-[24px] text-center tracking-[0.15px] w-full">Upload XLS File Here</p>
          <div className="flex flex-col h-[40px] items-center justify-center w-[124px]">
            <div className="bg-[#002c76] rounded-[8px] w-full h-full flex items-center justify-center">
              <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-center text-white tracking-[0.15px] whitespace-nowrap">Choose File</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── PDF upload zone ──────────────────────────────────────────────────────────

function PdfZone({ hasFile, onRemove }: { hasFile: boolean; onRemove: () => void }) {
  return (
    <div className="bg-[#f6f9fe] flex flex-col gap-[16px] h-[177px] items-center justify-center relative rounded-[8px] w-full">
      <div aria-hidden className="absolute border border-[#80acf4] border-dashed inset-0 pointer-events-none rounded-[8px]" />
      {/* PDF icon */}
      <div className="h-[50px] w-[43px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 43 50">
          <path d={svgPaths3.p37091e80} fill="#B0B7BD" />
          <path d={svgPaths3.p2f728b80} fill="#E2E5E7" />
          <path d="M43 22L33.5 12.5H43V22Z" fill="#CAD1D8" />
          <path d={svgPaths3.p1520a00} fill="#CAD1D8" />
          <path d={svgPaths3.p95fc780} fill="#F15642" />
          <path d={svgPaths3.p34abd700} fill="white" />
          <path d={svgPaths3.p1ccf15f0} fill="white" />
          <path d={svgPaths3.pa69d280} fill="white" />
        </svg>
      </div>
      {hasFile ? (
        <FileCard name="Instruction Letter 2025. PDF" onRemove={onRemove} />
      ) : (
        <div className="flex flex-col gap-[4px] items-center w-full">
          <p className="font-['Poppins:Medium',sans-serif] text-[rgba(8,8,8,0.96)] text-[16px] leading-[24px] text-center tracking-[0.15px] w-full">Upload PDF File Here</p>
          <div className="flex flex-col h-[40px] items-center justify-center w-[124px]">
            <div className="bg-[#002c76] rounded-[8px] w-full h-full flex items-center justify-center">
              <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-center text-white tracking-[0.15px] whitespace-nowrap">Choose File</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Radio stepper ────────────────────────────────────────────────────────────

function StepDot({ complete }: { complete: boolean }) {
  const outer = complete ? "#008A00" : "#949494";
  const inner = complete ? "#FAFFFA" : "#FDFDFD";
  return (
    <div className="absolute size-[12px]">
      <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 12 12">
        <circle cx="6" cy="6" fill={outer} r="6" />
      </svg>
      <div className="absolute inset-1/4">
        <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 6 6">
          <circle cx="3" cy="3" fill={inner} r="3" />
        </svg>
      </div>
    </div>
  );
}

const STEPS = [
  { dotLeft: 76,    labelLeft: 29.5,  label: "XLSX Recorded",    labelW: 105 },
  { dotLeft: 231.5, labelLeft: 191.5, label: "PDF Checked",      labelW: undefined },
  { dotLeft: 392.5, labelLeft: 341.5, label: "Validation Verify", labelW: undefined },
];

function RadioStepper({ complete }: { complete: boolean }) {
  const lineColor = complete ? "#008a00" : "#d9d9d9";
  const font = complete ? "font-['Poppins:medium',sans-serif]" : "font-['Poppins:regular',sans-serif]";
  return (
    <div className="bg-[#fdfdfd] flex items-end justify-center p-[12px] relative rounded-[20px] size-full" data-name="radio">
      <div className="absolute bg-current h-[2px] rounded-[100px]" style={{ left: 93.5, top: 20, width: 130, color: lineColor, backgroundColor: lineColor }} />
      <div className="absolute h-[2px] rounded-[100px]" style={{ left: 253.5, top: 20, width: 130, backgroundColor: lineColor }} />
      {STEPS.map(({ dotLeft, labelLeft, label, labelW }) => (
        <div key={label}>
          <div className="absolute" style={{ left: dotLeft, top: 15 }}>
            <StepDot complete={complete} />
          </div>
          <p
            className={`absolute ${font} leading-[23px] not-italic text-[#424242] text-[14px]`}
            style={{ left: labelLeft, top: 31, width: labelW, whiteSpace: labelW ? undefined : "nowrap" }}
          >
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}

// ─── Banner ───────────────────────────────────────────────────────────────────

function Banner({ amount, complete }: { amount: string; complete: boolean }) {
  return (
    <div
      className="overflow-clip relative rounded-[8px] h-[120px] w-full shrink-0"
      style={{ backgroundImage: "linear-gradient(91.1301deg, rgb(1, 27, 71) 29.747%, rgb(5, 64, 162) 69.255%, rgb(9, 50, 120) 95.609%)" }}
    >
      {/* Background circles */}
      <div className="absolute left-[465px] size-[674.004px] top-[-178px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 674.004 674.004">
          <circle cx="337.003" cy="337.001" fill="#0646B0" fillOpacity="0.7" opacity="0.5" r="267.278" />
          <circle cx="337.002" cy="337.002" fill="#0C4CB5" fillOpacity="0.7" opacity="0.5" r="337.002" />
          <circle cx="338.938" cy="338.94" fill="#0859DF" fillOpacity="0.3" opacity="0.5" r="172.375" />
        </svg>
      </div>
      <div className="absolute inset-0 flex items-center justify-between px-7">
        {/* Left: Total Amount */}
        <div className="flex flex-col gap-[4px] shrink-0">
          <p className="font-['Poppins:medium',sans-serif] text-[#fdfdfd] text-[14px] leading-[23px] whitespace-nowrap">Total Amount:</p>
          <p className="font-['Poppins:semibold',sans-serif] text-[#fdfdfd] text-[22px] leading-[36px] whitespace-nowrap">{amount}</p>
        </div>
        {/* Right: Radio stepper */}
        <div className="w-[486px] h-[63px] shrink-0">
          <RadioStepper complete={complete} />
        </div>
      </div>
    </div>
  );
}

// ─── Employer Section ─────────────────────────────────────────────────────────

function EmployerSection({
  selected,
  onSelect,
  xlsFile,
  pdfFile,
  onRemoveXls,
  onRemovePdf,
}: {
  selected: typeof BANK_ACCOUNTS[0] | null;
  onSelect: (acc: typeof BANK_ACCOUNTS[0]) => void;
  xlsFile: boolean;
  pdfFile: boolean;
  onRemoveXls: () => void;
  onRemovePdf: () => void;
}) {
  const filled = !!selected;
  const totalCount = filled ? "150" : "0";
  const totalAmount = filled ? "150,000,000 MMK" : "0 MMK";

  return (
    <div className="bg-[#fdfdfd] drop-shadow-[0px_0px_10px_rgba(102,102,102,0.1)] relative rounded-[8px] w-full">
      <div className="flex flex-col gap-[24px] items-start p-[24px]">
        <p className="font-['Poppins:semibold',sans-serif] text-[#002c76] text-[18px] leading-[29px] w-full">Fill your bulk upload form</p>
        <div className="flex gap-[24px] items-start w-full">

          {/* Column 1: Account + Branch + Buttons */}
          <div className="flex flex-1 flex-col gap-[24px] items-start min-w-0">
            {/* Bank Account */}
            <div className="flex flex-col gap-[8px] h-[106px] items-start w-full">
              <div className="flex gap-[4px] items-center font-['Poppins:medium',sans-serif] text-[14px] leading-[23px] whitespace-nowrap">
                <span className="text-[#666]">Debit Bank Account Number</span>
                <span className="text-[#b30909]">*</span>
              </div>
              <BankAccountDropdown selected={selected} onSelect={onSelect} />
            </div>
            {/* Branch */}
            <div className="flex flex-col gap-[8px] items-start w-full">
              <div className="flex gap-[4px] items-center font-['Poppins:medium',sans-serif] text-[#666] text-[14px] leading-[23px] whitespace-nowrap">
                <span>Branch</span><span>*</span>
              </div>
              <div className="h-[48px] relative rounded-[8px] w-full">
                <div aria-hidden className="absolute border border-[#b0b0b0] inset-0 pointer-events-none rounded-[8px]" />
                <div className="flex gap-[4px] items-center px-[12px] py-[8px] size-full">
                  <p className="flex-1 font-['Poppins:regular',sans-serif] text-[#666] text-[14px] leading-[23px] min-w-0">
                    {selected ? selected.branch : "404-KAWKAREIK"}
                  </p>
                  <div className="overflow-clip relative size-[24px]">
                    <div className="absolute inset-[34.38%_21.88%]">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.4999 7.49989">
                        <path d={svgPaths3.p38b684c0} fill="black" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Buttons */}
            <div className="flex gap-[24px] items-start w-full">
              <div className={`flex-1 h-[48px] relative rounded-[8px] flex items-center justify-center ${filled ? "cursor-pointer" : ""}`}>
                <div aria-hidden className={`absolute border inset-0 pointer-events-none rounded-[8px] ${filled ? "border-[#002c76]" : "border-[#f5f5f5]"}`} />
                <p className={`font-['Poppins:medium',sans-serif] text-[16px] leading-[26px] whitespace-nowrap ${filled ? "text-[#002c76]" : "text-[#b0b0b0]"}`}>Reset</p>
              </div>
              <div className={`flex-1 h-[48px] relative rounded-[8px] flex items-center justify-center ${filled ? "bg-[#002c76] cursor-pointer" : "bg-[#f5f5f5]"}`}>
                <p className={`font-['Poppins:medium',sans-serif] text-[16px] leading-[26px] whitespace-nowrap ${filled ? "text-[#fdfdfd]" : "text-[#b0b0b0]"}`}>Validate</p>
              </div>
            </div>
          </div>

          {/* Column 2: Payroll File (XLS) */}
          <div className="flex flex-1 flex-col items-start justify-between self-stretch min-w-0">
            <div className="flex flex-col gap-[8px] items-start w-full">
              <div className="flex gap-[4px] items-center font-['Poppins:medium',sans-serif] text-[#666] text-[14px] leading-[23px] whitespace-nowrap">
                <span>Payroll file</span><span>*</span>
              </div>
              <XlsZone hasFile={xlsFile} onRemove={onRemoveXls} />
            </div>
            <div className="flex flex-col gap-[8px] items-start w-full mt-2">
              <div className="flex gap-[8px] items-center w-full">
                <p className="font-['Poppins:medium',sans-serif] text-[#666] text-[14px] leading-[23px] whitespace-nowrap">Total Count</p>
                <p className="font-['Poppins:medium',sans-serif] text-[#008a00] text-[15px] leading-[24px] whitespace-nowrap">{totalCount}</p>
              </div>
              <div className="flex gap-[8px] items-center w-full">
                <p className="font-['Poppins:medium',sans-serif] text-[#666] text-[14px] leading-[23px] whitespace-nowrap">Detactive Amount:</p>
                <p className="font-['Poppins:medium',sans-serif] text-[#008a00] text-[15px] leading-[24px] whitespace-nowrap">{totalAmount}</p>
              </div>
            </div>
          </div>

          {/* Column 3: Instruction Letter (PDF) */}
          <div className="flex flex-1 flex-col items-start justify-between self-stretch min-w-0">
            <div className="flex flex-col gap-[8px] items-start w-full">
              <div className="flex gap-[4px] items-center font-['Poppins:medium',sans-serif] text-[#666] text-[14px] leading-[23px] whitespace-nowrap">
                <span>Instruction Letter</span><span>*</span>
              </div>
              <PdfZone hasFile={pdfFile} onRemove={onRemovePdf} />
            </div>
            <div className="flex flex-col gap-[8px] items-start w-full mt-2">
              <div className="flex gap-[8px] items-center w-full">
                <p className="font-['Poppins:medium',sans-serif] text-[#666] text-[14px] leading-[23px] whitespace-nowrap">Total Count</p>
                <p className="font-['Poppins:medium',sans-serif] text-[#008a00] text-[15px] leading-[24px] whitespace-nowrap">{totalCount}</p>
              </div>
              <div className="flex gap-[8px] items-center w-full">
                <p className="font-['Poppins:medium',sans-serif] text-[#666] text-[14px] leading-[23px] whitespace-nowrap">Detactive Amount:</p>
                <p className="font-['Poppins:medium',sans-serif] text-[#008a00] text-[15px] leading-[24px] whitespace-nowrap">{totalAmount}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// ─── Notice ───────────────────────────────────────────────────────────────────

function Notice() {
  return (
    <div className="bg-[#f0f5ff] relative rounded-[8px] w-full">
      <div aria-hidden className="absolute border-[#92bafb] border-[0.5px] inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex gap-[10px] items-start p-[16px]">
        <div className="flex items-center justify-center size-[24px] shrink-0">
          <div className="overflow-clip relative size-[24px]">
            <div className="absolute inset-[8.33%]">
              <div className="absolute inset-[-5%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
                  <path d={svgPaths3.p2be53f00} stroke="#002C76" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <p className="flex-1 font-['Poppins:regular',sans-serif] text-[#002c76] text-[14px] leading-[23px] min-w-0">
          <span className="font-['Poppins:Medium',sans-serif]">Important Note:</span>
          {` The selected bank account must precisely match the bank account number documented in the Instruction Letter.`}
        </p>
      </div>
    </div>
  );
}

// ─── Table ────────────────────────────────────────────────────────────────────

function TableArea({ filled }: { filled: boolean }) {
  const colDefs = [
    { header: "No",           width: 52,        render: (_: typeof TABLE_ROWS[0], i: number) => <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[14px] leading-[23px] text-center">{filled ? i + 1 : "‍"}</p> },
    { header: "Name",         width: 190,       render: (r: typeof TABLE_ROWS[0]) => <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[14px] leading-[23px] truncate">{filled ? r.name : "‍"}</p> },
    { header: "Bank Account", width: 180,       render: (r: typeof TABLE_ROWS[0]) => <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[14px] leading-[23px] text-right whitespace-nowrap">{filled ? "123232343234543213" : "‍"}</p> },
    { header: "NRC",          width: 190,       render: (r: typeof TABLE_ROWS[0]) => <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[14px] leading-[23px] text-right whitespace-nowrap">{filled ? r.nrc : "‍"}</p> },
    { header: "Amount",       width: 200,       render: () => <p className="font-['Poppins:regular',sans-serif] text-[#424242] text-[14px] leading-[23px] text-right whitespace-nowrap">{filled ? "15,000,000 MMK" : "‍"}</p> },
    { header: "Remark",       width: undefined, render: (r: typeof TABLE_ROWS[0]) => <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[14px] leading-[23px] truncate">{filled ? r.remark : "‍"}</p> },
  ];

  return (
    <div className="flex flex-col gap-[8px] items-start w-full">
      {/* Valid/Invalid + Download */}
      <div className="flex gap-[16px] items-center w-full">
        <div className="flex flex-1 gap-[12px] items-center min-w-0">
          <p className="font-['Poppins:medium',sans-serif] text-[#4d4d4d] text-[14px] leading-[23px] whitespace-nowrap">
            Valid : <span className="text-[#008a00]">{filled ? "40" : "0"}</span>
          </p>
          <div className="w-px h-[21px] bg-[#B0B0B0]" />
          <p className="font-['Poppins:medium',sans-serif] text-[#4d4d4d] text-[14px] leading-[23px] whitespace-nowrap">
            Invalid : <span className="text-[#b30909]">0</span>
          </p>
        </div>
        <div className={`flex gap-[8px] items-center justify-center px-[14px] py-[16px] rounded-[10px] ${filled ? "" : "opacity-30"}`}>
          <div className="overflow-clip relative size-[24px]">
            <div className="absolute inset-[12.5%]">
              <div className="absolute inset-[-3.89%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.4 19.4">
                  <path d={svgPaths3.p37ee1180} stroke="#002C76" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
                </svg>
              </div>
            </div>
          </div>
          <p className="font-['Poppins:Regular',sans-serif] text-[#002c76] text-[16px] leading-[24px] tracking-[0.5px] whitespace-nowrap">Download Current File</p>
        </div>
      </div>

      {/* Table */}
      <div className="relative w-full border border-[#e6e6e6]">
        <div className="flex items-start overflow-x-auto">
          {colDefs.map((col) => (
            <div
              key={col.header}
              className={`flex flex-col items-start mr-[-1px] ${col.width ? "shrink-0" : "flex-1 min-w-0"}`}
              style={col.width ? { width: col.width } : undefined}
            >
              {/* Header */}
              <div className="bg-[#f0f5ff] relative w-full">
                <div aria-hidden className="absolute border border-[#e6e6e6] inset-0 pointer-events-none" />
                <div className="flex items-center justify-center px-[8px] py-[4px] h-[46px]">
                  <p className="font-['Poppins:medium',sans-serif] text-[#666] text-[14px] leading-[23px] text-center">{col.header}</p>
                </div>
              </div>
              {/* Rows */}
              {TABLE_ROWS.map((row, i) => (
                <div key={i} className="bg-[#fdfdfd] h-[44px] relative w-full">
                  <div aria-hidden className="absolute border-[#e6e6e6] border-b border-l border-r inset-0 pointer-events-none" />
                  <div className="flex items-center px-[16px] py-[10px] size-full">
                    {col.render(row, i)}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Pagination ───────────────────────────────────────────────────────────────

function Pagination() {
  return (
    <div className="flex items-center justify-between px-[24px] py-[8px] w-full">
      <div className="flex gap-[12px] items-center">
        <div className="flex gap-[8px] items-center">
          <p className="font-['Poppins:regular',sans-serif] text-[#666] text-[13px] leading-[21px] whitespace-nowrap">Show</p>
          <div className="flex gap-[4px] h-[25px] items-center justify-center px-[8px] relative rounded-[4px]">
            <div aria-hidden className="absolute border border-[#b0b0b0] inset-0 pointer-events-none rounded-[4px]" />
            <p className="font-['Poppins:medium',sans-serif] text-[#666] text-[12px] leading-[19px] whitespace-nowrap">10</p>
            <div className="overflow-clip relative size-[8px]">
              <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]">
                <div className="absolute inset-[-37.5%_-18.75%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5 3.5">
                    <path d={svgPaths3.p386b1100} stroke="#666666" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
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
        <div className="flex flex-col items-center justify-center relative rounded-[4px] size-[25px]">
          <div aria-hidden className="absolute border border-[#b0b0b0] inset-0 pointer-events-none rounded-[4px]" />
          <svg className="size-[10px]" fill="none" viewBox="0 0 5.5 9.5">
            <path d={svgPaths3.p2db25d10} stroke="#B0B0B0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </svg>
        </div>
        {["1","2","3","4","5"].map((n, i) => (
          <div key={n} className={`flex flex-col items-center justify-center relative rounded-[4px] size-[25px] ${i === 0 ? "bg-[#002c76]" : ""}`}>
            {i !== 0 && <div aria-hidden className="absolute border border-[#b0b0b0] inset-0 pointer-events-none rounded-[4px]" />}
            <p className={`font-['Poppins:medium',sans-serif] text-[12px] leading-[19px] whitespace-nowrap ${i === 0 ? "text-[#fdfdfd]" : "text-[#666]"}`}>{n}</p>
          </div>
        ))}
        <p className="font-['Poppins:medium',sans-serif] text-[#424242] text-[12px] leading-[19px] whitespace-nowrap">......</p>
        <div className="flex flex-col items-center justify-center relative rounded-[4px] size-[25px]">
          <div aria-hidden className="absolute border border-[#b0b0b0] inset-0 pointer-events-none rounded-[4px]" />
          <p className="font-['Poppins:medium',sans-serif] text-[#666] text-[12px] leading-[19px] whitespace-nowrap">15</p>
        </div>
        <div className="flex flex-col items-center justify-center relative rounded-[4px] size-[25px]">
          <div aria-hidden className="absolute border border-[#b0b0b0] inset-0 pointer-events-none rounded-[4px]" />
          <svg className="size-[10px]" fill="none" viewBox="0 0 5.5 9.5">
            <path d={svgPaths3.p265cdb80} stroke="#666666" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

// ─── X close icon path ────────────────────────────────────────────────────────
const X_PATH = "M13.7071 1.70711C14.0976 1.31658 14.0976 0.683418 13.7071 0.292893C13.3166 -0.0976311 12.6834 -0.0976311 12.2929 0.292893L7 5.58579L1.70711 0.292893C1.31658 -0.0976311 0.683418 -0.0976311 0.292893 0.292893C-0.0976311 0.683418 -0.0976311 1.31658 0.292893 1.70711L5.58579 7L0.292893 12.2929C-0.0976311 12.6834 -0.0976311 13.3166 0.292893 13.7071C0.683418 14.0976 1.31658 14.0976 1.70711 13.7071L7 8.41421L12.2929 13.7071C12.6834 14.0976 13.3166 14.0976 13.7071 13.7071C14.0976 13.3166 14.0976 12.6834 13.7071 12.2929L8.41421 7L13.7071 1.70711Z";
const CHEVRON_PATH = "M0.195262 0.195262C0.455612 -0.0650874 0.877722 -0.0650874 1.13807 0.195262L4.66667 3.72386L8.19526 0.195262C8.45561 -0.0650874 8.87772 -0.0650874 9.13807 0.195262C9.39842 0.455612 9.39842 0.877722 9.13807 1.13807L5.13807 5.13807C4.87772 5.39842 4.45561 5.39842 4.19526 5.13807L0.195262 1.13807C-0.0650874 0.877722 -0.0650874 0.455612 0.195262 0.195262Z";

const CHECKERS = ["Ma Hnin Thida (025238)"];

function ChooseCheckerDialog({ onClose, onSubmit }: { onClose: () => void; onSubmit: (remark: string) => void }) {
  const [checkerOpen, setCheckerOpen] = useState(false);
  const [checker, setChecker] = useState("");
  const [remark, setRemark] = useState("");
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function close(e: MouseEvent) {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setCheckerOpen(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const canSubmit = !!checker;

  return (
    /* Backdrop */
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.4)" }}>
      {/* Dialog */}
      <div className="bg-[#fdfdfd] rounded-[8px] p-[24px] flex flex-col gap-[16px] items-end" style={{ width: 573 }}>

        {/* Header */}
        <div className="flex items-start justify-between w-full">
          <p className="font-['Poppins:semibold',sans-serif] text-[#424242] text-[18px] leading-[29px]">Choose Checker</p>
          <button className="flex h-[32px] items-center justify-center p-[4px] shrink-0" onClick={onClose}>
            <div className="relative size-[24px]">
              <div className="absolute inset-[20.83%]">
                <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 14 14">
                  <path d={X_PATH} fill="#B0B0B0" />
                </svg>
              </div>
            </div>
          </button>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-[#E6E6E6]" />

        {/* Checker field */}
        <div className="flex flex-col gap-[8px] w-full">
          <div className="flex gap-[4px] items-center font-['Poppins:medium',sans-serif] text-[#666] text-[14px] leading-[23px]">
            <span>Checker</span><span className="text-[#b30909]">*</span>
          </div>
          <div ref={dropRef} className="relative w-full">
            <div
              className="h-[48px] relative rounded-[8px] w-full cursor-pointer"
              onClick={() => setCheckerOpen(!checkerOpen)}
            >
              <div aria-hidden className="absolute border border-[#b0b0b0] inset-0 pointer-events-none rounded-[8px]" />
              <div className="flex gap-[4px] items-center px-[12px] py-[8px] size-full">
                <p className={`flex-1 font-['Poppins:regular',sans-serif] text-[14px] leading-[23px] ${checker ? "text-[#424242]" : "text-[#b0b0b0]"}`}>
                  {checker || "Select Checker"}
                </p>
                <div className="flex items-center justify-center p-[4px] size-[24px]">
                  <div className="relative size-[16px]">
                    <div className="absolute inset-[33.33%_20.83%]">
                      <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 9.33333 5.33333">
                        <path clipRule="evenodd" d={CHEVRON_PATH} fill="#424242" fillRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {checkerOpen && (
              <div className="absolute left-0 right-0 top-[52px] z-10 bg-[#fdfdfd] rounded-[8px] shadow-[0px_4px_16px_rgba(0,0,0,0.12)] border border-[#e6e6e6] overflow-hidden">
                {CHECKERS.map((c) => (
                  <div
                    key={c}
                    className={`flex items-center px-[16px] py-[12px] cursor-pointer hover:bg-[#f0f5ff] transition-colors ${checker === c ? "bg-[#f0f5ff]" : ""}`}
                    onClick={() => { setChecker(c); setCheckerOpen(false); }}
                  >
                    <p className="font-['Poppins:regular',sans-serif] text-[#424242] text-[14px] leading-[23px]">{c}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Remark field */}
        <div className="flex flex-col gap-[8px] w-full">
          <div className="flex gap-[4px] items-center font-['Poppins:medium',sans-serif] text-[#666] text-[14px] leading-[23px]">
            <span>Remark</span><span className="text-[#b30909]">*</span>
          </div>
          <div className="h-[80px] relative rounded-[8px] w-full">
            <div aria-hidden className="absolute border border-[#b0b0b0] inset-0 pointer-events-none rounded-[8px]" />
            <textarea
              className="size-full px-[12px] py-[8px] font-['Poppins:regular',sans-serif] text-[14px] leading-[23px] text-[#424242] placeholder-[#b0b0b0] bg-transparent resize-none outline-none rounded-[8px]"
              placeholder="Write down remark"
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-[24px] items-center justify-end w-full">
          <button
            className="flex h-[40px] items-center justify-center px-[16px] py-[8px] relative rounded-[8px] w-[130px]"
            onClick={onClose}
          >
            <div aria-hidden className="absolute border border-[#b0b0b0] inset-0 pointer-events-none rounded-[8px]" />
            <p className="font-['Poppins:medium',sans-serif] text-[#666] text-[14px] leading-[23px] whitespace-nowrap">Cancel</p>
          </button>
          <button
            className={`h-[40px] rounded-[8px] w-[130px] flex items-center justify-center transition-opacity ${canSubmit ? "bg-[#002c76] cursor-pointer" : "bg-[#002c76] opacity-40 cursor-not-allowed"}`}
            disabled={!canSubmit}
            onClick={() => onSubmit(remark)}
          >
            <p className="font-['Poppins:medium',sans-serif] text-[#fdfdfd] text-[14px] leading-[23px] whitespace-nowrap">Submit</p>
          </button>
        </div>

      </div>
    </div>
  );
}

// ─── Full Bulk Upload view ─────────────────────────────────────────────────────

export default function BulkUploadView({ userName, role, onBack, onSubmitted }: {
  userName: string;
  role: "Maker" | "Checker";
  onBack: () => void;
  onSubmitted: (remark: string) => void;
}) {
  const [selectedAccount, setSelectedAccount] = useState<typeof BANK_ACCOUNTS[0] | null>(null);
  const [xlsFile, setXlsFile] = useState(false);
  const [pdfFile, setPdfFile] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [pendingRemark, setPendingRemark] = useState("");

  function handleSelectAccount(acc: typeof BANK_ACCOUNTS[0]) {
    setSelectedAccount(acc);
    setXlsFile(true);
    setPdfFile(true);
  }

  function handleDialogSubmit(remark: string) {
    setPendingRemark(remark);
    setShowDialog(false);
    toast.success("Successfully submitted to checker", { duration: 3000 });
    setTimeout(() => onSubmitted(remark), 300);
  }

  const filled = !!selectedAccount;
  const bannerAmount = filled ? "150,000,000 MMK" : "0 MMK";

  return (
    <>
    {showDialog && (
      <ChooseCheckerDialog
        onClose={() => setShowDialog(false)}
        onSubmit={(remark) => handleDialogSubmit(remark)}
      />
    )}
    <div className="bg-[#fafafa] min-h-screen" style={{ minWidth: 1440 }}>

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
          <div className="bg-[#fdfdfd] flex gap-[16px] items-center h-[100px] px-[24px] py-[16px] w-full">
            <div className="flex flex-1 flex-col items-start overflow-clip min-w-0">
              <p className="font-['Poppins:semibold',sans-serif] text-[#4d4d4d] text-[22px] leading-[36px] whitespace-nowrap">Payroll Instruction</p>
              <div className="flex gap-[4px] items-center py-[4px]">
                {[
                  { label: "Payroll Services", onClick: onBack },
                  { label: "Payroll Instruction", onClick: onBack },
                  { label: "Bulk Upload", onClick: undefined },
                ].map(({ label, onClick }, i, arr) => (
                  <div key={label} className="flex items-center gap-[4px]">
                    <p
                      className={`font-['Poppins:regular',sans-serif] text-[13px] leading-[21px] whitespace-nowrap ${onClick ? "text-[#666] cursor-pointer hover:text-[#002c76]" : "text-[#002c76]"}`}
                      onClick={onClick}
                    >{label}</p>
                    {i < arr.length - 1 && (
                      <div className="flex items-center justify-center p-[4px] size-[24px]">
                        <div className="overflow-clip relative size-[16px]">
                          <div className="absolute inset-[21.88%_34.38%]">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.99992 8.99992">
                              <path d={svgPaths1.p1957980} fill="#666666" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-[8px] items-center justify-center p-[16px] rounded-[10px]">
              <div className="overflow-clip relative size-[24px]">
                <div className="absolute inset-[12.5%]">
                  <div className="absolute inset-[-3.89%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.4 19.4">
                      <path d={svgPaths3.p37ee1180} stroke="#002C76" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
                    </svg>
                  </div>
                </div>
              </div>
              <p className="font-['Poppins:Regular',sans-serif] text-[#002c76] text-[16px] leading-[24px] tracking-[0.5px] whitespace-nowrap">Download Sample File</p>
            </div>
            <div
              className={`flex h-[48px] items-center justify-center px-[16px] py-[8px] rounded-[8px] ${filled ? "bg-[#002c76] cursor-pointer" : "bg-[#f5f5f5]"}`}
              onClick={() => filled && setShowDialog(true)}
            >
              <p className={`font-['Poppins:medium',sans-serif] text-[16px] leading-[26px] whitespace-nowrap ${filled ? "text-[#fdfdfd]" : "text-[#b0b0b0]"}`}>Upload</p>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-[16px] p-[24px] flex-1">
            <div className="flex flex-col gap-[16px] items-end w-full">
              <EmployerSection
                selected={selectedAccount}
                onSelect={handleSelectAccount}
                xlsFile={xlsFile}
                pdfFile={pdfFile}
                onRemoveXls={() => setXlsFile(false)}
                onRemovePdf={() => setPdfFile(false)}
              />
              <Notice />
              <div className="flex flex-col gap-[16px] items-start w-full">
                <Banner amount={bannerAmount} complete={filled} />
                <TableArea filled={filled} />
              </div>
            </div>
            <div className="mt-auto">
              <Pagination />
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
