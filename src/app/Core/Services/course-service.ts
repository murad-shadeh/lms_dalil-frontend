import { Service, signal, Signal } from '@angular/core';

export interface Course {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  startDate: Date;
  discount?: number;
  isActive?: boolean;
}

@Service()
export class CourseService {
  constructor() {
    console.log('Course service instance created');
  }
  // I want it private cuz don't want any component to reach the servic in direct way.
  private courses = signal<Course[]>([
    {
      id: 1,
      name: 'Angular',
      price: 100,
      category: 'FS',
      description: 'Learn Angular from scratch', // 26 chars
      startDate: new Date('2026-01-01'),
      discount: 0.25,
      isActive: true,
    },
    {
      id: 2,
      name: 'React',
      price: 120,
      category: 'FS',
      description: 'Learn React and modern hooks from scratch', // 41 chars
      startDate: new Date('2026-02-01'),
      discount: 0.3,
      isActive: true,
    },
    {
      id: 3,
      name: 'Vue',
      price: 90,
      category: 'Web Development',
      description: 'Learn Vue.js from scratch and build reactive single-page web applications', // 73 chars
      startDate: new Date('2026-03-01'),
      discount: 0.35,
      isActive: true,
    },
    {
      id: 4,
      name: 'Node.js',
      price: 80,
      category: 'Backend Development',
      description: 'Build scalable REST APIs and backend services with Node.js and Express', // 70 chars
      startDate: new Date('2026-04-01'),
      discount: 0.25,
      isActive: true,
    },
    {
      id: 5,
      name: 'Python',
      price: 50,
      category: 'Programming Language',
      description: 'Master Python fundamentals and data structures', // 46 chars
      startDate: new Date('2026-05-01'),
      discount: 0.2,
      isActive: true,
    },
    {
      id: 6,
      name: 'QA',
      price: 130,
      category: 'QA',
      description: 'Learn QA from scratch', // 21 chars
      startDate: new Date('2026-06-01'),
      discount: 0.25,
      isActive: false,
    },
  ]);

  // but I will let other components access it using get.
  getCourses(): Signal<Course[]> {
    return this.courses.asReadonly(); // only read it.
  }
  // all the mutations here
  addCourse(newCourse: Course): void {
    this.courses.update((val) => [...val, newCourse]);
  }
}
