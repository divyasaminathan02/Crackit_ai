import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Company from './models/Company.js';
import Question from './models/Question.js';

dotenv.config();

const companies = [
  {
    name: 'Google',
    logo: 'https://logo.clearbit.com/google.com',
    description: 'Leading technology company specializing in Internet-related services and products.',
    roles: ['Software Engineer', 'Product Manager', 'Data Scientist'],
    packageRange: { min: 20, max: 50 },
    location: 'Bangalore, India',
    website: 'https://careers.google.com',
    colleges: ['1', '2', '3', '4', '6', '10'],
    hiringStats: {
      totalHired: 145,
      byRole: { 'Software Engineer': 85, 'Product Manager': 30, 'Data Scientist': 30 },
      bySalary: { '20-30L': 45, '30-40L': 60, '40-50L': 40 },
      byCollege: { '1': 35, '2': 40, '3': 25, '4': 20, '6': 15, '10': 10 }
    },
    interviewProcess: [
      { round: 'Online Assessment', duration: '90 mins', description: 'DSA coding problems' },
      { round: 'Phone Screen', duration: '45 mins', description: 'Technical discussion + 1 coding' },
      { round: 'Technical Round 1', duration: '60 mins', description: 'System design + DSA' },
      { round: 'Technical Round 2', duration: '60 mins', description: 'Advanced DSA + Problem solving' },
      { round: 'Behavioral Round', duration: '45 mins', description: 'Leadership principles + Culture fit' }
    ],
    questionsAsked: [
      { question: 'Design a URL shortener', type: 'System Design', difficulty: 'Medium' },
      { question: 'LRU Cache Implementation', type: 'DSA', difficulty: 'Medium' },
      { question: 'Find median in data stream', type: 'DSA', difficulty: 'Hard' },
      { question: 'Design Google Drive', type: 'System Design', difficulty: 'Hard' },
      { question: 'Two Sum variations', type: 'DSA', difficulty: 'Easy' }
    ]
  },
  {
    name: 'Microsoft',
    logo: 'https://logo.clearbit.com/microsoft.com',
    description: 'Multinational technology corporation producing computer software and services.',
    roles: ['Software Developer', 'Cloud Engineer', 'AI Researcher'],
    packageRange: { min: 18, max: 45 },
    location: 'Hyderabad, India',
    website: 'https://careers.microsoft.com',
    colleges: ['1', '2', '4', '5', '7', '10', '13'],
    hiringStats: {
      totalHired: 180,
      byRole: { 'Software Developer': 110, 'Cloud Engineer': 45, 'AI Researcher': 25 },
      bySalary: { '18-25L': 70, '25-35L': 80, '35-45L': 30 },
      byCollege: { '1': 40, '2': 45, '4': 30, '5': 25, '7': 20, '10': 15, '13': 5 }
    },
    interviewProcess: [
      { round: 'Online Test', duration: '75 mins', description: 'Coding + MCQs' },
      { round: 'Technical Round 1', duration: '60 mins', description: 'DSA problems' },
      { round: 'Technical Round 2', duration: '60 mins', description: 'System design + Azure' },
      { round: 'Managerial Round', duration: '45 mins', description: 'Past projects + Behavioral' }
    ],
    questionsAsked: [
      { question: 'Implement Azure blob storage', type: 'System Design', difficulty: 'Medium' },
      { question: 'Binary tree traversals', type: 'DSA', difficulty: 'Easy' },
      { question: 'Design notification system', type: 'System Design', difficulty: 'Medium' },
      { question: 'Merge K sorted lists', type: 'DSA', difficulty: 'Hard' }
    ]
  },
  {
    name: 'Amazon',
    logo: 'https://logo.clearbit.com/amazon.com',
    description: 'E-commerce and cloud computing company offering diverse technology roles.',
    roles: ['SDE', 'DevOps Engineer', 'Business Analyst'],
    packageRange: { min: 15, max: 40 },
    location: 'Bangalore, India',
    website: 'https://amazon.jobs',
    colleges: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14'],
    hiringStats: {
      totalHired: 320,
      byRole: { 'SDE': 240, 'DevOps Engineer': 50, 'Business Analyst': 30 },
      bySalary: { '15-22L': 150, '22-30L': 120, '30-40L': 50 },
      byCollege: { '1': 50, '2': 55, '3': 40, '4': 35, '5': 30, '6': 25, '7': 20, '8': 15, '9': 15, '10': 15, '11': 10, '12': 5, '13': 3, '14': 2 }
    },
    interviewProcess: [
      { round: 'Online Assessment', duration: '90 mins', description: '2 coding + debugging' },
      { round: 'Technical Round 1', duration: '60 mins', description: 'DSA + Leadership principles' },
      { round: 'Technical Round 2', duration: '60 mins', description: 'System design + AWS' },
      { round: 'Technical Round 3', duration: '60 mins', description: 'Advanced coding' },
      { round: 'Bar Raiser', duration: '60 mins', description: 'Leadership + Culture fit' }
    ],
    questionsAsked: [
      { question: 'Design Amazon Prime Video', type: 'System Design', difficulty: 'Hard' },
      { question: 'Longest substring without repeating', type: 'DSA', difficulty: 'Medium' },
      { question: 'Design rate limiter', type: 'System Design', difficulty: 'Medium' },
      { question: 'Trapping rain water', type: 'DSA', difficulty: 'Hard' },
      { question: 'Valid parentheses', type: 'DSA', difficulty: 'Easy' }
    ]
  },
  {
    name: 'Meta',
    logo: 'https://logo.clearbit.com/meta.com',
    description: 'Social technology company building the future of human connection.',
    roles: ['Frontend Engineer', 'Backend Engineer', 'ML Engineer'],
    packageRange: { min: 22, max: 55 },
    location: 'Gurgaon, India',
    website: 'https://metacareers.com',
    colleges: ['1', '2', '3', '10'],
    hiringStats: {
      totalHired: 95,
      byRole: { 'Frontend Engineer': 35, 'Backend Engineer': 40, 'ML Engineer': 20 },
      bySalary: { '22-35L': 40, '35-45L': 35, '45-55L': 20 },
      byCollege: { '1': 30, '2': 35, '3': 20, '10': 10 }
    },
    interviewProcess: [
      { round: 'Coding Assessment', duration: '90 mins', description: 'Algorithmic problems' },
      { round: 'Technical Screen', duration: '45 mins', description: 'Coding + System design' },
      { round: 'Ninja Round 1', duration: '45 mins', description: 'Advanced DSA' },
      { round: 'Ninja Round 2', duration: '45 mins', description: 'System design deep dive' },
      { round: 'Behavioral', duration: '30 mins', description: 'Culture fit' }
    ],
    questionsAsked: [
      { question: 'Design Facebook newsfeed', type: 'System Design', difficulty: 'Hard' },
      { question: 'Clone graph', type: 'DSA', difficulty: 'Medium' },
      { question: 'Design Instagram', type: 'System Design', difficulty: 'Hard' },
      { question: 'Serialize binary tree', type: 'DSA', difficulty: 'Hard' }
    ]
  },
  {
    name: 'Apple',
    logo: 'https://logo.clearbit.com/apple.com',
    description: 'Technology company designing innovative hardware and software products.',
    roles: ['iOS Developer', 'Hardware Engineer', 'UX Designer'],
    packageRange: { min: 25, max: 60 },
    location: 'Bangalore, India',
    website: 'https://apple.com/careers',
    colleges: ['1', '3', '6'],
    hiringStats: {
      totalHired: 60,
      byRole: { 'iOS Developer': 30, 'Hardware Engineer': 20, 'UX Designer': 10 },
      bySalary: { '25-35L': 20, '35-50L': 25, '50-60L': 15 },
      byCollege: { '1': 25, '3': 20, '6': 15 }
    },
    interviewProcess: [
      { round: 'Phone Screen', duration: '45 mins', description: 'Technical discussion' },
      { round: 'Technical Round 1', duration: '60 mins', description: 'iOS/Swift coding' },
      { round: 'Technical Round 2', duration: '60 mins', description: 'System design' },
      { round: 'Design Round', duration: '60 mins', description: 'UI/UX principles' },
      { round: 'Final Round', duration: '45 mins', description: 'Team fit' }
    ],
    questionsAsked: [
      { question: 'Design iOS music player', type: 'System Design', difficulty: 'Medium' },
      { question: 'Implement auto-complete', type: 'DSA', difficulty: 'Medium' },
      { question: 'Memory management in iOS', type: 'Conceptual', difficulty: 'Medium' },
      { question: 'Design Apple Maps', type: 'System Design', difficulty: 'Hard' }
    ]
  },
  {
    name: 'Netflix',
    logo: 'https://logo.clearbit.com/netflix.com',
    description: 'Streaming entertainment service with cutting-edge technology.',
    roles: ['Full Stack Engineer', 'Data Engineer', 'Security Engineer'],
    packageRange: { min: 30, max: 70 },
    location: 'Mumbai, India',
    website: 'https://jobs.netflix.com',
    colleges: ['1', '2', '12'],
    hiringStats: {
      totalHired: 45,
      byRole: { 'Full Stack Engineer': 25, 'Data Engineer': 12, 'Security Engineer': 8 },
      bySalary: { '30-45L': 15, '45-60L': 20, '60-70L': 10 },
      byCollege: { '1': 20, '2': 18, '12': 7 }
    },
    interviewProcess: [
      { round: 'Take Home Assignment', duration: '3 days', description: 'Build a feature' },
      { round: 'Technical Round 1', duration: '90 mins', description: 'Code review + DSA' },
      { round: 'Technical Round 2', duration: '90 mins', description: 'System design' },
      { round: 'Culture Fit', duration: '60 mins', description: 'Netflix culture' }
    ],
    questionsAsked: [
      { question: 'Design video streaming service', type: 'System Design', difficulty: 'Hard' },
      { question: 'Implement recommendation engine', type: 'System Design', difficulty: 'Hard' },
      { question: 'Rate limiter implementation', type: 'DSA', difficulty: 'Medium' },
      { question: 'Design CDN', type: 'System Design', difficulty: 'Hard' }
    ]
  }
];

