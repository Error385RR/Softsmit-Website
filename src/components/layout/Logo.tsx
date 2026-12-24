import { AppLink as Link } from "@/components/ui/AppLink";
import { site } from "@/content/site";
import { BrandMark } from "./BrandMark";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 text-xl font-bold tracking-[-0.035em]" aria-label={`${site.name} home`}>
      <BrandMark className="h-8 w-9 text-accent-text" />
      <span>{site.name}</span>
    </Link>
  );
}
