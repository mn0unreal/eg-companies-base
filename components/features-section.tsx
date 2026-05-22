import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Building2, Users, TrendingUp, Globe, Shield, Zap } from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Search,
    title: "Advanced Search",
    description: "Find companies using 100+ search filters including funding, employees, and industry.",
  },
  {
    icon: Building2,
    title: "Company Profiles",
    description: "Access detailed profiles with funding history, key people, and competitive landscape.",
  },
  {
    icon: Users,
    title: "Investor Database",
    description: "Track investors, their portfolios, and investment patterns across industries.",
  },
  {
    icon: TrendingUp,
    title: "Funding Alerts",
    description: "Get real-time notifications when companies you follow raise funding.",
  },
  {
    icon: Globe,
    title: "Global Coverage",
    description: "Data on companies from 200+ countries with local market insights.",
  },
  {
    icon: Shield,
    title: "Verified Data",
    description: "AI-powered verification ensures accuracy across all company records.",
  },
];

const useCases = [
  {
    title: "Sales & Business Development",
    description: "Identify prospects, understand their tech stack, and track buying signals.",
    badge: "Most Popular",
  },
  {
    title: "Investment Research",
    description: "Source deals, conduct due diligence, and monitor portfolio companies.",
    badge: null,
  },
  {
    title: "Market Research",
    description: "Analyze market trends, competitive landscapes, and emerging technologies.",
    badge: null,
  },
  {
    title: "Recruiting",
    description: "Find fast-growing companies and identify key decision makers.",
    badge: null,
  },
];

export function FeaturesSection() {
  return (
    <section className="border-t border-border bg-muted/30 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4">Features</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Everything you need to discover opportunities
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Powerful tools to help you find, analyze, and track companies worldwide.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">Use Cases</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Built for every team
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From sales to research, teams across industries trust CompanyBase.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {useCases.map((useCase, index) => (
              <Card key={index} className="border-border bg-card transition-all hover:border-primary/50 hover:shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold text-foreground">{useCase.title}</h3>
                    {useCase.badge && (
                      <Badge className="bg-primary text-primary-foreground">{useCase.badge}</Badge>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{useCase.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-20 rounded-2xl bg-primary p-8 text-center md:p-12">
          <Zap className="mx-auto h-10 w-10 text-primary-foreground" />
          <h2 className="mt-4 text-2xl font-bold text-primary-foreground md:text-3xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-primary-foreground/80">
            Join thousands of professionals using CompanyBase to find their next opportunity.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/signup">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                Start Free Trial
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="w-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
