import { useEffect, useState } from 'react';
import LessonCard from '../components/LessonCard';
import PageHeader from '../components/PageHeader';
import { fetchLessons } from '../services/lessonService';

function LessonsPage() {
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    fetchLessons().then(setLessons);
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Learning"
        title="Sustainability lessons"
        description="Explore curated lessons on renewable energy, waste reduction, and eco-friendly lifestyle design."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {lessons.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </div>
  );
}

export default LessonsPage;

