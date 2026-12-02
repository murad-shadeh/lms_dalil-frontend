import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
interface Course {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
}

@Component({
  imports: [CommonModule],
  selector: 'app-features',
  styleUrl: './features.css',
  templateUrl: './features.html',
})
export class Features {
  courses: Course[] = [
    {
      id: 1,
      name: 'Angular',
      price: 100,
      category: 'Web Development',
      description: 'Learn Angular from scratch',
    },
    {
      id: 2,
      name: 'React',
      price: 120,
      category: 'Web Development',
      description: 'Learn React from scratch',
    },
    {
      id: 3,
      name: 'Vue',
      price: 90,
      category: 'Web Development',
      description: 'Learn Vue from scratch',
    },
    {
      id: 4,
      name: 'Node.js',
      price: 80,
      category: 'Backend Development',
      description: 'Learn Node.js from scratch',
    },
    {
      id: 5,
      name: 'Python',
      price: 50,
      category: 'Programming Language',
      description: 'Learn Python from scratch',
    },
    {
      id: 6,
      name: 'Java',
      price: 130,
      category: 'Programming Language',
      description: 'Learn Java from scratch',
    },
  ];
  // getCardClass
  getCardClass(course: Course): string {
    if (course.price > 100) {
      return 'premium';
    } else if (course.price <= 50) {
      return 'discount';
    }
    return '';
  }
}
