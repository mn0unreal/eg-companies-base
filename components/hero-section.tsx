"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Sparkles, TrendingUp, Zap, BarChart3 } from "lucide-react";
import Link from "next/link";
import { stats, recentFundingRounds } from "@/lib/data";

const suggestedSearches = [
  { icon: Sparkles, text: "Find AI companies likely to grow" },
  { icon: TrendingUp, text: "Build a list of funded startups in 2024" },
  { icon: BarChart3, text: "Chart funding trends in fintech" },
  { icon: Zap, text: "Discover emerging web3 companies" },
];

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
      <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Make better decisions, faster
          </h1>
          <p className="mt-6 text-lg text-muted-foreground md:text-xl">
            Discover and act on private market activity with predictive company intelligence
          </p>

          <div className="mt-10">
            <div className="relative mx-auto max-w-2xl">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search companies, investors, or industries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-14 rounded-full border-border bg-background pl-12 pr-32 text-base shadow-lg"
              />
              <Link href={`/discover${searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : ""}`}>
                <Button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full px-6">
                  Search
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {suggestedSearches.map((suggestion, index) => (
              <Link key={index} href={`/discover?q=${encodeURIComponent(suggestion.text)}`}>
                <Badge
                  variant="secondary"
                  className="cursor-pointer gap-1.5 px-3 py-1.5 text-sm hover:bg-secondary/80"
                >
                  <suggestion.icon className="h-3.5 w-3.5" />
                  {suggestion.text}
                </Badge>
              </Link>
            ))}
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            Get the full experience.{" "}
            <Link href="/pricing" className="font-medium text-primary hover:underline">
              See Plans
            </Link>
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatCard value={stats.companies} label="Companies tracked" />
          <StatCard value={stats.fundingRounds} label="Funding rounds" />
          <StatCard value={stats.investors} label="Investors" />
          <StatCard value={stats.acquisitions} label="Acquisitions" />
        </div>

        <div className="mt-16">
          <h2 className="mb-6 text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Recent Funding Rounds
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {recentFundingRounds.map((round, index) => (
              <Link
                key={index}
                href={`/company/${round.company.toLowerCase().replace(/\s+/g, "-")}`}
                className="group rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/50 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 overflow-hidden rounded-lg bg-muted">
                    <img
                      src={round.logo}
                      alt={round.company}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground group-hover:text-primary">
                      {round.company}
                    </p>
                    <p className="text-sm text-muted-foreground">{round.type}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">{round.amount}</span>
                  <span className="text-sm text-muted-foreground">{round.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4 text-center">
      <p className="text-2xl font-bold text-primary md:text-3xl">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
