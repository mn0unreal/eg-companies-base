"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import {
  Search,
  SlidersHorizontal,
  Grid3X3,
  List,
  ArrowUpDown,
  X,
  Building2,
  MapPin,
  Users,
  DollarSign,
  Calendar,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { companies, industries, fundingStages, locations } from "@/lib/data";

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("relevance");
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [selectedStages, setSelectedStages] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(true);

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const matchesSearch =
        searchQuery === "" ||
        company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.industries.some((i) =>
          i.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesIndustry =
        selectedIndustries.length === 0 ||
        company.industries.some((i) => selectedIndustries.includes(i));

      const matchesLocation =
        selectedLocations.length === 0 ||
        selectedLocations.some((loc) => company.headquarters.includes(loc));

      return matchesSearch && matchesIndustry && matchesLocation;
    });
  }, [searchQuery, selectedIndustries, selectedStages, selectedLocations]);

  const toggleFilter = (
    value: string,
    selected: string[],
    setSelected: (val: string[]) => void
  ) => {
    if (selected.includes(value)) {
      setSelected(selected.filter((v) => v !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

  const clearAllFilters = () => {
    setSelectedIndustries([]);
    setSelectedStages([]);
    setSelectedLocations([]);
    setSearchQuery("");
  };

  const activeFiltersCount =
    selectedIndustries.length + selectedStages.length + selectedLocations.length;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">
            Discover Companies
          </h1>
          <p className="mt-2 text-muted-foreground">
            Explore {companies.length.toLocaleString()}+ companies across industries
          </p>
        </div>

        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search companies, industries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2 md:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="ml-1">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[160px]">
                <ArrowUpDown className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="funding">Total Funding</SelectItem>
                <SelectItem value="founded">Recently Founded</SelectItem>
                <SelectItem value="employees">Employee Count</SelectItem>
              </SelectContent>
            </Select>

            <div className="hidden items-center rounded-md border border-border md:flex">
              <Button
                variant={viewMode === "grid" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="rounded-r-none"
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="rounded-l-none"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside
            className={`${
              showFilters ? "block" : "hidden"
            } w-full shrink-0 md:block md:w-64`}
          >
            <div className="sticky top-24 rounded-lg border border-border bg-card p-4">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold text-foreground">Filters</h2>
                {activeFiltersCount > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearAllFilters}
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground"
                  >
                    Clear all
                  </Button>
                )}
              </div>

              <Accordion
                type="multiple"
                defaultValue={["industries", "stages", "locations"]}
                className="w-full"
              >
                <AccordionItem value="industries" className="border-b-0">
                  <AccordionTrigger className="py-3 text-sm font-medium">
                    Industry
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      {industries.map((industry) => (
                        <label
                          key={industry}
                          className="flex cursor-pointer items-center gap-2 text-sm"
                        >
                          <Checkbox
                            checked={selectedIndustries.includes(industry)}
                            onCheckedChange={() =>
                              toggleFilter(
                                industry,
                                selectedIndustries,
                                setSelectedIndustries
                              )
                            }
                          />
                          <span className="text-muted-foreground hover:text-foreground">
                            {industry}
                          </span>
                        </label>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="stages" className="border-b-0">
                  <AccordionTrigger className="py-3 text-sm font-medium">
                    Funding Stage
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      {fundingStages.map((stage) => (
                        <label
                          key={stage}
                          className="flex cursor-pointer items-center gap-2 text-sm"
                        >
                          <Checkbox
                            checked={selectedStages.includes(stage)}
                            onCheckedChange={() =>
                              toggleFilter(
                                stage,
                                selectedStages,
                                setSelectedStages
                              )
                            }
                          />
                          <span className="text-muted-foreground hover:text-foreground">
                            {stage}
                          </span>
                        </label>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="locations" className="border-b-0">
                  <AccordionTrigger className="py-3 text-sm font-medium">
                    Location
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      {locations.map((location) => (
                        <label
                          key={location}
                          className="flex cursor-pointer items-center gap-2 text-sm"
                        >
                          <Checkbox
                            checked={selectedLocations.includes(location)}
                            onCheckedChange={() =>
                              toggleFilter(
                                location,
                                selectedLocations,
                                setSelectedLocations
                              )
                            }
                          />
                          <span className="text-muted-foreground hover:text-foreground">
                            {location}
                          </span>
                        </label>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </aside>

          {/* Results */}
          <div className="flex-1">
            {/* Active Filters */}
            {activeFiltersCount > 0 && (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  Active filters:
                </span>
                {selectedIndustries.map((industry) => (
                  <Badge
                    key={industry}
                    variant="secondary"
                    className="gap-1 pr-1"
                  >
                    {industry}
                    <button
                      onClick={() =>
                        toggleFilter(
                          industry,
                          selectedIndustries,
                          setSelectedIndustries
                        )
                      }
                      className="ml-1 rounded-full p-0.5 hover:bg-muted-foreground/20"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
                {selectedLocations.map((location) => (
                  <Badge
                    key={location}
                    variant="secondary"
                    className="gap-1 pr-1"
                  >
                    {location}
                    <button
                      onClick={() =>
                        toggleFilter(
                          location,
                          selectedLocations,
                          setSelectedLocations
                        )
                      }
                      className="ml-1 rounded-full p-0.5 hover:bg-muted-foreground/20"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}

            <div className="mb-4 text-sm text-muted-foreground">
              Showing {filteredCompanies.length} companies
            </div>

            {viewMode === "grid" ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCompanies.map((company) => (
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
                            <h3 className="font-semibold text-foreground">
                              {company.name}
                            </h3>
                            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                              {company.shortDescription}
                            </p>
                          </div>
                        </div>

                        <Separator className="my-4" />

                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span className="truncate">{company.headquarters}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Users className="h-4 w-4" />
                            <span>{company.employees}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <DollarSign className="h-4 w-4" />
                            <span className="font-medium text-primary">
                              {company.totalFunding}
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1">
                          {company.industries.slice(0, 2).map((industry) => (
                            <Badge
                              key={industry}
                              variant="secondary"
                              className="text-xs"
                            >
                              {industry}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredCompanies.map((company) => (
                  <Link key={company.id} href={`/company/${company.id}`}>
                    <Card className="transition-all hover:border-primary/50 hover:shadow-md">
                      <CardContent className="flex items-center gap-6 p-4">
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                          <img
                            src={company.logo}
                            alt={company.name}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-foreground">
                              {company.name}
                            </h3>
                            <Badge variant="outline" className="text-xs">
                              {company.status}
                            </Badge>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                            {company.shortDescription}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1">
                            {company.industries.map((industry) => (
                              <Badge
                                key={industry}
                                variant="secondary"
                                className="text-xs"
                              >
                                {industry}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="hidden shrink-0 grid-cols-3 gap-8 text-center md:grid">
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Funding
                            </p>
                            <p className="font-semibold text-primary">
                              {company.totalFunding}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Employees
                            </p>
                            <p className="font-semibold text-foreground">
                              {company.employees}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Founded
                            </p>
                            <p className="font-semibold text-foreground">
                              {company.founded}
                            </p>
                          </div>
                        </div>

                        <ExternalLink className="h-5 w-5 shrink-0 text-muted-foreground" />
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}

            {filteredCompanies.length === 0 && (
              <div className="py-16 text-center">
                <Building2 className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  No companies found
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Try adjusting your search or filters
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={clearAllFilters}
                >
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
