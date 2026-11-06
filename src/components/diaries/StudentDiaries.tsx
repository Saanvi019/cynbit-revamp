import DiaryCard from "./DiaryCard";
import DiaryCarousel from "./DiaryCarousel";
import { studentDiariesData } from "@/data/diaries";

export default function StudentDiaries() {
  return (
    <section id="diaries" className="py-16 px-6 max-w-7xl mx-auto w-full">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">Student Diaries</h2>
        <p className="text-gray-600 mt-2">Personal logs and engineering reflections from BitElevate</p>
      </div>
      <DiaryCarousel>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {studentDiariesData.map((diary) => (
            <DiaryCard key={diary.id} diary={diary} />
          ))}
        </div>
      </DiaryCarousel>
    </section>
  );
}

