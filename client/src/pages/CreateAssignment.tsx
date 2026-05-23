import React, { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { useLocation } from "wouter";
import { 
  Calendar, 
  Upload, 
  ChevronDown, 
  X, 
  Plus, 
  Minus,
  Mic,
  ArrowLeft,
  ArrowRight
} from "lucide-react";

const QUESTION_TYPES = [
  "Multiple Choice Questions", 
  "Short Questions", 
  "Diagram/Graph-Based Questions", 
  "Numerical Problems"
];

export default function CreateAssignment() {
  const [, navigate] = useLocation();
  const [formData, setFormData] = useState<any>({
    title: "",
    questionTypes: ["Multiple Choice Questions"],
    totalQuestions: 10,
    totalMarks: 50,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createAssignmentMutation = trpc.assignments.create.useMutation();

  const handleQuestionTypeToggle = (type: string) => {
    const current = formData.questionTypes || [];
    const updated = current.includes(type)
      ? current.filter((t: any) => t !== type)
      : [...current, type];
    setFormData({ ...formData, questionTypes: updated });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.title.trim()) {
      toast.error("Please enter an assignment title");
      return;
    }
    if (formData.totalQuestions <= 0) {
      toast.error("Number of questions must be greater than 0");
      return;
    }
    if (formData.totalMarks <= 0) {
      toast.error("Total marks must be greater than 0");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await createAssignmentMutation.mutateAsync(formData);
      toast.success("Assignment created!");
      navigate(`/assignment/${result.assignmentId}`);
    } catch (err) {
      toast.error("Failed to create assignment");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-[32px] font-sans pb-[80px]">
      {/* Page Header */}
      <div className="w-full max-w-[810px] flex items-center p-[8px] gap-[12px] h-[66px]">
        <div className="w-[12px] h-[12px] bg-[#FF5623] rounded-full shadow-[0px_0px_10px_rgba(255,86,35,0.5)]" />
        <div className="flex flex-col">
          <h1 className="text-[20px] font-bold text-[#303030] tracking-[-0.8px] leading-tight">Create Assignment</h1>
          <p className="text-[14px] text-[#5E5E5E]/60 tracking-[-0.56px]">Set up a new assignment for your students</p>
        </div>
      </div>

      {/* Progress Indicator - Exact 815px width */}
      <div className="w-full max-w-[815px] flex items-center gap-[12px]">
        <div className="flex-1 h-[5px] bg-[#303030] rounded-full" />
        <div className="flex-1 h-[5px] bg-[#DADADA] rounded-full" />
      </div>

      {/* Main Form Card - Exact 810px width */}
      <Card className="w-full max-w-[810px] bg-white rounded-[32px] border border-[#DADADA] p-[32px] shadow-modern flex flex-col gap-[32px]">
        <div className="flex flex-col gap-[2px]">
          <h2 className="text-[20px] font-bold text-[#303030] tracking-[-0.8px]">Assignment Details</h2>
          <p className="text-[14px] text-[#5E5E5E]/80 tracking-[-0.56px]">Basic information about your assignment</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-[24px]">
          {/* File Upload Zone - Exact 746x202 */}
          <div className="flex flex-col gap-[12px]">
            <div className="w-full h-[202px] bg-white border-[1.75px] border-[#DADADA] border-dashed rounded-[24px] flex flex-col items-center justify-center gap-[16px] text-center hover:border-[#FF5623]/50 transition-all cursor-pointer group relative overflow-hidden">
              <div className="w-[40px] h-[40px] bg-white shadow-subtle rounded-[8px] flex items-center justify-center text-[#FF5623]">
                <Upload className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-[4px]">
                <p className="text-[16px] font-medium text-[#303030] tracking-[-0.64px]">Choose a file or drag & drop it here</p>
                <p className="text-[14px] text-[#A9A9A9] tracking-[-0.56px]">JPEG, PNG, upto 10MB</p>
              </div>
              <div className="bg-[#F6F6F6] px-[24px] h-[36px] flex items-center justify-center rounded-full text-[14px] font-medium text-[#303030] group-hover:bg-[#FF5623] group-hover:text-white transition-all">
                Browse Files
              </div>
              <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
            </div>
            <p className="text-[16px] font-medium text-[#5E5E5E]/60 text-center tracking-[-0.64px]">
              Upload images of your preferred document/image
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
            <div className="flex flex-col gap-[8px]">
              <Label className="text-[16px] font-bold text-[#303030] tracking-[-0.64px]">Assignment Title</Label>
              <Input
                placeholder="e.g., Mathematics Final Exam"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="h-[44px] rounded-full border-[#DADADA] bg-white px-[16px] focus:ring-[#FF5623]"
              />
            </div>
            <div className="flex flex-col gap-[8px]">
              <Label className="text-[16px] font-bold text-[#303030] tracking-[-0.64px]">Due Date</Label>
              <div className="relative">
                <Input
                  type="date"
                  className="h-[44px] rounded-full border-[#DADADA] bg-white px-[16px] pr-[40px] focus:ring-[#FF5623]"
                />
                <Calendar className="absolute right-[16px] top-1/2 -translate-y-1/2 w-5 h-5 text-[#A9A9A9]" />
              </div>
            </div>
          </div>

          {/* Question Type Selector */}
          <div className="flex flex-col gap-[16px]">
            <Label className="text-[16px] font-bold text-[#303030] tracking-[-0.64px]">Question Type</Label>
            <div className="flex flex-col gap-[12px] max-w-[471px]">
              {QUESTION_TYPES.map((type) => {
                const isSelected = formData.questionTypes.includes(type);
                return (
                  <div key={type} className="flex items-center gap-[12px]">
                    <button
                      type="button"
                      onClick={() => handleQuestionTypeToggle(type)}
                      className={`flex-1 h-[44px] bg-white rounded-full border ${isSelected ? 'border-[#FF5623]' : 'border-[#DADADA]'} flex items-center justify-between px-[16px] shadow-subtle transition-all`}
                    >
                      <span className="text-[16px] font-medium text-[#303030] tracking-[-0.64px]">{type}</span>
                      <ChevronDown className="w-4 h-4 text-[#303030]" />
                    </button>
                    <button type="button" className="w-[16px] h-[16px] text-[#A9A9A9] hover:text-[#303030] transition-all"><X className="w-full h-full" /></button>
                  </div>
                );
              })}
              <button className="flex items-center gap-[12px] mt-[8px]">
                <div className="w-[36px] h-[36px] bg-[#181818] rounded-full flex items-center justify-center text-white shadow-modern">
                  <Plus className="w-5 h-5" />
                </div>
                <span className="text-[14px] font-bold text-[#303030] tracking-[-0.56px]">Add Question Type</span>
              </button>
            </div>
          </div>

          {/* Counters - Exact 100x44 */}
          <div className="flex justify-end gap-[40px] border-t border-[#DADADA] pt-[24px]">
            <div className="flex flex-col items-center gap-[16px]">
              <span className="text-[16px] font-medium text-[#303030] tracking-[-0.64px]">No. of Questions</span>
              <div className="w-[100px] h-[44px] bg-white border border-[#DADADA] rounded-full flex items-center justify-between px-[8px] shadow-subtle">
                <button type="button" onClick={() => setFormData({...formData, totalQuestions: Math.max(1, formData.totalQuestions - 1)})} className="text-[#A9A9A9] p-1"><Minus className="w-4 h-4" /></button>
                <span className="text-[16px] font-bold text-[#303030]">{formData.totalQuestions}</span>
                <button type="button" onClick={() => setFormData({...formData, totalQuestions: formData.totalQuestions + 1})} className="text-[#303030] p-1"><Plus className="w-4 h-4" /></button>
              </div>
            </div>
            <div className="flex flex-col items-center gap-[16px]">
              <span className="text-[16px] font-medium text-[#303030] tracking-[-0.64px]">Marks</span>
              <div className="w-[100px] h-[44px] bg-white border border-[#DADADA] rounded-full flex items-center justify-between px-[8px] shadow-subtle">
                <button type="button" onClick={() => setFormData({...formData, totalMarks: Math.max(1, formData.totalMarks - 1)})} className="text-[#A9A9A9] p-1"><Minus className="w-4 h-4" /></button>
                <span className="text-[16px] font-bold text-[#303030]">{formData.totalMarks}</span>
                <button type="button" onClick={() => setFormData({...formData, totalMarks: formData.totalMarks + 1})} className="text-[#303030] p-1"><Plus className="w-4 h-4" /></button>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="flex flex-col gap-[8px]">
            <Label className="text-[16px] font-bold text-[#303030] tracking-[-0.64px]">Additional Information (For better output)</Label>
            <div className="w-full h-[102px] bg-white border border-[#DADADA] border-dashed rounded-[16px] p-[16px] relative">
              <textarea
                placeholder="e.g Generate a question paper for 3 hour exam duration..."
                className="w-full h-full bg-transparent border-none resize-none focus:ring-0 text-[14px] text-[#303030] placeholder:text-[#A9A9A9]"
              />
              <button type="button" className="absolute right-[16px] bottom-[16px] w-[36px] h-[36px] bg-[#F6F6F6] rounded-full flex items-center justify-center text-[#303030] shadow-subtle">
                <Mic className="w-5 h-5" />
              </button>
            </div>
          </div>
        </form>
      </Card>

      {/* Footer Navigation - Exact 810px width */}
      <div className="w-full max-w-[810px] flex items-center justify-between mt-[16px]">
        <button 
          onClick={() => navigate("/")}
          className="h-[46px] px-[24px] bg-white border border-[#DADADA] rounded-full flex items-center gap-[12px] text-[16px] font-bold text-[#303030] shadow-subtle hover:bg-[#F6F6F6] transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Previous</span>
        </button>
        <button 
          onClick={handleSubmit} 
          disabled={isSubmitting} 
          className="h-[46px] px-[32px] bg-[#181818] rounded-full font-bold text-white shadow-modern hover:bg-[#303030] transition-all flex items-center gap-[12px]"
        >
          <span>{isSubmitting ? "Creating..." : "Next"}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
