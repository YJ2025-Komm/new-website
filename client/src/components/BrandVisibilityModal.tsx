import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X, Rocket } from "lucide-react";
import BrandVisibilityResults from "@/components/BrandVisibilityResults";
import type { BrandVisibilityResult } from "@/hooks/useBrandVisibility";

interface BrandVisibilityModalProps {
  result: BrandVisibilityResult | null;
  open: boolean;
  onClose: () => void;
}

/**
 * Full AI Brand Visibility result shown on top of the page. The page behind is
 * blurred and locked; the body scrolls, the trial/demo CTA stays pinned, and
 * the cross (or Esc, or a click outside) closes it.
 */
export default function BrandVisibilityModal({ result, open, onClose }: BrandVisibilityModalProps) {
  return (
    <DialogPrimitive.Root open={open && !!result} onOpenChange={(next) => { if (!next) onClose(); }}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-[61] flex w-[calc(100%-1.5rem)] max-w-4xl max-h-[90vh] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-3xl bg-slate-50 shadow-2xl focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-5 sm:px-6 py-4">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-blue-500 mb-1">Free AI Brand Check</p>
              <DialogPrimitive.Title className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                Your AI brand visibility{" "}
                <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">snapshot</span>
              </DialogPrimitive.Title>
            </div>
            <DialogPrimitive.Close
              className="flex-shrink-0 rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="Close"
              data-testid="brand-modal-close"
            >
              <X className="w-5 h-5" />
            </DialogPrimitive.Close>
          </div>

          {/* Scrollable full result */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-6 py-5">
            {result && <BrandVisibilityResults result={result} hideCta />}
          </div>

          {/* Pinned CTA */}
          <div className="border-t border-slate-200 bg-white px-5 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <p className="font-bold text-slate-900 text-sm sm:text-base">Get your complete AI Brand Report</p>
              <p className="text-slate-500 text-xs sm:text-sm">Track your presence across 1000+ AI responses every month and benchmark against real competitors.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
              <a
                href="https://dashboard.georankers.co/register"
                className="inline-flex items-center justify-center px-5 py-2.5 gradient-primary hover:opacity-90 rounded-xl font-black text-sm text-white transition-all shadow-md"
                data-testid="brand-modal-try-free"
              >
                <Rocket className="w-4 h-4 mr-2" />
                Try for Free
              </a>
              <a
                href="https://calendly.com/hello-georankers/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 border-2 border-slate-300 hover:border-blue-400 rounded-xl font-semibold text-sm text-slate-700 hover:text-blue-600 transition-all"
                data-testid="brand-modal-book-demo"
              >
                Book a Demo
              </a>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
