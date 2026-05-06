"use client";

import {
  BriefcaseBusiness,
  Building2,
  Clock,
  Info,
  PauseCircle,
  TrendingUp,
  Users,
} from "lucide-react";

import { useDashboardStats } from "@/hooks/use-dashboard-stats";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function DashboardPage() {
  const { stats, isLoading, error } = useDashboardStats();

  const dashboardStats = [
    {
      title: "Total Applications",
      value: stats.totalApplications,
      icon: BriefcaseBusiness,
    },
    {
      title: "Companies",
      value: stats.totalCompanies,
      icon: Building2,
    },
    {
      title: "Submitted",
      value: stats.submitted,
      icon: Clock,
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      icon: TrendingUp,
    },
    {
      title: "Paused",
      value: stats.paused,
      icon: PauseCircle,
    },
    {
      title: "Closed",
      value: stats.closed,
      icon: Users,
      tooltip:
        "Closed applications are normal. Rejections are part of the job-search pipeline, not a judgment of your ability. Track them, learn from them, and keep moving.",
    },
  ];

  return (
    <TooltipProvider>
      <div className="w-full space-y-6">
        <section className="flex flex-col gap-2">
          <Badge variant="secondary" className="w-fit">
            Career Relationship Management
          </Badge>

          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              Your job search command center
            </h2>

            <p className="mt-2 max-w-2xl text-muted-foreground">
              Track companies, req IDs, recruiters, referrals, timelines,
              follow-ups, and cooldown periods in one place.
            </p>
          </div>
        </section>

        {error && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {dashboardStats.map((stat) => {
            const Icon = stat.icon;

            return (
              <Card key={stat.title} className="rounded-2xl">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </CardTitle>

                    {stat.tooltip && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            className="text-muted-foreground transition-colors hover:text-foreground"
                            aria-label={`${stat.title} info`}
                          >
                            <Info className="h-3.5 w-3.5" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">
                          <p>{stat.tooltip}</p>
                        </TooltipContent>
                      </Tooltip>
                    )}
                  </div>

                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>

                <CardContent>
                  <div className="text-3xl font-bold">
                    {isLoading ? "—" : stat.value}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </section>

        <section className="grid gap-4 xl:grid-cols-2">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-muted-foreground">
                Timeline events will appear here once we add application history.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Next Actions</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-muted-foreground">
                Follow-ups, recruiter replies, and recheck dates will appear
                here.
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </TooltipProvider>
  );
}