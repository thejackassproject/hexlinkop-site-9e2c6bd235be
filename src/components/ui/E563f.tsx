/**
 * Hero01 - Classic Centered Hero
 * Classic centered hero section with heading, description, and CTA buttons
 * 
 * CUSTOMIZABLE MARKERS:
 * - Top-Rated VPNs: Small badge/tag text above heading (string, optional)
 * - Discover the Best VPN Services for Ultimate Privacy: Main hero heading (string)
 * - Unlock top-tier VPN services tailored to your needs. Our expert comparisons help you choose the fastest, most secure VPNs to protect your online freedom.: Hero description text (string)
 * - __PRIMARY_CTA__: Primary CTA button (object: {text, href})
 * - __SECONDARY_CTA__: Secondary CTA button (object: {text, href}, optional)
 * 
 * SEO: Supports background images for Open Graph meta tags
 * Images should be WebP format, 1920x1088 recommended
 */

import { Button } from "@/components/ui/button";

interface Hero01Props {
  badge?: string;
  heading?: string;
  description?: string;
  primaryCta?: {
    text: string;
    href: string;
  };
  secondaryCta?: {
    text: string;
    href: string;
  };
  imageSrc?: string;
  backgroundImage?: string;
  variant?: 'centered' | 'split' | 'minimal';
}

function E563f({
  badge = "Top-Rated VPNs",
  heading = "Discover the Best VPN Services for Ultimate Privacy",
  description = "Unlock top-tier VPN services tailored to your needs. Our expert comparisons help you choose the fastest, most secure VPNs to protect your online freedom.",
  primaryCta = { text: "Get Started", href: "/contact" },
  secondaryCta = { text: "Compare VPNs", href: "/services" },
  imageSrc,
  backgroundImage = "https://imagedelivery.net/W0Tyu0H3jD0178dqoxnJSA/059c1b10-836e-4e13-67c0-8b43dd229b00/public",
  variant = 'centered'
}: Hero01Props) {
  // Determine background style: use backgroundImage if provided, otherwise gradient
  const backgroundStyle = backgroundImage 
    ? {
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }
    : {};
  
  const textColorClass = backgroundImage ? 'text-white' : 'text-foreground';
  const subtextColorClass = backgroundImage ? 'text-gray-200' : 'text-muted-foreground';
  
  return (
    <section 
      className="relative min-h-[600px] py-32 px-4 bg-gradient-to-br from-primary/10 via-background to-accent/10 flex items-center"
      style={backgroundStyle}
    >
      <div className="max-w-7xl mx-auto">
        <div className={`flex flex-col ${variant === 'split' ? 'lg:flex-row' : ''} items-center gap-12`}>
          <div className={`flex-1 ${variant === 'centered' ? 'text-center' : 'text-left'}`}>
            {badge && (
              <div className={`inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6`}>
                {badge}
              </div>
            )}
            <h1 className={`text-5xl md:text-6xl font-bold ${textColorClass} mb-6 leading-tight`}>
              {heading}
            </h1>
            <p className={`text-xl md:text-2xl ${subtextColorClass} mb-8 max-w-2xl ${variant === 'centered' ? 'mx-auto' : ''}`}>
              {description}
            </p>
            <div className={`flex gap-4 ${variant === 'centered' ? 'justify-center' : 'justify-start'}`}>
              {primaryCta && (
                <Button size="lg" className="text-lg px-8 py-6">
                  <a href={primaryCta.href}>{primaryCta.text}</a>
                </Button>
              )}
              {secondaryCta && (
                <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                  <a href={secondaryCta.href}>{secondaryCta.text}</a>
                </Button>
              )}
            </div>
          </div>
          {imageSrc && variant === 'split' && (
            <div className="flex-1">
              <img 
                src={imageSrc} 
                alt="Hero visual" 
                className="rounded-lg shadow-2xl w-full h-auto"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default E563f;
