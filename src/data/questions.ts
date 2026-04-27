export interface Question {
  id: string;
  category: 'behavioral' | 'technical' | 'situational';
  text: string;
}

export const questions: Question[] = [
  // Behavioral Questions (STAR method)
  {
    id: 'b1',
    category: 'behavioral',
    text: 'Tell me about a time you had to work with a difficult team member. How did you handle the situation?'
  },
  {
    id: 'b2',
    category: 'behavioral',
    text: 'Describe a time when you had to meet a tight deadline. How did you prioritize and what was the outcome?'
  },
  {
    id: 'b3',
    category: 'behavioral',
    text: 'Tell me about a time you received negative feedback. How did you respond and what did you learn?'
  },
  {
    id: 'b4',
    category: 'behavioral',
    text: 'Describe a situation where you had to explain a complex technical concept to a non-technical person.'
  },
  {
    id: 'b5',
    category: 'behavioral',
    text: 'Tell me about a time you had to make a difficult decision under pressure.'
  },
  {
    id: 'b6',
    category: 'behavioral',
    text: 'Describe a time when you went above and beyond for a customer or colleague.'
  },
  {
    id: 'b7',
    category: 'behavioral',
    text: 'Tell me about a time you failed. What did you learn from the experience?'
  },
  {
    id: 'b8',
    category: 'behavioral',
    text: 'Describe a situation where you had to adapt to significant change in your workplace.'
  },
  {
    id: 'b9',
    category: 'behavioral',
    text: 'Tell me about a time you had to motivate a team that was underperforming.'
  },
  {
    id: 'b10',
    category: 'behavioral',
    text: 'Describe a time you successfully managed multiple projects simultaneously.'
  },
  {
    id: 'b11',
    category: 'behavioral',
    text: 'Tell me about a time you identified and solved a problem before it became critical.'
  },
  {
    id: 'b12',
    category: 'behavioral',
    text: 'Describe a situation where you had to collaborate with people from different departments.'
  },
  {
    id: 'b13',
    category: 'behavioral',
    text: 'Tell me about a time you had to defend your ideas to leadership.'
  },
  {
    id: 'b14',
    category: 'behavioral',
    text: 'Describe a time when you took initiative on a project without being asked.'
  },
  {
    id: 'b15',
    category: 'behavioral',
    text: 'Tell me about a time you handled a crisis situation professionally.'
  },

  // Technical Questions
  {
    id: 't1',
    category: 'technical',
    text: 'Explain the difference between REST and GraphQL. When would you choose one over the other?'
  },
  {
    id: 't2',
    category: 'technical',
    text: 'What is the difference between SQL and NoSQL databases? When would you use each?'
  },
  {
    id: 't3',
    category: 'technical',
    text: 'Describe the concept of OAuth 2.0. How does it work for authentication?'
  },
  {
    id: 't4',
    category: 'technical',
    text: 'What is CI/CD pipeline? Describe the stages of a typical CI/CD process.'
  },
  {
    id: 't5',
    category: 'technical',
    text: 'Explain the difference between microservices and monolithic architecture.'
  },
  {
    id: 't6',
    category: 'technical',
    text: 'What is the purpose of Docker? How does containerization differ from virtualization?'
  },
  {
    id: 't7',
    category: 'technical',
    text: 'Describe how you would optimize a slow-performing database query.'
  },
  {
    id: 't8',
    category: 'technical',
    text: 'What is the SOLID principle? Can you explain at least three of them?'
  },
  {
    id: 't9',
    category: 'technical',
    text: 'Explain the concept of ACID in databases.'
  },
  {
    id: 't10',
    category: 'technical',
    text: 'What is the difference between GET and POST requests? When would you use each?'
  },
  {
    id: 't11',
    category: 'technical',
    text: 'Describe the concept of caching. What are some caching strategies you might use?'
  },
  {
    id: 't12',
    category: 'technical',
    text: 'What is the purpose of version control? Describe your preferred workflow.'
  },
  {
    id: 't13',
    category: 'technical',
    text: 'Explain the concept of API rate limiting and why it\'s important.'
  },
  {
    id: 't14',
    category: 'technical',
    text: 'What is the difference between synchronous and asynchronous programming?'
  },
  {
    id: 't15',
    category: 'technical',
    text: 'Describe how you would design a system that scales to millions of users.'
  },

  // Situational Questions
  {
    id: 's1',
    category: 'situational',
    text: 'How would you handle a project deadline being moved up by two weeks?'
  },
  {
    id: 's2',
    category: 'situational',
    text: 'If you were assigned to a project that you believed was headed for failure, what would you do?'
  },
  {
    id: 's3',
    category: 'situational',
    text: 'How would you prioritize between fixing a critical bug and developing a new feature?'
  },
  {
    id: 's4',
    category: 'situational',
    text: 'What would you do if your manager asked you to do something you felt was unethical?'
  },
  {
    id: 's5',
    category: 'situational',
    text: 'How would you handle working with a team member who consistently misses deadlines?'
  },
  {
    id: 's6',
    category: 'situational',
    text: 'If you discovered a major security vulnerability in production, what would you do?'
  },
  {
    id: 's7',
    category: 'situational',
    text: 'How would you approach learning a new technology or framework for an upcoming project?'
  },
  {
    id: 's8',
    category: 'situational',
    text: 'What would you do if you were asked to estimate a project but didn\'t have enough information?'
  },
  {
    id: 's9',
    category: 'situational',
    text: 'How would you handle a situation where you disagreed with a technical decision made by your team?'
  },
  {
    id: 's10',
    category: 'situational',
    text: 'If you had to choose, would you deliver on time with lower quality or delay with higher quality? Justify your choice.'
  }
];

export const categoryLabels: Record<Question['category'], string> = {
  behavioral: 'Behavioral',
  technical: 'Technical',
  situational: 'Situational'
};

export const categoryColors: Record<Question['category'], string> = {
  behavioral: '#00E5A0',
  technical: '#6366F1',
  situational: '#F59E0B'
};