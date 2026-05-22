"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, Lightbulb, BarChart3, ArrowRight } from "lucide-react";
import Link from "next/link";
import { companies } from "@/lib/data";

const insights = [
  {
    company: "OpenAI",
    logo: companies[0].logo,
    type: "Growth Prediction",
    content: "It is very likely that OpenAI will continue rapid growth based on enterprise adoption patterns and market expansion.",
  },
  {
    company: "Anthropic",
    logo: companies[2].logo,
    type: "Partnership Announcement",
    content: "Anthropic extends AI safety partnerships with major cloud providers, strengthening enterprise positioning.",
  },
  {
    company: "Stripe",
    logo: companies[1].logo,
    type: "Market Expansion",
    content: "Stripe reported significant growth in international markets, with APAC revenue increasing 45% year-over-year.",
  },
];

const predictions = [
  {
    company: "Databricks",
    logo: companies[3].logo,
    prediction: "High likelihood of IPO in next 18 months",
    confidence: 85,
  },
  {
    company: "Figma",
    logo: companies[4].logo,
    prediction: "Expected to launch new enterprise features",
    confidence: 78,
  },
  {
    company: "Vercel",
    logo: companies[7].logo,
    prediction: "Likely to expand into AI infrastructure",
    confidence: 72,
  },
];

export function TrendingSection() {
  return (
    <section className="border-t border-border bg-background py-16">
      <div className="mx-auto max-w-7xl px-4">
        <Tabs defaultValue="trending" className="w-full">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <h2 className="text-2xl font-bold text-foreground">
              Learn about the companies that matter to you
            </h2>
            <TabsList className="bg-muted">
              <TabsTrigger value="trending" className="gap-2">
                <TrendingUp className="h-4 w-4" />
                Trending
              </TabsTrigger>
              <TabsTrigger value="insights" className="gap-2">
                <Lightbulb className="h-4 w-4" />
                Insights
                <Badge variant="secondary" className="ml-1 text-xs">New</Badge>
              </TabsTrigger>
              <TabsTrigger value="predictions" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                Predictions
                <Badge variant="secondary" className="ml-1 text-xs">New</Badge>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="trending" className="mt-0">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {companies.slice(0, 6).map((company) => (
                <Link key={company.id} href={`/company/${company.id}`}>
                  <Card className="h-full transition-all hover:border-primary/50 hover:shadow-md">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4">
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                          <img
                            src={company.logo}
                            alt={company.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-foreground">{company.name}</h3>
                          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                            {company.shortDescription}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {company.industries.slice(0, 2).map((industry) => (
                          <Badge key={industry} variant="secondary" className="text-xs">
                            {industry}
                          </Badge>
                        ))}
                        <Badge variant="outline" className="text-xs">
                          {company.totalFunding}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="insights" className="mt-0">
            <div className="grid gap-4 md:grid-cols-3">
              {insights.map((insight, index) => (
                <Card key={index} className="transition-all hover:border-primary/50 hover:shadow-md">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 overflow-hidden rounded-lg bg-muted">
                        <img
                          src={insight.logo}
                          alt={insight.company}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{insight.company}</p>
                        <Badge variant="secondary" className="mt-1 text-xs">
                          {insight.type}
                        </Badge>
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground line-clamp-3">
                      {insight.content}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="predictions" className="mt-0">
            <div className="grid gap-4 md:grid-cols-3">
              {predictions.map((prediction, index) => (
                <Card key={index} className="transition-all hover:border-primary/50 hover:shadow-md">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 overflow-hidden rounded-lg bg-muted">
                        <img
                          src={prediction.logo}
                          alt={prediction.company}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="font-semibold text-foreground">{prediction.company}</p>
                    </div>
                    <p className="mt-4 text-sm text-foreground">{prediction.prediction}</p>
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Confidence</span>
                        <span className="font-medium text-primary">{prediction.confidence}%</span>
                      </div>
                      <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${prediction.confidence}%` }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-8 text-center">
          <Link href="/discover">
            <Button variant="outline" className="gap-2">
              View All Companies <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
