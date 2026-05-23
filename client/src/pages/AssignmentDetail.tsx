import React from "react";
import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import { DifficultyBadge } from "@/components/BlueprintLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { FileDown, RotateCcw } from "lucide-react";

export default function AssignmentDetail() {
  const [, params] = useRoute("/assignment/:id");
  const assignmentId = params?.id;

  const assignmentQuery = trpc.assignments.getById.useQuery(
    { id: assignmentId! },
    { enabled: !!assignmentId }
  );

  const paperQuery = trpc.questionPapers.getByAssignmentId.useQuery(
    { assignmentId: assignmentId! },
    { enabled: !!assignmentId }
  );

  const assignment = assignmentQuery.data;
  const paper = paperQuery.data;

  if (assignmentQuery.isLoading || paperQuery.isLoading) {
    return (
      <div className="flex flex-col gap-[24px]">
        <Skeleton className="h-[100px] w-full rounded-[32px]" />
        <Skeleton className="h-[800px] w-full rounded-[32px]" />
      </div>
    );
  }

  if (!assignment || !paper) {
    return (
      <div className="flex flex-col items-center justify-center h-[500px] text-center gap-4">
        <h2 className="text-2xl font-bold">Paper not generated yet</h2>
        <p className="text-[#5E5E5E]">The AI is still working on your questions or there was an error.</p>
        <Button onClick={() => window.location.reload()}>Refresh Status</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[12px] font-sans pb-[100px]">
      {/* Top Banner */}
      <div className="w-full bg-[#181818]/80 backdrop-blur-md rounded-[32px] p-[24px] md:px-[32px] md:py-[24px] flex flex-col md:flex-row items-center justify-between gap-[24px]">
        <div className="flex flex-col gap-[8px] flex-1">
          <h1 className="text-[20px] font-bold text-white tracking-[-0.8px]">
            Your customized question paper for "{assignment.title}" is ready!
          </h1>
        </div>
        
        <button 
          onClick={() => paper.pdfUrl && window.open(paper.pdfUrl, '_blank')}
          className="h-[44px] bg-white px-[24px] rounded-full flex items-center gap-[8px] text-[16px] font-medium text-[#303030] shadow-modern hover:bg-[#F6F6F6] transition-all whitespace-nowrap"
        >
          <FileDown className="w-6 h-6" />
          <span>Download as PDF</span>
        </button>
      </div>

      {/* Main Paper Content */}
      <Card className="bg-white rounded-[32px] border-none shadow-subtle flex flex-col p-[32px] gap-[48px] min-h-[1000px] relative overflow-hidden">
        {/* Paper Header */}
        <div className="flex flex-col items-center text-center gap-[12px] font-inter">
          <h2 className="text-[32px] font-bold text-[#303030] tracking-[-0.96px] uppercase leading-tight">
            Delhi Public School, Sector-4, Bokaro
          </h2>
          <div className="text-[24px] font-semibold text-[#303030]">
            Subject: {assignment.title} | Class: Assessment
          </div>
          
          <div className="w-full flex justify-between items-center text-[18px] font-semibold mt-[20px]">
            <span>Time Allowed: 45 minutes</span>
            <span>Maximum Marks: {assignment.totalMarks}</span>
          </div>
          
          <p className="w-full text-left text-[18px] font-semibold border-t border-[#DADADA] pt-[16px] italic text-[#303030]">
            All questions are compulsory unless stated otherwise.
          </p>
        </div>

        {/* Student Fields */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px] font-inter">
          {[
            { label: "Name", placeholder: "______________________" },
            { label: "Roll Number", placeholder: "________________" },
            { label: "Section", placeholder: "__________" }
          ].map((field, i) => (
            <div key={i} className="flex flex-col gap-[4px]">
              <span className="text-[18px] font-semibold text-[#303030]">{field.label}: {field.placeholder}</span>
            </div>
          ))}
        </div>

        {/* Sections */}
        <div className="flex flex-col gap-[56px] font-inter">
          {paper.sections.map((section: any, sIdx: number) => (
            <div key={sIdx} className="flex flex-col gap-[32px]">
              <div className="flex flex-col items-center">
                <h3 className="text-[24px] font-bold text-[#303030] tracking-[-0.96px] uppercase underline underline-offset-8 decoration-2">
                  Section {section.label}
                </h3>
                <h4 className="text-[20px] font-bold text-[#303030] mt-4">{section.title}</h4>
                <p className="text-[18px] font-medium text-[#303030] mt-[8px] text-center max-w-[800px]">
                  {section.instructions}
                </p>
              </div>

              <div className="flex flex-col gap-[32px]">
                {section.questions.map((q: any, qIdx: number) => (
                  <div key={q.id || qIdx} className="flex flex-col gap-[12px]">
                    <div className="flex items-start justify-between gap-[24px]">
                      <div className="flex-1 text-[18px] text-[#303030] leading-relaxed">
                        <span className="font-bold mr-[12px]">{q.questionNumber}.</span>
                        <DifficultyBadge difficulty={q.difficulty} />
                        <span className="ml-[12px]">{q.questionText}</span>
                      </div>
                      <span className="text-[18px] font-bold text-[#303030] whitespace-nowrap">
                        [{q.marks} Marks]
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Area */}
        <div className="mt-auto pt-[64px] flex flex-col items-center border-t border-[#DADADA] gap-[24px]">
           <span className="text-[18px] font-bold text-[#303030] uppercase tracking-[4px]">
             End of Question Paper
           </span>
        </div>
      </Card>

      {/* Floating Actions */}
      <div className="fixed bottom-[40px] left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md px-[12px] py-[12px] rounded-full shadow-modern flex items-center gap-[8px] z-50">
        <Button variant="ghost" className="rounded-full flex items-center gap-2 hover:bg-[#F6F6F6]">
          <RotateCcw className="w-5 h-5" />
          <span>Regenerate</span>
        </Button>
        <div className="w-[1px] h-[24px] bg-[#DADADA]" />
        <Button 
          onClick={() => paper.pdfUrl && window.open(paper.pdfUrl, '_blank')}
          className="bg-[#FF5623] hover:bg-[#e56820] text-white rounded-full px-[24px] h-[46px] font-bold"
        >
          <FileDown className="w-5 h-5 mr-2" />
          Download PDF
        </Button>
      </div>
    </div>
  );
}

