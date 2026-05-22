"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Globe,
  MapPin,
  Users,
  Calendar,
  Building2,
  TrendingUp,
  ExternalLink,
  Bookmark,
  Share2,
  ChevronRight,
  DollarSign,
  Briefcase,
  Newspaper,
} from "lucide-react";
import Link from "next/link";
import type { Company } from "@/lib/data";

interface CompanyProfileProps {
  company: Company;
}

export function CompanyProfile({ company }: CompanyProfileProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/discover" className="hover:text-foreground">
          Companies
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">{company.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-6">
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-muted shadow-sm">
            <img
              src={company.logo}
              alt={company.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-foreground">
                {company.name}
              </h1>
              <Badge
                variant={company.status === "Operating" ? "default" : "secondary"}
                className={
                  company.status === "Operating"
                    ? "bg-green-500/10 text-green-600"
                    : ""
                }
              >
                {company.status}
              </Badge>
            </div>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              {company.shortDescription}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {company.industries.map((industry) => (
                <Badge key={industry} variant="secondary">
                  {industry}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Bookmark className="mr-2 h-4 w-4" />
            Save
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
          <Button size="sm">
            <ExternalLink className="mr-2 h-4 w-4" />
            Visit Website
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
        <QuickStat
          icon={DollarSign}
          label="Total Funding"
          value={company.totalFunding}
          highlight
        />
        <QuickStat
          icon={TrendingUp}
          label="Last Round"
          value={company.lastFundingType}
        />
        <QuickStat icon={Users} label="Employees" value={company.employees} />
        <QuickStat
          icon={Calendar}
          label="Founded"
          value={company.founded.toString()}
        />
        <QuickStat icon={MapPin} label="HQ" value={company.headquarters.split(",")[0]} />
        <QuickStat icon={Building2} label="Stage" value={company.stage.replace("Late Stage ", "")} />
      </div>

      {/* Main Content */}
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="mb-6 w-full justify-start">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="funding">Funding</TabsTrigger>
              <TabsTrigger value="people">People</TabsTrigger>
              <TabsTrigger value="news">News</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    About {company.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="leading-relaxed text-muted-foreground">
                    {company.description}
                  </p>

                  <Separator className="my-6" />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <InfoItem
                      icon={Globe}
                      label="Website"
                      value={company.website}
                      isLink
                    />
                    <InfoItem
                      icon={MapPin}
                      label="Headquarters"
                      value={company.headquarters}
                    />
                    <InfoItem
                      icon={Calendar}
                      label="Founded"
                      value={company.founded.toString()}
                    />
                    <InfoItem
                      icon={Users}
                      label="Employees"
                      value={company.employees}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="funding" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Funding History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-6 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-lg bg-primary/5 p-4">
                      <p className="text-sm text-muted-foreground">
                        Total Raised
                      </p>
                      <p className="mt-1 text-2xl font-bold text-primary">
                        {company.totalFunding}
                      </p>
                    </div>
                    <div className="rounded-lg bg-muted p-4">
                      <p className="text-sm text-muted-foreground">
                        Funding Rounds
                      </p>
                      <p className="mt-1 text-2xl font-bold text-foreground">
                        {company.fundingRounds.length}
                      </p>
                    </div>
                    <div className="rounded-lg bg-muted p-4">
                      <p className="text-sm text-muted-foreground">
                        Last Round
                      </p>
                      <p className="mt-1 text-2xl font-bold text-foreground">
                        {company.lastFundingAmount}
                      </p>
                    </div>
                  </div>

                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Round</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Lead Investors</TableHead>
                        <TableHead>Valuation</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {company.fundingRounds.map((round, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">
                            {round.date}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{round.type}</Badge>
                          </TableCell>
                          <TableCell className="font-semibold text-primary">
                            {round.amount}
                          </TableCell>
                          <TableCell>{round.leadInvestors.join(", ")}</TableCell>
                          <TableCell>{round.valuation || "—"}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="people" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Key People
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {company.founders.map((founder, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-4 rounded-lg border border-border p-4"
                      >
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={founder.avatar} alt={founder.name} />
                          <AvatarFallback>
                            {founder.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-foreground">
                            {founder.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {founder.title}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="news" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Newspaper className="h-5 w-5" />
                    Recent News
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {company.news.length > 0 ? (
                    <div className="space-y-4">
                      {company.news.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-4 rounded-lg border border-border p-4"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                            <Newspaper className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              {item.title}
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {item.source} • {item.date}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="py-8 text-center text-muted-foreground">
                      No recent news available
                    </p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Investors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {company.investors.map((investor, index) => (
                  <Badge key={index} variant="outline">
                    {investor}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Similar Companies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {["Anthropic", "Databricks", "Figma"].map((name) => (
                  <Link
                    key={name}
                    href={`/company/${name.toLowerCase()}`}
                    className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted"
                  >
                    <div className="h-8 w-8 rounded bg-muted" />
                    <span className="text-sm font-medium">{name}</span>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="p-6">
              <Briefcase className="h-8 w-8 text-primary" />
              <h3 className="mt-4 font-semibold text-foreground">
                Want more insights?
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Unlock detailed financials, contact info, and predictive
                analytics with Pro.
              </p>
              <Button className="mt-4 w-full">Upgrade to Pro</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function QuickStat({
  icon: Icon,
  label,
  value,
  highlight = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-4 w-4" />
        <span className="text-xs">{label}</span>
      </div>
      <p
        className={`mt-1 text-lg font-semibold ${
          highlight ? "text-primary" : "text-foreground"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function InfoItem({
  icon: Icon,
  label,
  value,
  isLink = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  isLink?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Icon className="h-5 w-5 text-muted-foreground" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        {isLink ? (
          <a
            href={`https://${value}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-primary hover:underline"
          >
            {value}
          </a>
        ) : (
          <p className="text-sm font-medium text-foreground">{value}</p>
        )}
      </div>
    </div>
  );
}
