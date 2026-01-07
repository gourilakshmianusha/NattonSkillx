
import { Course } from './types';

export const COURSES: Course[] = [
  {
    id: 'data-analytics-mastery',
    title: 'Data Analytics: SQL + Azure Databricks + PowerBI',
    description: 'Master the full modern data stack. From raw data extraction with SQL to cloud processing in Databricks and visual storytelling with PowerBI.',
    longDescription: `This comprehensive masterclass is designed to turn you into a job-ready Data Professional. 
    
We bridge the gap between traditional SQL querying and modern cloud data engineering using Azure Databricks. You will not only learn how to analyze data but also how to build resilient data pipelines and create executive-level dashboards that drive business decisions.

Throughout this course, you will work with massive real-world datasets, gaining hands-on experience that mirrors the daily challenges of top-tier data analysts and engineers.`,
    duration: '12 Weeks',
    level: 'Intermediate',
    instructor: 'Alex Rivera',
    modules: [
      'Advanced SQL & Query Optimization',
      'Azure Ecosystem Fundamentals',
      'Spark SQL & Python in Azure Databricks',
      'Delta Lake Architecture',
      'DAX Mastery in Power BI',
      'Professional Dashboard Design',
      'Capstone Project: Real-time Sales Intelligence'
    ],
    skills: ['SQL', 'Azure', 'Databricks', 'PowerBI', 'Spark', 'Data Modeling', 'ETL/ELT'],
    image: 'https://images.unsplash.com/photo-1551288049-bbda646267aa?auto=format&fit=crop&q=80&w=1000'
  }
];
