import svgPaths from "./svg-ss1mqlde4i";
type StatusProps = {
  className?: string;
  state?: "Approve" | "Reject" | "Info" | "Warning" | "Neutral";
  status?: string;
};

function Status({ className, state = "Approve", status = "Status" }: StatusProps) {
  const isInfo = state === "Info";
  const isNeutral = state === "Neutral";
  const isReject = state === "Reject";
  const isWarning = state === "Warning";
  return (
    <div className={className || `content-stretch flex h-[27px] items-center pl-[4px] pr-[12px] py-[4px] relative ${isNeutral ? "bg-[#f5f5f5] rounded-[20px]" : isWarning ? "bg-[#fef7eb] rounded-[20px]" : isInfo ? "bg-[#ecf6fe] rounded-[20px]" : isReject ? "bg-[#fef0f0] rounded-[16px]" : "bg-[#e8fde8] rounded-[20px]"}`}>
      <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[24px]" data-name="Status Icon">
        <div className="relative shrink-0 size-[16px]" data-name="dot">
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center p-[10px] relative size-full">
              <div className="absolute inset-[33.33%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isWarning ? "0 0 8 8" : "0 0 5.33333 5.33333"}>
                  <path d={isWarning ? svgPaths.p8372600 : svgPaths.p37be1300} fill={isNeutral ? "var(--fill-0, #424242)" : isWarning ? "var(--fill-0, black)" : isInfo ? "var(--fill-0, #0B7AD5)" : isReject ? "var(--fill-0, #B30909)" : "var(--fill-0, #008A00)"} id="Vector" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      {state === "Approve" && <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#008a00] text-[12px] text-right whitespace-nowrap">{status}</p>}
      {isReject && <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#b30909] text-[12px] text-right whitespace-nowrap">{status}</p>}
      {isInfo && <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#0b7ad5] text-[12px] text-right whitespace-nowrap">{status}</p>}
      {isWarning && <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#d28107] text-[12px] text-right whitespace-nowrap">{status}</p>}
      {isNeutral && <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#424242] text-[12px] text-right whitespace-nowrap">{status}</p>}
    </div>
  );
}
type UploadedProps = {
  className?: string;
  swp?: "Default" | "After Upload (Bulk)" | "After Upload (Entry))";
};

function Uploaded({ className, swp = "Default" }: UploadedProps) {
  const isAfterUploadBulkOrAfterUploadEntry = ["After Upload (Bulk)", "After Upload (Entry))"].includes(swp);
  const isDefault = swp === "Default";
  return (
    <div className={className || "content-stretch flex flex-col gap-[16px] items-start p-[24px] relative w-[1042px]"}>
      <div className="bg-[#fdfdfd] h-[199px] relative rounded-[16px] shrink-0 w-full" data-name="Pay Cycle/ Card">
        <div aria-hidden className="absolute border border-[#e6e6e6] border-solid inset-0 pointer-events-none rounded-[16px]" />
        <div className="flex flex-col items-end justify-center size-full">
          <div className="content-stretch flex flex-col gap-[16px] items-end justify-center p-[16px] relative size-full">
            <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[597px]">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[29px] not-italic relative shrink-0 text-[#424242] text-[18px] whitespace-nowrap">{`Royal Distribution Co.LTD 's July 2025 Payroll`}</p>
                  </div>
                </div>
                <div className="h-[24px] relative shrink-0 w-[160px]" data-name="More/ Onetime">
                  <div className="absolute content-stretch flex items-center justify-end left-0 top-0 w-[160px]">
                    {isAfterUploadBulkOrAfterUploadEntry && (
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="dots-vertical">
                        <div className="absolute inset-[13.54%_42.71%]" data-name="Vector">
                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.5 17.5">
                            <path d={svgPaths.p39b5e700} fill="var(--fill-0, black)" id="Vector" />
                          </svg>
                        </div>
                      </div>
                    )}
                    {isDefault && (
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="download-01">
                        <div className="absolute inset-[9.38%_9.37%_9.37%_9.37%]" data-name="Vector">
                          <div className="absolute inset-[-3.85%]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
                              <path d={svgPaths.p34ae8b00} fill="var(--fill-0, black)" id="Vector" stroke="var(--stroke-0, #002C76)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-[726px]">
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="coins-stacked-02">
                          <div className="absolute inset-[9.38%_5.21%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 21.5 19.5" : "0 0 14.3333 13"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p3f4c6a00 : svgPaths.p33eb7380} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector " />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Total Amount</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">150,000,000 MMK</p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="calendar-check-01">
                          <div className="absolute inset-[4.17%_8.33%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 20 22" : "0 0 13.3333 14.6667"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p1e4c8800 : svgPaths.p1c06cd40} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector" />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Approval Date</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">{isAfterUploadBulkOrAfterUploadEntry ? "-" : "3 Mar, 2026"}</p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="calendar-plus-02">
                          <div className="absolute inset-[4.17%_8.33%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 20 22" : "0 0 13.3333 14.6667"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p22114f00 : svgPaths.p3ccefa00} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector" />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Payment Date</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">{isAfterUploadBulkOrAfterUploadEntry ? "-" : "3 Mar 2026"}</p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="file-02">
                          <div className="absolute inset-[5.21%_13.54%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 17.5 21.5" : "0 0 11.6667 14.3333"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p3ba96c80 : svgPaths.p220ea180} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector" />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Submit Type</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">{swp === "After Upload (Entry))" ? "Entry Form" : swp === "After Upload (Bulk)" ? "Bulk Upload" : "Bulk Upload"}</p>
                    </div>
                  </div>
                  <Status className={`content-stretch flex h-[27px] items-center pl-[4px] pr-[12px] py-[4px] relative rounded-[20px] shrink-0 ${isAfterUploadBulkOrAfterUploadEntry ? "bg-[#fef7eb]" : "bg-[#e8fde8]"}`} state={isAfterUploadBulkOrAfterUploadEntry ? "Warning" : undefined} status={isAfterUploadBulkOrAfterUploadEntry ? "Pending" : "Approved"} />
                </div>
              </div>
            </div>
            <div className="h-0 relative shrink-0 w-full">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 962 1">
                  <line id="Line 2" stroke="var(--stroke-0, #E6E6E6)" x2="962" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
            <div className="content-stretch flex gap-[16px] items-start justify-end relative shrink-0 w-full">
              <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative">
                <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
                  <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#666] text-[0px] w-[207px]">
                    <span className="leading-[24px] text-[15px]">{`Uploaded Date : `}</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">1</span>
                    <span className="leading-[24px] text-[#424242] text-[15px]">{` `}</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">Mar</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">, 2026</span>
                  </p>
                  <div className="flex h-[14px] items-center justify-center relative shrink-0 w-0">
                    <div className="-rotate-90 flex-none">
                      <div className="h-0 relative w-[14px]">
                        <div className="absolute inset-[-1px_0_0_0]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 1">
                            <line id="Line 3" stroke="var(--stroke-0, #949494)" x2="14" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#666] text-[0px] whitespace-nowrap">
                    <span className="leading-[24px] text-[15px]">{`No. of Transaction: `}</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">20</span>
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
                <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#002c76] text-[15px] whitespace-nowrap">View Details</p>
                <div className="relative shrink-0 size-[16px]" data-name="chevron-right">
                  <div className="absolute inset-[20.83%_33.33%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 8 14" : "0 0 5.33333 9.33333"}>
                      <path clipRule="evenodd" d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p1c6e4d00 : svgPaths.pf3bf470} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #002C76)"} fillRule="evenodd" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#fdfdfd] h-[199px] relative rounded-[16px] shrink-0 w-full" data-name="Pay Cycle/ Card">
        <div aria-hidden className="absolute border border-[#e6e6e6] border-solid inset-0 pointer-events-none rounded-[16px]" />
        <div className="flex flex-col items-end justify-center size-full">
          <div className="content-stretch flex flex-col gap-[16px] items-end justify-center p-[16px] relative size-full">
            <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[597px]">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[29px] not-italic relative shrink-0 text-[#424242] text-[18px] whitespace-nowrap">{`Royal Distribution Co.LTD 's July 2025 Payroll`}</p>
                  </div>
                </div>
                <div className="h-[24px] relative shrink-0 w-[160px]" data-name="More/ Onetime">
                  <div className="absolute content-stretch flex items-center justify-end left-0 top-0 w-[160px]">
                    {isAfterUploadBulkOrAfterUploadEntry && (
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="dots-vertical">
                        <div className="absolute inset-[13.54%_42.71%]" data-name="Vector">
                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.5 17.5">
                            <path d={svgPaths.p39b5e700} fill="var(--fill-0, black)" id="Vector" />
                          </svg>
                        </div>
                      </div>
                    )}
                    {isDefault && (
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="download-01">
                        <div className="absolute inset-[9.38%_9.37%_9.37%_9.37%]" data-name="Vector">
                          <div className="absolute inset-[-3.85%]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
                              <path d={svgPaths.p34ae8b00} fill="var(--fill-0, black)" id="Vector" stroke="var(--stroke-0, #002C76)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-[726px]">
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="coins-stacked-02">
                          <div className="absolute inset-[9.38%_5.21%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 21.5 19.5" : "0 0 14.3333 13"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p3f4c6a00 : svgPaths.p33eb7380} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector " />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Total Amount</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">150,000,000 MMK</p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="calendar-check-01">
                          <div className="absolute inset-[4.17%_8.33%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 20 22" : "0 0 13.3333 14.6667"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p1e4c8800 : svgPaths.p1c06cd40} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector" />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Approval Date</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">{isAfterUploadBulkOrAfterUploadEntry ? "3 Mar, 2026" : "-"}</p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="calendar-plus-02">
                          <div className="absolute inset-[4.17%_8.33%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 20 22" : "0 0 13.3333 14.6667"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p22114f00 : svgPaths.p3ccefa00} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector" />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Payment Date</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">{isAfterUploadBulkOrAfterUploadEntry ? "3 Mar 2026" : "-"}</p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="file-02">
                          <div className="absolute inset-[5.21%_13.54%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 17.5 21.5" : "0 0 11.6667 14.3333"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p3ba96c80 : svgPaths.p220ea180} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector" />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Submit Type</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">{isAfterUploadBulkOrAfterUploadEntry ? "Bulk Upload" : "Entry Form"}</p>
                    </div>
                  </div>
                  <Status className={`content-stretch flex h-[27px] items-center pl-[4px] pr-[12px] py-[4px] relative rounded-[20px] shrink-0 ${isAfterUploadBulkOrAfterUploadEntry ? "bg-[#e8fde8]" : "bg-[#ecf6fe]"}`} state={isDefault ? "Info" : undefined} status={isAfterUploadBulkOrAfterUploadEntry ? "Approved" : "Processing"} />
                </div>
              </div>
            </div>
            <div className="h-0 relative shrink-0 w-full">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 962 1">
                  <line id="Line 2" stroke="var(--stroke-0, #E6E6E6)" x2="962" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
            <div className="content-stretch flex gap-[16px] items-start justify-end relative shrink-0 w-full">
              <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative">
                <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
                  <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#666] text-[0px] w-[207px]">
                    <span className="leading-[24px] text-[15px]">{`Uploaded Date : `}</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">1</span>
                    <span className="leading-[24px] text-[#424242] text-[15px]">{` `}</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">Mar</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">, 2026</span>
                  </p>
                  <div className="flex h-[14px] items-center justify-center relative shrink-0 w-0">
                    <div className="-rotate-90 flex-none">
                      <div className="h-0 relative w-[14px]">
                        <div className="absolute inset-[-1px_0_0_0]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 1">
                            <line id="Line 3" stroke="var(--stroke-0, #949494)" x2="14" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#666] text-[0px] whitespace-nowrap">
                    <span className="leading-[24px] text-[15px]">{`No. of Transaction: `}</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">20</span>
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
                <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#002c76] text-[15px] whitespace-nowrap">View Details</p>
                <div className="relative shrink-0 size-[16px]" data-name="chevron-right">
                  <div className="absolute inset-[20.83%_33.33%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 8 14" : "0 0 5.33333 9.33333"}>
                      <path clipRule="evenodd" d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p1c6e4d00 : svgPaths.pf3bf470} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #002C76)"} fillRule="evenodd" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#fdfdfd] h-[199px] relative rounded-[16px] shrink-0 w-full" data-name="Pay Cycle/ Card">
        <div aria-hidden className="absolute border border-[#e6e6e6] border-solid inset-0 pointer-events-none rounded-[16px]" />
        <div className="flex flex-col items-end justify-center size-full">
          <div className="content-stretch flex flex-col gap-[16px] items-end justify-center p-[16px] relative size-full">
            <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[597px]">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[29px] not-italic relative shrink-0 text-[#424242] text-[18px] whitespace-nowrap">{`Royal Distribution Co.LTD 's July 2025 Payroll`}</p>
                  </div>
                </div>
                <div className="h-[24px] relative shrink-0 w-[160px]" data-name="More/ Onetime">
                  <div className="absolute content-stretch flex items-center justify-end left-0 top-0 w-[160px]">
                    {isAfterUploadBulkOrAfterUploadEntry && (
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="dots-vertical">
                        <div className="absolute inset-[13.54%_42.71%]" data-name="Vector">
                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.5 17.5">
                            <path d={svgPaths.p39b5e700} fill="var(--fill-0, black)" id="Vector" />
                          </svg>
                        </div>
                      </div>
                    )}
                    {isDefault && (
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="download-01">
                        <div className="absolute inset-[9.38%_9.37%_9.37%_9.37%]" data-name="Vector">
                          <div className="absolute inset-[-3.85%]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
                              <path d={svgPaths.p34ae8b00} fill="var(--fill-0, black)" id="Vector" stroke="var(--stroke-0, #002C76)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-[726px]">
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="coins-stacked-02">
                          <div className="absolute inset-[9.38%_5.21%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 21.5 19.5" : "0 0 14.3333 13"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p3f4c6a00 : svgPaths.p33eb7380} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector " />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Total Amount</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">150,000,000 MMK</p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="calendar-check-01">
                          <div className="absolute inset-[4.17%_8.33%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 20 22" : "0 0 13.3333 14.6667"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p1e4c8800 : svgPaths.p1c06cd40} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector" />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Approval Date</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">{isAfterUploadBulkOrAfterUploadEntry ? "-" : "3 Mar 2026"}</p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="calendar-plus-02">
                          <div className="absolute inset-[4.17%_8.33%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 20 22" : "0 0 13.3333 14.6667"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p22114f00 : svgPaths.p3ccefa00} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector" />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Payment Date</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">-</p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="file-02">
                          <div className="absolute inset-[5.21%_13.54%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 17.5 21.5" : "0 0 11.6667 14.3333"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p3ba96c80 : svgPaths.p220ea180} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector" />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Submit Type</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">Entry Form</p>
                    </div>
                  </div>
                  <Status className={`content-stretch flex h-[27px] items-center pl-[4px] pr-[12px] py-[4px] relative shrink-0 ${isAfterUploadBulkOrAfterUploadEntry ? "bg-[#ecf6fe] rounded-[20px]" : "bg-[#fef0f0] rounded-[16px]"}`} state={isAfterUploadBulkOrAfterUploadEntry ? "Info" : "Reject"} status={isAfterUploadBulkOrAfterUploadEntry ? "Processing" : "Rejected"} />
                </div>
              </div>
            </div>
            <div className="h-0 relative shrink-0 w-full">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 962 1">
                  <line id="Line 2" stroke="var(--stroke-0, #E6E6E6)" x2="962" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
            <div className="content-stretch flex gap-[16px] items-start justify-end relative shrink-0 w-full">
              <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative">
                <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
                  <p className={`[word-break:break-word] font-["Poppins:regular",sans-serif] leading-[0] not-italic relative shrink-0 text-[#666] text-[0px] ${isAfterUploadBulkOrAfterUploadEntry ? "w-[207px]" : "whitespace-nowrap"}`}>
                    <span className="leading-[24px] text-[15px]">{`Uploaded Date : `}</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">1</span>
                    <span className="leading-[24px] text-[#424242] text-[15px]">{` `}</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">Mar</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">, 2026</span>
                  </p>
                  <div className="flex h-[14px] items-center justify-center relative shrink-0 w-0">
                    <div className="-rotate-90 flex-none">
                      <div className="h-0 relative w-[14px]">
                        <div className="absolute inset-[-1px_0_0_0]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 1">
                            <line id="Line 3" stroke="var(--stroke-0, #949494)" x2="14" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#666] text-[0px] whitespace-nowrap">
                    <span className="leading-[24px] text-[15px]">{`No. of Transaction: `}</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">20</span>
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
                <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#002c76] text-[15px] whitespace-nowrap">View Details</p>
                <div className="relative shrink-0 size-[16px]" data-name="chevron-right">
                  <div className="absolute inset-[20.83%_33.33%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 8 14" : "0 0 5.33333 9.33333"}>
                      <path clipRule="evenodd" d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p1c6e4d00 : svgPaths.pf3bf470} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #002C76)"} fillRule="evenodd" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#fdfdfd] h-[199px] relative rounded-[16px] shrink-0 w-full" data-name="Pay Cycle/ Card">
        <div aria-hidden className="absolute border border-[#e6e6e6] border-solid inset-0 pointer-events-none rounded-[16px]" />
        <div className="flex flex-col items-end justify-center size-full">
          <div className="content-stretch flex flex-col gap-[16px] items-end justify-center p-[16px] relative size-full">
            <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[597px]">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[29px] not-italic relative shrink-0 text-[#424242] text-[18px] whitespace-nowrap">{`Royal Distribution Co.LTD 's July 2025 Payroll`}</p>
                  </div>
                </div>
                <div className="h-[24px] relative shrink-0 w-[160px]" data-name="More/ Onetime">
                  <div className="absolute content-stretch flex items-center justify-end left-0 top-0 w-[160px]">
                    {isAfterUploadBulkOrAfterUploadEntry && (
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="dots-vertical">
                        <div className="absolute inset-[13.54%_42.71%]" data-name="Vector">
                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.5 17.5">
                            <path d={svgPaths.p39b5e700} fill="var(--fill-0, black)" id="Vector" />
                          </svg>
                        </div>
                      </div>
                    )}
                    {isDefault && (
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="download-01">
                        <div className="absolute inset-[9.38%_9.37%_9.37%_9.37%]" data-name="Vector">
                          <div className="absolute inset-[-3.85%]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
                              <path d={svgPaths.p34ae8b00} fill="var(--fill-0, black)" id="Vector" stroke="var(--stroke-0, #002C76)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-[726px]">
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="coins-stacked-02">
                          <div className="absolute inset-[9.38%_5.21%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 21.5 19.5" : "0 0 14.3333 13"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p3f4c6a00 : svgPaths.p33eb7380} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector " />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Total Amount</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">150,000,000 MMK</p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="calendar-check-01">
                          <div className="absolute inset-[4.17%_8.33%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 20 22" : "0 0 13.3333 14.6667"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p1e4c8800 : svgPaths.p1c06cd40} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector" />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Approval Date</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">{isAfterUploadBulkOrAfterUploadEntry ? "3 Mar 2026" : "-"}</p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="calendar-plus-02">
                          <div className="absolute inset-[4.17%_8.33%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 20 22" : "0 0 13.3333 14.6667"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p22114f00 : svgPaths.p3ccefa00} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector" />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Payment Date</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">-</p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="file-02">
                          <div className="absolute inset-[5.21%_13.54%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 17.5 21.5" : "0 0 11.6667 14.3333"}>
                              <path d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p3ba96c80 : svgPaths.p220ea180} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector" />
                            </svg>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Submit Type</p>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">{isAfterUploadBulkOrAfterUploadEntry ? "Entry Form" : "Bulk Upload"}</p>
                    </div>
                  </div>
                  <Status className={`content-stretch flex h-[27px] items-center pl-[4px] pr-[12px] py-[4px] relative shrink-0 ${isAfterUploadBulkOrAfterUploadEntry ? "bg-[#fef0f0] rounded-[16px]" : "bg-[#f5f5f5] rounded-[20px]"}`} state={isAfterUploadBulkOrAfterUploadEntry ? "Reject" : "Neutral"} status={isAfterUploadBulkOrAfterUploadEntry ? "Rejected" : "Cancel"} />
                </div>
              </div>
            </div>
            <div className="h-0 relative shrink-0 w-full">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 962 1">
                  <line id="Line 2" stroke="var(--stroke-0, #E6E6E6)" x2="962" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
            <div className="content-stretch flex gap-[16px] items-start justify-end relative shrink-0 w-full">
              <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative">
                <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
                  <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#666] text-[0px] whitespace-nowrap">
                    <span className="leading-[24px] text-[15px]">{`Uploaded Date : `}</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">1</span>
                    <span className="leading-[24px] text-[#424242] text-[15px]">{` `}</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">Mar</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">{isAfterUploadBulkOrAfterUploadEntry ? ", 2026" : " 2026"}</span>
                  </p>
                  <div className="flex h-[14px] items-center justify-center relative shrink-0 w-0">
                    <div className="-rotate-90 flex-none">
                      <div className="h-0 relative w-[14px]">
                        <div className="absolute inset-[-1px_0_0_0]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 1">
                            <line id="Line 3" stroke="var(--stroke-0, #949494)" x2="14" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#666] text-[0px] whitespace-nowrap">
                    <span className="leading-[24px] text-[15px]">{`No. of Transaction: `}</span>
                    <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">20</span>
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
                <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#002c76] text-[15px] whitespace-nowrap">View Details</p>
                <div className="relative shrink-0 size-[16px]" data-name="chevron-right">
                  <div className="absolute inset-[20.83%_33.33%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isAfterUploadBulkOrAfterUploadEntry ? "0 0 8 14" : "0 0 5.33333 9.33333"}>
                      <path clipRule="evenodd" d={isAfterUploadBulkOrAfterUploadEntry ? svgPaths.p1c6e4d00 : svgPaths.pf3bf470} fill={isAfterUploadBulkOrAfterUploadEntry ? "var(--fill-0, black)" : "var(--fill-0, #002C76)"} fillRule="evenodd" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isAfterUploadBulkOrAfterUploadEntry && (
        <div className="bg-[#fdfdfd] h-[199px] relative rounded-[16px] shrink-0 w-full" data-name="Pay Cycle/ Card">
          <div aria-hidden className="absolute border border-[#e6e6e6] border-solid inset-0 pointer-events-none rounded-[16px]" />
          <div className="flex flex-col items-end justify-center size-full">
            <div className="content-stretch flex flex-col gap-[16px] items-end justify-center p-[16px] relative size-full">
              <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
                <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                  <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[597px]">
                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
                      <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[29px] not-italic relative shrink-0 text-[#424242] text-[18px] whitespace-nowrap">{`Royal Distribution Co.LTD 's July 2025 Payroll`}</p>
                    </div>
                  </div>
                  <div className="h-[24px] relative shrink-0 w-[160px]" data-name="More/ Onetime">
                    <div className="absolute content-stretch flex items-center justify-end left-0 top-0 w-[160px]">
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="dots-vertical">
                        <div className="absolute inset-[13.54%_42.71%]" data-name="Vector">
                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.5 17.5">
                            <path d={svgPaths.p39b5e700} fill="var(--fill-0, black)" id="Vector" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[726px]">
                      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                        <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="coins-stacked-02">
                            <div className="absolute inset-[9.38%_5.21%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.5 19.5">
                                <path d={svgPaths.p3f4c6a00} fill="var(--fill-0, black)" id="Vector " />
                              </svg>
                            </div>
                          </div>
                          <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Total Amount</p>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">150,000,000 MMK</p>
                      </div>
                      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                        <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="calendar-check-01">
                            <div className="absolute inset-[4.17%_8.33%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 22">
                                <path d={svgPaths.p1e4c8800} fill="var(--fill-0, black)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                          <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Approval Date</p>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">-</p>
                      </div>
                      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                        <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="calendar-plus-02">
                            <div className="absolute inset-[4.17%_8.33%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 22">
                                <path d={svgPaths.p22114f00} fill="var(--fill-0, black)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                          <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Payment Date</p>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">-</p>
                      </div>
                      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                        <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="file-02">
                            <div className="absolute inset-[5.21%_13.54%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 21.5">
                                <path d={svgPaths.p3ba96c80} fill="var(--fill-0, black)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                          <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#666] text-[15px] whitespace-nowrap">Submit Type</p>
                        </div>
                        <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#424242] text-[16px] whitespace-nowrap">Bulk Upload</p>
                      </div>
                    </div>
                    <Status className="bg-[#f5f5f5] content-stretch flex h-[27px] items-center pl-[4px] pr-[12px] py-[4px] relative rounded-[20px] shrink-0" state="Neutral" status="Cancel" />
                  </div>
                </div>
              </div>
              <div className="h-0 relative shrink-0 w-full">
                <div className="absolute inset-[-1px_0_0_0]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 962 1">
                    <line id="Line 2" stroke="var(--stroke-0, #E6E6E6)" x2="962" y1="0.5" y2="0.5" />
                  </svg>
                </div>
              </div>
              <div className="content-stretch flex gap-[16px] items-start justify-end relative shrink-0 w-full">
                <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative">
                  <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
                    <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#666] text-[0px] whitespace-nowrap">
                      <span className="leading-[24px] text-[15px]">{`Uploaded Date : `}</span>
                      <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">1</span>
                      <span className="leading-[24px] text-[#424242] text-[15px]">{` `}</span>
                      <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">Mar</span>
                      <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">{` 2026`}</span>
                    </p>
                    <div className="flex h-[14px] items-center justify-center relative shrink-0 w-0">
                      <div className="-rotate-90 flex-none">
                        <div className="h-0 relative w-[14px]">
                          <div className="absolute inset-[-1px_0_0_0]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 1">
                              <line id="Line 3" stroke="var(--stroke-0, #949494)" x2="14" y1="0.5" y2="0.5" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#666] text-[0px] whitespace-nowrap">
                      <span className="leading-[24px] text-[15px]">{`No. of Transaction: `}</span>
                      <span className="font-['Poppins:Medium',sans-serif] leading-[24px] text-[#424242] text-[15px]">20</span>
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
                  <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#002c76] text-[15px] whitespace-nowrap">View Details</p>
                  <div className="relative shrink-0 size-[16px]" data-name="chevron-right">
                    <div className="absolute inset-[20.83%_33.33%]" data-name="Vector">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
                        <path clipRule="evenodd" d={svgPaths.p1c6e4d00} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
type BreadcrumbsProps = {
  className?: string;
  count?: "1" | "2" | "3" | "4" | "5";
  page?: string;
  page1?: string;
  page2?: string;
  page3?: string;
  page4?: string;
  page5?: string;
};

function Breadcrumbs({ className, count = "1", page = "Breadcrumbs", page1 = "Breadcrumbs", page2 = "Breadcrumbs", page3 = "Breadcrumbs", page4 = "Breadcrumbs", page5 = "Breadcrumbs" }: BreadcrumbsProps) {
  const is2Or3Or4Or5 = ["2", "3", "4", "5"].includes(count);
  const is3Or4Or5 = ["3", "4", "5"].includes(count);
  const is4Or5 = ["4", "5"].includes(count);
  const is5 = count === "5";
  return (
    <div className={className || `content-stretch flex items-center justify-center pr-[8px] py-[4px] relative ${is2Or3Or4Or5 ? "gap-[4px]" : ""}`}>
      {is2Or3Or4Or5 && (
        <>
          <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#666] text-[13px] whitespace-nowrap">{page1}</p>
          <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[24px]" data-name="Icon Wrapper">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-right">
              <div className="absolute inset-[21.88%_34.38%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={is3Or4Or5 ? "0 0 7.49989 13.4999" : "0 0 4.99992 8.99992"}>
                  <path d={is3Or4Or5 ? svgPaths.p3da27e80 : svgPaths.p1957980} fill={is3Or4Or5 ? "var(--fill-0, black)" : "var(--fill-0, #666666)"} id="Vector" />
                </svg>
              </div>
            </div>
          </div>
        </>
      )}
      {is3Or4Or5 && (
        <>
          <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#666] text-[13px] whitespace-nowrap">{page2}</p>
          <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[24px]" data-name="Icon Wrapper">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-right">
              <div className="absolute inset-[21.88%_34.38%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49989 13.4999">
                  <path d={svgPaths.p3da27e80} fill="var(--fill-0, black)" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
        </>
      )}
      {is4Or5 && (
        <>
          <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#666] text-[13px] whitespace-nowrap">{page3}</p>
          <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[24px]" data-name="Icon Wrapper">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-right">
              <div className="absolute inset-[21.88%_34.38%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49989 13.4999">
                  <path d={svgPaths.p3da27e80} fill="var(--fill-0, black)" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
        </>
      )}
      {count === "1" && <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#002c76] text-[13px] whitespace-nowrap">{page}</p>}
      {count === "2" && <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#002c76] text-[13px] whitespace-nowrap">{page2}</p>}
      {count === "3" && <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#002c76] text-[13px] whitespace-nowrap">{page3}</p>}
      {count === "4" && <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#002c76] text-[13px] whitespace-nowrap">{page4}</p>}
      {is5 && (
        <>
          <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#666] text-[13px] whitespace-nowrap">{page4}</p>
          <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[24px]" data-name="Icon Wrapper">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-right">
              <div className="absolute inset-[21.88%_34.38%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49989 13.4999">
                  <path d={svgPaths.p3da27e80} fill="var(--fill-0, black)" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#002c76] text-[13px] whitespace-nowrap">{page5}</p>
        </>
      )}
    </div>
  );
}
type NoProps = {
  className?: string;
  pageNumber?: string;
  state?: "Active" | "Default";
};

function No({ className, pageNumber = "1", state = "Default" }: NoProps) {
  const isActive = state === "Active";
  const isDefault = state === "Default";
  return (
    <div className={className || `content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[4px] size-[25px] ${isActive ? "bg-[#002c76]" : ""}`}>
      {isDefault && (
        <>
          <div aria-hidden className="absolute border border-[#b0b0b0] border-solid inset-0 pointer-events-none rounded-[4px]" />
          <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap">{pageNumber}</p>
        </>
      )}
      {isActive && <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#fdfdfd] text-[12px] whitespace-nowrap">{pageNumber}</p>}
    </div>
  );
}

function Pagination({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex h-[71px] items-center justify-between px-[24px] py-[16px] relative w-[1140px]"} data-name="Pagination">
      <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Line Count">
        <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Entries">
          <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#666] text-[13px] whitespace-nowrap">Show</p>
          <div className="content-stretch flex gap-[4px] h-[25px] items-center justify-center px-[8px] py-[10px] relative rounded-[4px] shrink-0" data-name="No.">
            <div aria-hidden className="absolute border border-[#b0b0b0] border-solid inset-0 pointer-events-none rounded-[4px]" />
            <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap">10</p>
            <div className="overflow-clip relative shrink-0 size-[8px]" data-name="chevron-down">
              <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                <div className="absolute inset-[-37.5%_-18.75%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5 3.5">
                    <path d={svgPaths.p386b1100} id="Vector" stroke="var(--stroke-0, #666666)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#666] text-[13px] whitespace-nowrap">entries</p>
        </div>
        <div className="flex h-[25px] items-center justify-center relative shrink-0 w-0">
          <div className="flex-none rotate-90">
            <div className="h-0 relative w-[25px]">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 1">
                  <line id="Line 1" stroke="var(--stroke-0, #B0B0B0)" x2="25" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#666] text-[13px] whitespace-nowrap">Total : 150</p>
      </div>
      <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Page No.">
        <div className="content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[4px] shrink-0 size-[25px]" data-name="No.">
          <div aria-hidden className="absolute border border-[#b0b0b0] border-solid inset-0 pointer-events-none rounded-[4px]" />
          <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[24px]" data-name="Icon Wrapper">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-left">
              <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Vector">
                <div className="absolute inset-[-9.38%_-18.75%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5 9.5">
                    <path d={svgPaths.p2db25d10} id="Vector" stroke="var(--stroke-0, #B0B0B0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <No className="bg-[#002c76] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[4px] shrink-0 size-[25px]" state="Active" />
        <No className="content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[4px] shrink-0 size-[25px]" pageNumber="2" />
        <No className="content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[4px] shrink-0 size-[25px]" pageNumber="3" />
        <No className="content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[4px] shrink-0 size-[25px]" pageNumber="4" />
        <No className="content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[4px] shrink-0 size-[25px]" pageNumber="5" />
        <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#424242] text-[12px] whitespace-nowrap">......</p>
        <No className="content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[4px] shrink-0 size-[25px]" pageNumber="15" />
        <div className="content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[4px] shrink-0 size-[25px]" data-name="No.">
          <div aria-hidden className="absolute border border-[#b0b0b0] border-solid inset-0 pointer-events-none rounded-[4px]" />
          <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[24px]" data-name="Icon Wrapper">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-right">
              <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Vector">
                <div className="absolute inset-[-9.38%_-18.75%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5 9.5">
                    <path d={svgPaths.p265cdb80} id="Vector" stroke="var(--stroke-0, #666666)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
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

export default function Component({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[#fafafa] h-[1261px] relative w-[1440px]"} data-name="1">
      <div className="absolute content-stretch flex flex-col h-[1157px] items-start left-0 top-[104px]" data-name="Side Navigation">
        <div className="bg-[#fdfdfd] content-stretch flex flex-col gap-[16px] h-[920px] items-start p-[16px] relative shrink-0 w-[240px]" data-name="Side Navigation">
          <div aria-hidden className="absolute border-[#f5f5f5] border-r border-solid inset-0 pointer-events-none" />
          <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Main Menu Count">
            <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#666] text-[11px] w-full">Payroll Services</p>
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
              <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Main Menu 1">
                <div className="bg-[#f0f5ff] flex-[1_0_0] min-w-px relative rounded-[8px]" data-name="Menu">
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
                      <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[24px]" data-name="Leading Icon">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="notification-text">
                          <div className="absolute inset-[9.38%_9.38%_9.37%_9.37%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.9998 12.9998">
                              <path d={svgPaths.p15b75180} fill="var(--fill-0, #002C76)" id="Vector" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:regular',sans-serif] leading-[24px] min-w-px not-italic relative text-[#002c76] text-[15px]">{`Payroll Instruction `}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="h-0 relative shrink-0 w-full">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 208 1">
                <line id="Line 2" stroke="var(--stroke-0, #E6E6E6)" x2="208" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Main Menu Count">
            <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#666] text-[11px] w-full">Pay Advance</p>
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
              <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Main Menu 1">
                <div className="flex-[1_0_0] min-w-px relative rounded-[8px]" data-name="Menu">
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
                      <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[24px]" data-name="Leading Icon">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="pie-chart-01">
                          <div className="absolute inset-[5.27%_5.27%_5.23%_5.21%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3238 14.3206">
                              <path d={svgPaths.p34bf4280} fill="var(--fill-0, #424242)" id="Vector" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:regular',sans-serif] leading-[24px] min-w-px not-italic relative text-[#424242] text-[15px]">Pay Windows</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Main Menu 4">
                <div className="flex-[1_0_0] min-w-px relative rounded-[8px]" data-name="Menu">
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
                      <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[24px]" data-name="Leading Icon">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="upload-01">
                          <div className="absolute inset-[9.37%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13.0001">
                              <path d={svgPaths.p20dd3900} fill="var(--fill-0, #424242)" id="Vector" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:regular',sans-serif] leading-[24px] min-w-px not-italic relative text-[#424242] text-[15px]">Employee Upload</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Main Menu 2">
                <div className="flex-[1_0_0] min-w-px relative rounded-[8px]" data-name="Menu">
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
                      <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[24px]" data-name="Leading Icon">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="users-01">
                          <div className="absolute inset-[9.38%_5.21%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3333 13">
                              <path d={svgPaths.p111add80} fill="var(--fill-0, #424242)" id="Vector" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:regular',sans-serif] leading-[24px] min-w-px not-italic relative text-[#424242] text-[15px]">Employee</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Main Menu 3">
                <div className="content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0 w-[220px]" data-name="Menu">
                  <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[24px]" data-name="Leading Icon">
                    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="file-07">
                      <div className="absolute inset-[5.08%_13.42%]" data-name="Vector">
                        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.7071 14.3737">
                          <path d={svgPaths.p382a0280} fill="var(--fill-0, #424242)" id="Vector" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:regular',sans-serif] leading-[24px] min-w-px not-italic relative text-[#424242] text-[15px]">Report</p>
                  <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[24px]" data-name="Trailing Icon">
                    <div className="relative shrink-0 size-[16px]" data-name="chevron-down">
                      <div className="absolute inset-[33.33%_20.83%]" data-name="Vector">
                        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 5.33333">
                          <path clipRule="evenodd" d={svgPaths.p23cd8f00} fill="var(--fill-0, #424242)" fillRule="evenodd" id="Vector" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[#fdfdfd] content-stretch flex h-[104px] items-center justify-between left-1/2 px-[24px] top-0 w-[1440px]" data-name="Top nav">
        <div aria-hidden className="absolute border-[#f5f5f5] border-b border-solid inset-0 pointer-events-none" />
        <div className="content-stretch flex flex-[1_0_0] gap-[16px] h-[80px] items-center min-w-px relative">
          <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[32px]" data-name="Icon Wrapper">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="menu-01">
              <div className="absolute inset-[21.88%_9.38%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 13.5">
                  <path d={svgPaths.p22a74200} fill="var(--fill-0, #424242)" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[60px] items-center relative shrink-0" data-name="Logo Placeholder">
            <div className="h-full overflow-clip relative shrink-0 w-[276.545px]" data-name="Style=Color">
              <div className="absolute inset-[25.36%_79.88%_0_0]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 55.649 44.7858">
                  <path d={svgPaths.p2590d480} fill="var(--fill-0, #002C76)" id="Vector" />
                </svg>
              </div>
              <div className="absolute inset-[0_79.88%_25.36%_0]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 55.649 44.7858">
                  <path d={svgPaths.p2fa38400} fill="var(--fill-0, #B51F26)" id="Vector" />
                </svg>
              </div>
              <div className="absolute inset-[32.29%_0.05%_25.14%_23.19%]" data-name="Group">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 333.885 42.5728">
                  <g id="Group">
                    <path d={svgPaths.p1beff780} fill="var(--fill-0, #B51F26)" id="Vector" />
                    <path d={svgPaths.pd5bb300} fill="var(--fill-0, #B51F26)" id="Vector_2" />
                    <path d={svgPaths.p1e0e9c80} fill="var(--fill-0, #B51F26)" id="Vector_3" />
                    <path d={svgPaths.pe4db800} fill="var(--fill-0, #B51F26)" id="Vector_4" />
                    <path d={svgPaths.p287c8680} fill="var(--fill-0, #B51F26)" id="Vector_5" />
                    <path d={svgPaths.p1dfca000} fill="var(--fill-0, #B51F26)" id="Vector_6" />
                    <path d={svgPaths.p322578c0} fill="var(--fill-0, #B51F26)" id="Vector_7" />
                  </g>
                </svg>
              </div>
              <div className="absolute inset-[88.75%_0_0.97%_23.31%]" data-name="Group">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 333.592 10.2836">
                  <g id="Group">
                    <path d={svgPaths.p9e27280} fill="var(--fill-0, #002C76)" id="Vector" />
                    <path d={svgPaths.p11d5ae00} fill="var(--fill-0, #002C76)" id="Vector_2" />
                    <path d={svgPaths.p306e4280} fill="var(--fill-0, #002C76)" id="Vector_3" />
                    <path d={svgPaths.p36b8a2b0} fill="var(--fill-0, #002C76)" id="Vector_4" />
                    <path d={svgPaths.p249bc370} fill="var(--fill-0, #002C76)" id="Vector_5" />
                    <path d={svgPaths.p260f4200} fill="var(--fill-0, #002C76)" id="Vector_6" />
                    <path d={svgPaths.p1a6ce700} fill="var(--fill-0, #002C76)" id="Vector_7" />
                    <path d={svgPaths.p4b5ce00} fill="var(--fill-0, #002C76)" id="Vector_8" />
                    <path d={svgPaths.p3b949480} fill="var(--fill-0, #002C76)" id="Vector_9" />
                    <path d={svgPaths.p17a770} fill="var(--fill-0, #002C76)" id="Vector_10" />
                    <path d={svgPaths.p2e36cc00} fill="var(--fill-0, #002C76)" id="Vector_11" />
                    <path d={svgPaths.p11c05e80} fill="var(--fill-0, #002C76)" id="Vector_12" />
                    <path d={svgPaths.p2088ed00} fill="var(--fill-0, #002C76)" id="Vector_13" />
                    <path d={svgPaths.pdc2e430} fill="var(--fill-0, #002C76)" id="Vector_14" />
                    <path d={svgPaths.pca66b00} fill="var(--fill-0, #002C76)" id="Vector_15" />
                    <path d={svgPaths.p7d66b00} fill="var(--fill-0, #002C76)" id="Vector_16" />
                    <path d={svgPaths.p31832ff0} fill="var(--fill-0, #002C76)" id="Vector_17" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#fdfdfd] content-stretch flex gap-[12px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Account">
          <div aria-hidden className="absolute border border-[#f5f5f5] border-solid inset-0 pointer-events-none rounded-[8px]" />
          <div className="relative shrink-0 size-[40px]" data-name="Avatar">
            <div className="absolute content-stretch flex flex-col items-start left-0 overflow-clip rounded-[24px] size-[40px] top-0" data-name="Style_Wrapper">
              <div className="content-stretch flex flex-[1_0_0] items-center min-h-px relative w-full" data-name="Avatar_Item">
                <div className="bg-[#f0f5ff] content-stretch flex flex-[1_0_0] flex-col gap-[6.667px] h-full items-center justify-center min-w-px overflow-clip relative" data-name="Content_Wrapper">
                  <div className="content-stretch flex items-center justify-center p-[2.667px] relative shrink-0 size-[16px]" data-name="Icon Wrapper">
                    <div className="overflow-clip relative shrink-0 size-[10.667px]" data-name="user-03">
                      <div className="absolute inset-[9.38%_9.37%_13.54%_9.37%]" data-name="Vector">
                        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.66681 8.2223">
                          <path d={svgPaths.p6317600} fill="var(--fill-0, #002C76)" id="Vector" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Poppins:regular',sans-serif] items-start justify-center not-italic relative shrink-0 whitespace-nowrap">
            <p className="leading-[26px] relative shrink-0 text-[#424242] text-[16px]">Seint Sinsar Lwin</p>
            <p className="leading-[21px] relative shrink-0 text-[#666] text-[13px]">025239 | Maker</p>
          </div>
        </div>
      </div>
      <Pagination className="absolute bottom-0 content-stretch flex h-[71px] items-center justify-between left-[240px] px-[24px] py-[16px] w-[1200px]" />
      <div className="absolute content-stretch flex flex-col items-start left-[240px] top-[104px] w-[1200px]">
        <div className="bg-[#fdfdfd] relative shrink-0 w-full" data-name="Title">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[16px] items-center px-[24px] py-[16px] relative size-full">
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-name="Header Container">
                <div className="content-stretch flex items-center justify-center relative shrink-0">
                  <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[36px] not-italic relative shrink-0 text-[#4d4d4d] text-[22px] whitespace-nowrap">Payroll Instruction</p>
                </div>
                <Breadcrumbs className="content-stretch flex gap-[4px] items-center justify-center pr-[8px] py-[4px] relative shrink-0" count="2" page1="Payroll Services" page2="Payroll Instruction" />
              </div>
              <div className="content-stretch flex h-[48px] items-center justify-center px-[16px] py-[8px] relative rounded-[8px] shrink-0 w-[184px]" data-name="Standard Button">
                <div aria-hidden className="absolute border border-[#002c76] border-solid inset-0 pointer-events-none rounded-[8px]" />
                <div className="content-stretch flex h-[26px] items-center justify-center px-[12px] relative shrink-0" data-name="Text container">
                  <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#002c76] text-[16px] whitespace-nowrap">Entry Form</p>
                </div>
              </div>
              <div className="bg-[#002c76] content-stretch flex h-[48px] items-center justify-center px-[16px] py-[8px] relative rounded-[8px] shrink-0" data-name="Standard Button">
                <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[32px]" data-name="Leading Icon">
                  <div className="overflow-clip relative shrink-0 size-[24px]" data-name="plus">
                    <div className="absolute inset-[17.71%]" data-name="Vector">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.5 15.5">
                        <path d={svgPaths.p15933280} fill="var(--fill-0, #FDFDFD)" id="Vector" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex h-[26px] items-center justify-center px-[12px] relative shrink-0" data-name="Text container">
                  <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#fdfdfd] text-[16px] whitespace-nowrap">Bulk Upload</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#fdfdfd] h-[80px] relative shrink-0 w-full" data-name="Filter">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center px-[24px] py-[16px] relative size-full">
              <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center min-w-px relative">
                <div className="flex-[1_0_0] min-w-px relative rounded-[8px]">
                  <div aria-hidden className="absolute border border-[#eff0f6] border-solid inset-0 pointer-events-none rounded-[8px]" />
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[10px] relative size-full">
                      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="akar-icons:search">
                        <div className="absolute inset-[8.33%_12.5%_12.5%_8.33%]" data-name="Vector">
                          <div className="absolute inset-[-5.92%]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1667 14.1667">
                              <path d={svgPaths.p2009e700} id="Vector" stroke="var(--stroke-0, #666666)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Poppins:Medium',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap">Search your file name</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[10px] relative rounded-[8px] shrink-0 w-[152px]">
                  <div aria-hidden className="absolute border border-[#eff0f6] border-solid inset-0 pointer-events-none rounded-[8px]" />
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Medium',sans-serif] leading-[16px] min-w-px not-italic relative text-[#666] text-[12px]">Uploaded Date</p>
                  <div className="overflow-clip relative shrink-0 size-[16px]" data-name="calendar">
                    <div className="absolute inset-[4.17%_8.33%]" data-name="Vector">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 14.6667">
                        <path d={svgPaths.p11921180} fill="var(--fill-0, #666666)" id="Vector" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[10px] relative rounded-[8px] shrink-0">
                  <div aria-hidden className="absolute border border-[#eff0f6] border-solid inset-0 pointer-events-none rounded-[8px]" />
                  <div className="overflow-clip relative shrink-0 size-[16px]" data-name="sort-descending">
                    <div className="absolute bottom-1/4 left-[16.67%] right-[12.5%] top-1/4" data-name="Vector">
                      <div className="absolute inset-[-9.38%_-6.62%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 9.5">
                          <path d={svgPaths.p26c7eae0} id="Vector" stroke="var(--stroke-0, #666666)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Poppins:Medium',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap">All Status</p>
                  <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-down">
                    <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                      <div className="absolute inset-[-18.75%_-9.38%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.5 5.5">
                          <path d={svgPaths.p14416700} id="Vector" stroke="var(--stroke-0, #666666)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Uploaded className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative shrink-0 w-[1187px]" />
      </div>
      <div className="absolute content-stretch flex items-center left-[468px] top-[120px]" data-name="Insturation">
        <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[8px] shrink-0 size-[40px]" data-name="Icon Button">
          <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[24px]" data-name="Icon">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="help-circle">
              <div className="absolute inset-[5.21%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3333 14.3333">
                  <path d={svgPaths.p3bb18700} fill="var(--fill-0, #002C76)" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}