const questions = [
  {
    title: 'Two Sum',
    description: 'Given an array of integers, return indices of the two numbers such that they add up to a specific target.',
    topic: 'Array',
    difficulty: 'Easy',
    link: 'https://leetcode.com/problems/two-sum/'
  },
  {
    title: 'Reverse Linked List',
    description: 'Reverse a singly linked list.',
    topic: 'LinkedList',
    difficulty: 'Easy',
    link: 'https://leetcode.com/problems/reverse-linked-list/'
  },
  {
    title: 'Binary Tree Level Order Traversal',
    description: 'Given a binary tree, return the level order traversal of its nodes values.',
    topic: 'Tree',
    difficulty: 'Medium',
    link: 'https://leetcode.com/problems/binary-tree-level-order-traversal/'
  },
  {
    title: 'Longest Palindromic Substring',
    description: 'Given a string s, return the longest palindromic substring in s.',
    topic: 'String',
    difficulty: 'Medium',
    link: 'https://leetcode.com/problems/longest-palindromic-substring/'
  },
  {
    title: 'Coin Change',
    description: 'You are given coins of different denominations and a total amount of money. Compute the fewest number of coins needed.',
    topic: 'DP',
    difficulty: 'Medium',
    link: 'https://leetcode.com/problems/coin-change/'
  },
  {
    title: 'Merge K Sorted Lists',
    description: 'Merge k sorted linked lists and return it as one sorted list.',
    topic: 'LinkedList',
    difficulty: 'Hard',
    link: 'https://leetcode.com/problems/merge-k-sorted-lists/'
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');

    await Company.deleteMany({});
    await Question.deleteMany({});
    console.log('🗑️  Cleared existing data');

    await Company.insertMany(companies);
    await Question.insertMany(questions);
    console.log('✅ Seed data inserted successfully');
    console.log(`   - ${companies.length} companies added`);
    console.log(`   - ${questions.length} questions added`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
