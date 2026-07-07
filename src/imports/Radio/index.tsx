function Group() {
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

function Group1() {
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

function Group2() {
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

function Group3() {
  return (
    <div className="absolute contents left-[29.5px] top-[15px]">
      <Group />
      <Group1 />
      <Group2 />
      <div className="absolute bg-[#d9d9d9] h-[2px] left-[93.5px] rounded-[100px] top-[20px] w-[130px]" />
      <div className="absolute bg-[#d9d9d9] h-[2px] left-[253.5px] rounded-[100px] top-[20px] w-[130px]" />
    </div>
  );
}

export default function Radio() {
  return (
    <div className="bg-[#fdfdfd] content-stretch flex items-end justify-center p-[12px] relative rounded-[20px] size-full" data-name="radio">
      <Group3 />
    </div>
  );
}