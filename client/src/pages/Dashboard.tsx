import React from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { StatusBadge } from "@/components/BlueprintLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  FileText, 
  Search, 
  Filter, 
  MoreVertical, 
  Plus,
  ArrowRight,
  Clock,
  CheckCircle2,
  BrainCircuit,
  Award,
  Calendar
} from "lucide-react";

export default function Dashboard() {
  const [, navigate] = useLocation();

  // Queries
  const assignmentsQuery = trpc.assignments.list.useQuery();
  const statsQuery = trpc.analytics.getStats.useQuery();
  
  const assignments = assignmentsQuery.data || [];
  const stats = statsQuery.data || {
    totalAssignments: 0,
    completedAssignments: 0,
    processingAssignments: 0,
    totalQuestionsGenerated: 0,
    totalMarks: 0
  };
  
  const isLoading = assignmentsQuery.isLoading || statsQuery.isLoading;

  const activeGenerations = assignments.filter(a => a.status === "processing");
  const recentAssignments = assignments.filter(a => a.status !== "processing").slice(0, 5);

  return (
    <div className="flex flex-col gap-[32px]">
      {/* Welcome Header - Exact Replica Style */}
      <div className="flex flex-col gap-[4px]">
        <h1 className="text-[36px] font-bold tracking-[-1.44px] text-[#303030]">
          Welcome back, John Doe!
        </h1>
        <p className="text-[18px] text-[#5E5E5E] tracking-[-0.72px] font-medium opacity-80">
          Here's what's happening with your assignments today.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[20px]">
        {[
          { label: "Total Assignments", value: stats.totalAssignments, icon: FileText, color: "bg-[#FF5623]/10 text-[#FF5623]" },
          { label: "Completed", value: stats.completedAssignments, icon: CheckCircle2, color: "bg-[#10B981]/10 text-[#10B981]" },
          { label: "Questions Generated", value: stats.totalQuestionsGenerated, icon: BrainCircuit, color: "bg-[#8B5CF6]/10 text-[#8B5CF6]" },
          { label: "Total Marks", value: stats.totalMarks, icon: Award, color: "bg-[#F59E0B]/10 text-[#F59E0B]" },
        ].map((stat, i) => (
          <Card key={i} className="p-[24px] rounded-[24px] border border-[#F0F0F0] shadow-subtle flex flex-col gap-[20px] bg-white">
            <div className={`w-[48px] h-[48px] rounded-[14px] ${stat.color} flex items-center justify-center`}>
              <stat.icon className="w-[24px] h-[24px]" />
            </div>
            <div className="flex flex-col gap-[4px]">
              <span className="text-[14px] font-bold text-[#A9A9A9] uppercase tracking-wider">{stat.label}</span>
              <span className="text-[32px] font-bold text-[#303030] tracking-[-1.28px]">
                {isLoading ? <Skeleton className="h-[40px] w-[60px]" /> : stat.value}
              </span>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-[24px]">
        {/* Active Generations */}
        <div className="xl:col-span-1 flex flex-col gap-[20px]">
          <div className="flex items-center justify-between">
            <h2 className="text-[20px] font-bold text-[#303030] tracking-[-0.8px]">Active Generations</h2>
            <span className="bg-[#FF5623]/10 text-[#FF5623] px-[12px] py-[4px] rounded-full text-[12px] font-bold">
              {activeGenerations.length} Running
            </span>
          </div>
          
          <div className="flex flex-col gap-[12px]">
            {activeGenerations.length === 0 ? (
              <div className="p-[32px] rounded-[24px] border border-dashed border-[#DADADA] bg-[#F6F6F6]/50 flex flex-col items-center justify-center text-center">
                <Clock className="w-10 h-10 text-[#A9A9A9] mb-3 opacity-50" />
                <p className="text-[14px] font-bold text-[#5E5E5E]">No active generations</p>
                <p className="text-[12px] text-[#A9A9A9] mt-1">Assignments you create will appear here.</p>
              </div>
            ) : (
              activeGenerations.map(gen => (
                <Card key={gen.id} className="p-[16px] rounded-[20px] border border-[#F0F0F0] shadow-subtle flex items-center gap-[12px] bg-white">
                  <div className="w-[44px] h-[44px] rounded-full bg-[#FF5623]/10 flex items-center justify-center">
                    <BrainCircuit className="w-[22px] h-[22px] text-[#FF5623] animate-pulse" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] font-bold text-[#303030] truncate">{gen.title}</p>
                    <p className="text-[12px] text-[#5E5E5E] font-medium">AI is crafting questions...</p>
                  </div>
                  <div className="w-[44px] h-[44px] rounded-full border-[2px] border-[#F0F0F0] flex items-center justify-center">
                    <span className="text-[11px] font-bold text-[#303030]">25%</span>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>

        {/* Recent Assignments */}
        <div className="xl:col-span-2 flex flex-col gap-[20px]">
          <div className="flex items-center justify-between">
            <h2 className="text-[20px] font-bold text-[#303030] tracking-[-0.8px]">Recent Assignments</h2>
            <Button variant="ghost" size="sm" className="text-[#FF5623] hover:text-[#e56820] font-bold text-[14px]" onClick={() => navigate("/assignments")}>
              View All <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          <Card className="rounded-[24px] border border-[#F0F0F0] shadow-subtle overflow-hidden bg-white">
            <table className="w-full text-left">
              <thead className="bg-[#F6F6F6]/50 border-b border-[#F0F0F0]">
                <tr>
                  <th className="px-[24px] py-[18px] text-[12px] font-bold text-[#A9A9A9] uppercase tracking-wider">Title</th>
                  <th className="px-[24px] py-[18px] text-[12px] font-bold text-[#A9A9A9] uppercase tracking-wider">Due Date</th>
                  <th className="px-[24px] py-[18px] text-[12px] font-bold text-[#A9A9A9] uppercase tracking-wider">Status</th>
                  <th className="px-[24px] py-[18px] text-[12px] font-bold text-[#A9A9A9] uppercase tracking-wider">Marks</th>
                  <th className="px-[24px] py-[18px] text-[12px] font-bold text-[#A9A9A9] uppercase tracking-wider"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0]">
                {isLoading ? (
                  [...Array(3)].map((_, i) => (
                    <tr key={i}>
                      <td className="px-[24px] py-[20px]"><Skeleton className="h-4 w-[120px]" /></td>
                      <td className="px-[24px] py-[20px]"><Skeleton className="h-4 w-[80px]" /></td>
                      <td className="px-[24px] py-[20px]"><Skeleton className="h-6 w-[60px] rounded-full" /></td>
                      <td className="px-[24px] py-[20px]"><Skeleton className="h-4 w-[40px]" /></td>
                      <td className="px-[24px] py-[20px]"><Skeleton className="h-8 w-8 rounded-full" /></td>
                    </tr>
                  ))
                ) : recentAssignments.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-[24px] py-[60px] text-center">
                      <div className="flex flex-col items-center gap-[16px]">
                        <p className="text-[16px] font-medium text-[#5E5E5E]">No assignments found yet.</p>
                        <Button 
                          onClick={() => navigate("/create")}
                          className="h-[44px] px-[24px] bg-[#1A1A1A] text-white rounded-full flex items-center gap-[8px] border-[3px] border-[#FF5623] shadow-lg font-bold"
                        >
                          <Plus className="w-[18px] h-[18px]" />
                          Create First Assignment
                        </Button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  recentAssignments.map((assignment: any) => (
                    <tr key={assignment.id} className="hover:bg-[#F6F6F6] transition-colors cursor-pointer group" onClick={() => navigate(`/assignment/${assignment.id}`)}>
                      <td className="px-[24px] py-[20px]">
                        <div className="flex items-center gap-[12px]">
                          <div className="w-[36px] h-[36px] rounded-[10px] bg-[#F6F6F6] flex items-center justify-center text-[#5E5E5E] group-hover:bg-[#FF5623]/10 group-hover:text-[#FF5623] transition-colors">
                            <FileText className="w-[18px] h-[18px]" />
                          </div>
                          <span className="text-[15px] font-bold text-[#303030]">{assignment.title}</span>
                        </div>
                      </td>
                      <td className="px-[24px] py-[20px]">
                        <div className="flex items-center gap-[8px] text-[14px] text-[#5E5E5E] font-medium">
                          <Calendar className="w-[14px] h-[14px]" />
                          {new Date(assignment.dueDate).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-[24px] py-[20px]">
                        <StatusBadge status={assignment.status} />
                      </td>
                      <td className="px-[24px] py-[20px]">
                        <span className="text-[15px] font-bold text-[#303030]">{assignment.totalMarks}</span>
                      </td>
                      <td className="px-[24px] py-[20px] text-right">
                        <Button variant="ghost" size="icon" className="rounded-full hover:bg-white hover:shadow-subtle">
                          <MoreVertical className="w-[18px] h-[18px] text-[#A9A9A9]" />
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </Card>
        </div>
      </div>
    </div>
  );
}


