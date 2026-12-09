import { Link } from "react-router"
import { BookOpen, ChevronLeft, Clock3, MessageCircle, Sparkles } from "lucide-react"
import type { Course } from "../data/catalog"
import { fa } from "../lib/format"

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Link to={`/courses/${course.id}`} className="course-card">
      <div className={`course-art ${course.color}`}>
        <span className="course-art-label" dir="ltr">
          {course.subtitle}
        </span>
        <div className="course-symbol">
          {course.color === "brand" ? (
            <Sparkles />
          ) : course.color === "navy" ? (
            <BookOpen />
          ) : (
            <MessageCircle />
          )}
        </div>
        <span className="course-art-bottom">
          MENVIO ACADEMY <span>↗</span>
        </span>
      </div>
      <div className="course-info">
        <small>
          {course.category} <span>• مقدماتی</span>
        </small>
        <h3>{course.title}</h3>
        <div>
          <span>
            <Clock3 size={13} />
            {fa(course.sessions)} جلسه آموزشی
          </span>
          <span className="text-link">
            مشاهده مسیر
            <ChevronLeft size={14} />
          </span>
        </div>
      </div>
    </Link>
  )
}
