import { StudentDiary } from "@/types/diaries";

interface DiaryCardProps {
  diary: StudentDiary;
}

export default function DiaryCard({ diary }: DiaryCardProps) {
  return (
    <div className="p-6 border border-gray-200 rounded-lg bg-white shadow-xs">
      <h3 className="text-xl font-bold text-gray-900">{diary.name}</h3>
      <p className="text-xs text-teal-700 font-medium mt-1">{diary.designation}</p>
      <p className="text-sm text-gray-600 mt-3">{diary.description}</p>
    </div>
  );
}

