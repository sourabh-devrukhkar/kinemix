import { notFound } from 'next/navigation';
import LessonViewer from '../../components/lesson/LessonViewer';

export function generateStaticParams() {
  return [{ lessonId: 'EL-M01-C01-L01' }];
}

export default function LessonPage({ params }: { params: { lessonId: string } }) {
  if (params.lessonId !== 'EL-M01-C01-L01') notFound();
  return <LessonViewer />;
}
