/**
 * Pricing01 - Three-Tier Pricing
 * Classic 3-column pricing table with feature lists and popular badge
 * 
 * CUSTOMIZABLE MARKERS:
 * - VPN Service Plans: Section heading (string)
 * - Choose the perfect VPN plan based on our in-depth comparisons of the best providers. All plans include unlimited bandwidth and top-tier security features.: Section description (string)
 * - __PLANS__: Pricing plans (array of {name, price, period, description, features, highlighted?, ctaText?})
 */

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaText?: string;
}

interface V7af4Props {
  heading?: string;
  description?: string;
  plans?: PricingPlan[];
}

function V7af4({
  heading = "VPN Service Plans",
  description = "Choose the perfect VPN plan based on our in-depth comparisons of the best providers. All plans include unlimited bandwidth and top-tier security features.",
  plans = [
    { name: "Basic", price: "$9.99/month", features: ["5 devices", "AES-256 encryption", "No-logs policy", "24/7 support"], popular: false },
    { name: "Pro", price: "$14.99/month", features: ["10 devices", "AES-256 encryption", "No-logs policy", "Dedicated IP", "Ad blocker", "24/7 support"], popular: true },
    { name: "Premium", price: "$19.99/month", features: ["Unlimited devices", "AES-256 encryption", "No-logs policy", "Dedicated IP", "Ad blocker", "Kill switch", "Priority support"], popular: false }
  ],
}: V7af4Props) {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {heading}
          </h2>
          {description && (
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {description}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative ${plan.highlighted ? 'border-primary border-4 shadow-xl scale-105' : 'border-2'}`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full" 
                  variant={plan.highlighted ? "default" : "outline"}
                  size="lg"
                >
                  {plan.ctaText || "Get Started"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default V7af4;
