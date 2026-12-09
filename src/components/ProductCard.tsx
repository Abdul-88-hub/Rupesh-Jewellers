import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Link } from '../lib/router';
import type { Product } from '../types/jewellery';
import { JewelleryImage } from './JewelleryImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { openEnquiryModal } = useStore();

  return (
    <article className="group flex flex-col bg-white border border-[#C5A46D]/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-[#F3EDE4]"
      >
        <JewelleryImage
          src={product.images[0]}
          alt={`${product.name} — ${product.categoryName}`}
          className="h-full w-full"
          imgClassName="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          motifLabel={product.jewelleryType}
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#77716A]">
          <span>{product.categoryName}</span>
          <span aria-hidden="true">·</span>
          <span>{product.metalColour}</span>
          {product.isSamplePreview && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#A9854F]">Sample Preview</span>
            </>
          )}
        </div>

        <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#282421] leading-snug">
          <Link
            to={`/product/${product.slug}`}
            className="hover:text-[#4A1827] transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-2 text-xs sm:text-sm text-[#77716A] leading-relaxed line-clamp-2 flex-1">
          {product.description}
        </p>

        <div className="mt-5 pt-4 border-t border-[#C5A46D]/20 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() =>
              openEnquiryModal({
                title: `Enquire for Price`,
                subtitle: `Ask our Malad West showroom about ${product.name}, current gold rates, and customisation options.`,
                enquiryType: 'product',
                interestedIn: product.name,
                productId: product.id,
                productName: product.name,
              })
            }
            className="bg-[#4A1827] hover:bg-[#35121F] text-[#FBF8F2] px-4 py-2.5 text-[11px] font-medium uppercase tracking-widest transition-colors whitespace-nowrap shrink-0"
          >
            Enquire for Price
          </button>

          <Link
            to={`/product/${product.slug}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#4A1827] hover:text-[#A9854F] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
