import { create } from 'zustand';

const mockCandidates = [
  {
    id: 1,
    name: 'John Doe',
    role: 'Software Engineer',
    email: 'john@example.com',
    experience: [
      {
        company: 'Tech Corp',
        position: 'Senior Developer',
        years: '2020-2023',
      },
      {
        company: 'StartUp Inc',
        position: 'Junior Developer',
        years: '2018-2020',
      }
    ]
  },
  {
    id: 2,
    name: 'Jane Smith',
    role: 'Product Manager',
    email: 'jane@example.com',
    experience: [
      {
        company: 'Product Co',
        position: 'Senior PM',
        years: '2019-2023',
      }
    ]
  },
  // Add more mock candidates as needed
];

const useCandidateStore = create((set, get) => ({
  candidates: mockCandidates,
  searchQuery: '',
  filteredCandidates: [],
  selectedCandidate: null,

  setSearchQuery: (query) => {
    set({ searchQuery: query });
    const filtered = query.trim() === '' 
      ? []
      : get().candidates.filter(candidate => 
          candidate.name.toLowerCase().includes(query.toLowerCase()) ||
          candidate.role.toLowerCase().includes(query.toLowerCase())
        );
    set({ filteredCandidates: filtered });
  },

  selectCandidate: (candidateId) => {
    set({ 
      selectedCandidate: get().candidates.find(c => c.id === candidateId) 
    });
  }
}));

export default useCandidateStore; 