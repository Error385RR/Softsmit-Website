import { BrandMark } from "@/components/layout/BrandMark";

/** Decorative example of the brand system applied to a small interface. */
export function HeroVisual({ className = "" }: { className?: string }) {
  return (
    <div className={`brand-art ${className}`} aria-hidden="true">
      <div className="brand-panel">
        <div className="brand-panel-bar">
          <i /><i /><i />
          <span className="ms-2">softsmith.dev</span>
        </div>
        <div className="brand-panel-content">
          <div className="brand-panel-mark"><BrandMark /></div>
          <p className="brand-label mt-5">Built with purpose</p>
          <p className="font-display mt-2 text-4xl leading-none font-medium">Small idea.<br />Solid software.</p>
          <div className="brand-panel-lines mt-4"><i /><i /><i /></div>
          <div className="mt-5 inline-flex rounded-md bg-accent px-3 py-2 text-xs font-bold text-on-accent">Get in touch <span className="ms-3">↗</span></div>
        </div>
      </div>
    </div>
  );
}
