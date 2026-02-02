/**
 * CTA (Call-to-Action) Block - Promotional section with button
 * Template for AI customization with markers
 * 
 * CUSTOMIZABLE MARKERS:
 * - Secure Your Online World Today: Main CTA heading (string)
 * - Join our community of satisfied users who rely on expert VPN comparisons for unparalleled protection.: CTA description text (string)
 * - Compare VPNs: Primary CTA button text (string)
 * - /services: Primary CTA button link (string)
 * - Get in Touch: Optional secondary button text (string)
 * - /contact: Optional secondary button link (string)
 */

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface E18384Props {
  heading?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  variant?: 'default' | 'gradient' | 'minimal';
}

function E18384({
  heading = "Secure Your Online World Today",
  description = "Join our community of satisfied users who rely on expert VPN comparisons for unparalleled protection.",
  ctaText = "Compare VPNs",
  ctaLink = "/services",
  secondaryCtaText = "Get in Touch",
  secondaryCtaLink = "/contact",
  variant = 'gradient'
}: E18384Props) {
  const variants = {
    default: 'bg-primary text-primary-foreground',
    gradient: 'bg-gradient-to-r from-primary via-accent to-primary text-primary-foreground',
    minimal: 'bg-muted border-2 border-primary'
  };

  return (
    <section className={`py-20 px-4 ${variants[variant]}`}>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          {heading}
        </h2>
        <p className="text-xl md:text-2xl mb-10 opacity-90">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            variant={variant === 'minimal' ? 'default' : 'secondary'}
            className="text-lg px-8 py-6"
          >
            <a href={ctaLink} className="flex items-center gap-2">
              {ctaText}
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
          {secondaryCtaText && secondaryCtaText !== "Get in Touch" && (
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 bg-transparent border-2"
            >
              <a href={secondaryCtaLink}>{secondaryCtaText}</a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export default E18384;
