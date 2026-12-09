import { MessageSquare, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';
import { useStore } from '../context/StoreContext';

export function MobileStickyBar() {
  const { openEnquiryModal } = useStore();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 flex md:hidden h-13 border-t border-[#C5A46D]/30 bg-[#FBF8F2]/95 backdrop-blur-md">
      <a
        href={STORE_INFO.phoneHref}
        className="flex flex-1 items-center justify-center gap-2 text-xs font-medium uppercase tracking-wider text-[#282421] border-r border-[#C5A46D]/25 active:bg-[#F3EDE4] tabular-nums"
      >
        <Phone className="h-4 w-4 text-[#4A1827]" />
        <span>Call Now</span>
      </a>
      <button
        type="button"
        onClick={() =>
          openEnquiryModal({
            title: 'Enquire with Rupesh Jewellers',
            interestedIn: 'Jewellery Enquiry',
            enquiryType: 'general',
          })
        }
        className="flex flex-1 items-center justify-center gap-2 bg-[#4A1827] text-xs font-medium uppercase tracking-wider text-[#FBF8F2] active:bg-[#35121F]"
      >
        <MessageSquare className="h-4 w-4 text-[#E4D2AA]" />
        <span>Enquire Now</span>
      </button>
    </div>
  );
}
