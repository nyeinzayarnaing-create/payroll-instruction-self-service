function Group() {
  return (
    <div className="absolute left-[465px] size-[674.004px] top-[-178px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 674.004 674.004">
        <g id="Group 2">
          <circle cx="337.003" cy="337.001" fill="var(--fill-0, #0646B0)" fillOpacity="0.7" id="Ellipse 1" opacity="0.5" r="267.278" />
          <circle cx="337.002" cy="337.002" fill="var(--fill-0, #0C4CB5)" fillOpacity="0.7" id="Ellipse 3" opacity="0.5" r="337.002" />
          <circle cx="338.938" cy="338.94" fill="var(--fill-0, #0859DF)" fillOpacity="0.3" id="Ellipse 2" opacity="0.5" r="172.375" />
        </g>
      </svg>
    </div>
  );
}

function Textbox() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[23px] items-start relative shrink-0" data-name="Textbox">
      <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
        <p className="[word-break:break-word] font-['Poppins:medium',sans-serif] leading-[23px] not-italic relative shrink-0 text-[#fdfdfd] text-[14px] whitespace-nowrap">Total Amount:</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0">
      <Textbox />
      <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[36px] not-italic relative shrink-0 text-[#fdfdfd] text-[22px] whitespace-nowrap">0 MMK</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
      <Frame2 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start justify-center min-w-px relative">
      <Frame3 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex h-[63px] items-center relative shrink-0 w-[570px]">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Frame4 />
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[29.5px] top-[15px]">
      <div className="absolute left-[46.5px] size-[12px] top-0">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
          <circle cx="6" cy="6" fill="var(--fill-0, #949494)" id="Ellipse 4" r="6" />
        </svg>
        <div className="absolute inset-1/4">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
            <circle cx="3" cy="3" fill="var(--fill-0, #FDFDFD)" id="Ellipse 5" r="3" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Poppins:regular',sans-serif] leading-[23px] left-0 not-italic text-[#424242] text-[14px] top-[16px] w-[105px]">XLSX Recorded</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[191.5px] top-[15px]">
      <div className="absolute left-[40px] size-[12px] top-0">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
          <circle cx="6" cy="6" fill="var(--fill-0, #949494)" id="Ellipse 4" r="6" />
        </svg>
        <div className="absolute inset-1/4">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
            <circle cx="3" cy="3" fill="var(--fill-0, #FDFDFD)" id="Ellipse 5" r="3" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Poppins:regular',sans-serif] leading-[23px] left-0 not-italic text-[#424242] text-[14px] top-[16px] whitespace-nowrap">PDF Checked</p>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[341.5px] top-[15px]">
      <div className="absolute left-[51px] size-[12px] top-0">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
          <circle cx="6" cy="6" fill="var(--fill-0, #949494)" id="Ellipse 4" r="6" />
        </svg>
        <div className="absolute inset-1/4">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
            <circle cx="3" cy="3" fill="var(--fill-0, #FDFDFD)" id="Ellipse 5" r="3" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Poppins:regular',sans-serif] leading-[23px] left-0 not-italic text-[#424242] text-[14px] top-[16px] whitespace-nowrap">Validation Verify</p>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-[29.5px] top-[15px]">
      <Group1 />
      <Group2 />
      <Group3 />
      <div className="absolute bg-[#d9d9d9] h-[2px] left-[93.5px] rounded-[100px] top-[20px] w-[130px]" />
      <div className="absolute bg-[#d9d9d9] h-[2px] left-[253.5px] rounded-[100px] top-[20px] w-[130px]" />
    </div>
  );
}

function Radio() {
  return (
    <div className="bg-[#fdfdfd] content-stretch flex h-[63px] items-end justify-center p-[12px] relative rounded-[20px] shrink-0 w-[486px]" data-name="radio">
      <Group4 />
    </div>
  );
}

function Frame() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex gap-[16px] items-center justify-center left-[calc(50%+7px)] top-[calc(50%-0.5px)]">
      <Frame1 />
      <Radio />
    </div>
  );
}

export default function Banner() {
  return (
    <div className="overflow-clip relative rounded-[8px] size-full" style={{ backgroundImage: "linear-gradient(91.1301deg, rgb(1, 27, 71) 29.747%, rgb(5, 64, 162) 69.255%, rgb(9, 50, 120) 95.609%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Banner">
      <Group />
      <Frame />
    </div>
  );
}