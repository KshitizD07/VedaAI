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
  Plus,
  ArrowRight,
  MoreVertical,
  Calendar,
  Filter
} from "lucide-react";

export default function Assignments() {
  const [, navigate] = useLocation();
  const assignmentsQuery = trpc.assignments.list.useQuery();
  const assignments = assignmentsQuery.data || [];
  const isLoading = assignmentsQuery.isLoading;

  if (isLoading) {
    return (
      <div className="flex flex-col gap-[24px]">
        <div className="flex items-center justify-between">
          <Skeleton className="h-[40px] w-[200px]" />
          <Skeleton className="h-[40px] w-[150px]" />
        </div>
        <Card className="p-[24px]">
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-[60px] w-full rounded-[12px]" />
            ))}
          </div>
        </Card>
      </div>
    );
  }

  if (assignments.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center min-h-[60vh]">
        {/* Exact Replica of Empty State Illustration */}
        <div className="relative mb-[40px]">
          {/* Document Background */}
          <div className="w-[120px] h-[160px] bg-[#F6F6F6] rounded-[16px] border-[2px] border-[#DADADA] relative overflow-hidden flex flex-col p-[16px] gap-[12px]">
            <div className="w-full h-[8px] bg-[#DADADA] rounded-full" />
            <div className="w-[70%] h-[8px] bg-[#DADADA] rounded-full" />
            <div className="w-full h-[8px] bg-[#DADADA] rounded-full" />
            <div className="w-[85%] h-[8px] bg-[#DADADA] rounded-full" />
            <div className="w-[40%] h-[8px] bg-[#DADADA] rounded-full mt-auto" />
          </div>
          
          {/* Magnifying Glass Overlay */}
          <div className="absolute -bottom-[20px] -right-[30px] w-[100px] h-[100px] bg-white rounded-full shadow-modern border-[2px] border-[#F0F0F0] flex items-center justify-center">
            <Search className="w-[48px] h-[48px] text-[#FF5623]" />
          </div>
        </div>

        <div className="text-center flex flex-col gap-[12px]">
          <h2 className="text-[28px] font-bold text-[#303030] tracking-[-1.12px]">
            No assignments yet
          </h2>
          <p className="text-[18px] text-[#5E5E5E] tracking-[-0.72px] max-w-[400px]">
            Click on "Create Assignment" to get started with your first AI-generated assessment.
          </p>
          
          <div className="mt-[24px]">
            <Button 
              onClick={() => navigate("/create")}
              className="h-[52px] px-[32px] bg-[#1A1A1A] text-white rounded-full flex items-center gap-[12px] border-[5px] border-[#FF5623] shadow-[0_0_20px_rgba(255,86,35,0.3)] hover:shadow-[0_0_25px_rgba(255,86,35,0.5)] transition-all font-bold"
            >
              <Plus className="w-[20px] h-[20px] stroke-[3px]" />
              <span className="text-[17px] tracking-[-0.34px]">Create Assignment</span>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[32px]">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-[4px]">
          <h1 className="text-[32px] font-bold tracking-[-1.28px] text-[#303030]">Assignments</h1>
          <p className="text-[16px] text-[#5E5E5E] font-medium">Manage and track all your class assessments</p>
        </div>
        <div className="flex items-center gap-[12px]">
          <Button variant="outline" className="h-[44px] px-[16px] rounded-[12px] border-[#DADADA] flex items-center gap-[8px] font-bold text-[#5E5E5E]">
            <Filter className="w-[18px] h-[18px]" />
            Filter
          </Button>
          <Button 
            onClick={() => navigate("/create")}
            className="h-[44px] px-[20px] bg-[#1A1A1A] text-white rounded-full flex items-center gap-[8px] border-[3px] border-[#FF5623] shadow-lg font-bold"
          >
            <Plus className="w-[18px] h-[18px]" />
            Create
          </Button>
        </div>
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
            {assignments.map((assignment: any) => (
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
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
