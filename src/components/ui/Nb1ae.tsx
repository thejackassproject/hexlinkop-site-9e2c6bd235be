/**
 * CTA (Call-to-Action) Block - Promotional section with button
 * Template for AI customization with markers
 * 
 * CUSTOMIZABLE MARKERS:
 * - Discover the Best VPN for You: Main CTA heading (string)
 * - Dive into our in-depth comparisons of leading VPN services to secure your online privacy and access global content.: CTA description text (string)
 * - Compare VPNs: Primary CTA button text (string)
 * - /services: Primary CTA button link (string)
 * - Read Our Magazine: Optional secondary button text (string)
 * - /magazine: Optional secondary button link (string)
 */

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface Nb1aeProps {
  heading?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  variant?: 'default' | 'gradient' | 'minimal';
}

function Nb1ae({
  heading = "Discover the Best VPN for You",
  description = "Dive into our in-depth comparisons of leading VPN services to secure your online privacy and access global content.",
  ctaText = "Compare VPNs",
  ctaLink = "/services",
  secondaryCtaText = "Read Our Magazine",
  secondaryCtaLink = "/magazine",
  variant = 'gradient'
}: Nb1aeProps) {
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
          {secondaryCtaText && secondaryCtaText !== "Read Our Magazine" && (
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

export default Nb1ae;
