import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F6F6F6] text-[#303030] font-sans">
      <h1 className="text-[120px] font-bold tracking-tighter opacity-10">404</h1>
      <div className="flex flex-col items-center gap-[24px] -mt-[40px]">
        <h2 className="text-[32px] font-bold tracking-[-0.96px]">Page Not Found</h2>
        <p className="text-[16px] text-[#5E5E5E] max-w-[400px] text-center">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Button onClick={() => navigate("/")} className="bg-[#181818] rounded-full px-[32px]">
          Go Home
        </Button>
      </div>
    </div>
  );
}
