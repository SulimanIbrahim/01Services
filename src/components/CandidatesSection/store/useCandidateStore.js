import { create } from 'zustand';

const mockCandidates = [
  {
    id: 1,
    name: 'John Doe',
    role: 'Senior Software Engineer',
    photo: 'https://randomuser.me/api/portraits/men/1.jpg',
    experience: [
      {
        company: 'Google',
        position: 'Software Engineer',
        years: '2020-2023'
      },
      {
        company: 'Microsoft',
        position: 'Junior Developer',
        years: '2018-2020'
      }
    ],
    about: 'Experienced software engineer with a strong background in full-stack development.',
    location: 'Boston',
    skills: ['React', 'Node.js', 'Python', 'AWS'],
    cv: '#'
  },
  {
    id: 2,
    name: 'Jane Smith',
    role: 'UX Designer',
    photo: 'https://randomuser.me/api/portraits/women/1.jpg',
    experience: [
      {
        company: 'Apple',
        position: 'Senior UX Designer',
        years: '2019-2023'
      }
    ],
    about: 'Creative UX designer with 6+ years of experience.',
    location: 'New York',
    skills: ['Figma', 'Adobe XD', 'Sketch'],
    cv: '#'
  }
];

const useCandidateStore = create((set) => ({
  candidates: mockCandidates,
  filteredCandidates: mockCandidates,
  searchQuery: '',
  
  setSearchQuery: (query) => {
    console.log('Setting search query:', query);
    if (query === 'all') {
      set({ 
        searchQuery: query,
        filteredCandidates: mockCandidates
      });
      return;
    }

    const filtered = mockCandidates.filter(candidate => 
      candidate.name.toLowerCase().includes(query.toLowerCase()) ||
      candidate.role.toLowerCase().includes(query.toLowerCase())
    );

    console.log('Filtered results:', filtered);
    set({ 
      searchQuery: query,
      filteredCandidates: filtered
    });
  },
}));

export default useCandidateStore; 