import type { Metadata } from "next";
import StudentDiaries from "@/components/diaries/StudentDiaries";

export const metadata: Metadata = {
  title: "Student Diaries | BitElevate by Cynbit",
  description:
    "Raw reflections, learnings, and engineering logs from students and fellows at BitElevate.",
};

export default function StudentDiariesPage() {
  return (
    <div className="flex-1 flex flex-col justify-center">
      <StudentDiaries />
    </div>
  );
}

