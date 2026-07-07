import svgPaths from "./svg-hf948dcaf9";

function Frame1() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[29px] not-italic relative shrink-0 text-[#424242] text-[18px] w-[252px]">Choose Checker</p>
      <div className="content-stretch flex h-[32px] items-center justify-center p-[4px] relative shrink-0" data-name="Icon Wrapper">
        <div className="relative shrink-0 size-[24px]" data-name="x-close">
          <div className="absolute inset-[20.83%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
              <path d={svgPaths.p371efd00} fill="var(--fill-0, #B0B0B0)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[48px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border border-[#b0b0b0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[4px] items-center px-[12px] py-[8px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:regular',sans-serif] leading-[23px] min-w-px not-italic relative text-[#b0b0b0] text-[14px]">Select Checker</p>
          <div className="content-stretch flex items-start relative shrink-0" data-name="Property 1=Icon">
            <div className="content-stretch flex items-center justify-center p-[4px] relative shrink-0 size-[24px]" data-name="Icon Wrapper">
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
  );
}

function Container1() {
  return (
    <div className="h-[80px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border border-[#b0b0b0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex gap-[4px] items-start px-[12px] py-[8px] relative size-full">
        <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:regular',sans-serif] leading-[23px] min-w-px not-italic relative text-[#b0b0b0] text-[14px]">Write down remark</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Frame1 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 525 1">
            <line id="Line 1" stroke="var(--stroke-0, #E6E6E6)" x2="525" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Property 1=Assign">
        <div className="content-stretch flex flex-col gap-[8px] h-[79px] items-start relative shrink-0 w-full" data-name="Textbox">
          <div className="[word-break:break-word] content-stretch flex font-['Poppins:medium',sans-serif] gap-[4px] items-center leading-[23px] not-italic relative shrink-0 text-[#666] text-[14px] w-full whitespace-nowrap" data-name="Label">
            <p className="relative shrink-0">Checker</p>
            <p className="relative shrink-0">*</p>
          </div>
          <Container />
        </div>
        <div className="content-stretch flex flex-col gap-[8px] h-[111px] items-start relative shrink-0 w-full" data-name="Textbox">
          <div className="[word-break:break-word] content-stretch flex font-['Poppins:medium',sans-serif] gap-[4px] items-center leading-[23px] not-italic relative shrink-0 text-[#666] text-[14px] w-full whitespace-nowrap" data-name="Label">
            <p className="relative shrink-0">Remark</p>
            <p className="relative shrink-0">*</p>
          </div>
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function TextContainer() {
  return (
    <div className="content-stretch flex h-[26px] items-center justify-center px-[12px] relative shrink-0" data-name="Text container">
      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[23px] not-italic relative shrink-0 text-[#666] text-[14px] whitespace-nowrap">Cancel</p>
    </div>
  );
}

function TextContainer1() {
  return (
    <div className="content-stretch flex items-center justify-center px-[12px] relative shrink-0" data-name="Text container">
      <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[23px] not-italic relative shrink-0 text-[#fdfdfd] text-[14px] whitespace-nowrap">Submit</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[24px] items-center justify-end relative shrink-0 w-full">
      <div className="content-stretch flex h-[40px] items-center justify-center px-[16px] py-[8px] relative rounded-[8px] shrink-0 w-[130px]" data-name="Standard Button">
        <div aria-hidden className="absolute border border-[#b0b0b0] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <TextContainer />
      </div>
      <div className="bg-[#002c76] h-[40px] relative rounded-[8px] shrink-0 w-[130px]" data-name="Standard Button">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[16px] py-[138px] relative size-full">
            <TextContainer1 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-end relative shrink-0 w-full">
      <Frame3 />
      <Frame2 />
    </div>
  );
}

export default function DialogBox() {
  return (
    <div className="bg-[#fdfdfd] content-stretch flex flex-col items-end p-[24px] relative rounded-[8px] size-full" data-name="Dialog Box">
      <Frame />
    </div>
  );
}