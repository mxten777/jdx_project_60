
import BrandButton from "./BrandButton";
import BrandCard from "./BrandCard";
import BrandInput from "./BrandInput";

export default function BrandGuide() {
  return (
    <div className="max-w-2xl mx-auto py-10 px-4 space-y-8">
      <h2 className="text-2xl font-bold text-brand-dark mb-4">ZLang 브랜드 UI 샘플</h2>
      <BrandCard title="버튼 예시">
        <div className="flex gap-4 flex-wrap">
          <BrandButton>Primary</BrandButton>
          <BrandButton variant="secondary">Secondary</BrandButton>
          <BrandButton variant="disabled">Disabled</BrandButton>
        </div>
      </BrandCard>
      <BrandCard title="입력창 예시">
        <BrandInput label="신조어 입력" placeholder="예: 만반잘부" />
      </BrandCard>
      <BrandCard title="카드 예시" icon={<span className="text-2xl">💬</span>}>
        <div>이곳은 신조어 설명, 예문, 알림 등 다양한 용도로 활용할 수 있습니다.</div>
      </BrandCard>
      <div className="bg-brand-light rounded-xl p-4 text-brand-dark text-lg">
        <b>컬러 팔레트:</b> <span className="inline-block w-6 h-6 bg-brand rounded-full mx-1"></span>
        <span className="inline-block w-6 h-6 bg-brand-light rounded-full mx-1"></span>
        <span className="inline-block w-6 h-6 bg-brand-dark rounded-full mx-1"></span>
        <span className="inline-block w-6 h-6 bg-brand-accent rounded-full mx-1"></span>
        <span className="inline-block w-6 h-6 bg-brand-error rounded-full mx-1"></span>
      </div>
      <div className="text-lg mt-4">폰트: Pretendard, 크고 넓은 여백, 시니어 친화적 UI</div>
    </div>
  );
}
