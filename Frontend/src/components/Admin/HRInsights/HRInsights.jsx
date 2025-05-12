import React, { useState } from 'react';
import { FaBuilding, FaEye, FaFilter, FaSortAmountDown, FaSortAmountUp } from 'react-icons/fa';
import styles from './HRInsights.module.css';

const HRInsights = () => {
  const [sortBy, setSortBy] = useState('views');
  const [sortOrder, setSortOrder] = useState('desc');
  const [filterActive, setFilterActive] = useState(false);

  // Mock data for HR managers and companies
  const mockHRData = [
    { id: 1, name: "Samira Al Maktoum", company: "Dubai Technology Group", email: "samira@dtg.ae", viewCount: 57, lastActive: "2025-05-10" },
    { id: 2, name: "Ahmed Hassan", company: "Emirates Tech Solutions", email: "ahmed@ets.ae", viewCount: 43, lastActive: "2025-05-09" },
    { id: 3, name: "Layla Abdulla", company: "Abu Dhabi Systems", email: "layla@ads.ae", viewCount: 38, lastActive: "2025-05-11" },
    { id: 4, name: "Mohammed Qasim", company: "Innovate UAE", email: "mohammed@innovate.ae", viewCount: 62, lastActive: "2025-05-08" },
    { id: 5, name: "Fatima Al Zaabi", company: "Future Technologies", email: "fatima@future-tech.ae", viewCount: 29, lastActive: "2025-05-07" },
    { id: 6, name: "Omar Saeed", company: "Gulf Digital Solutions", email: "omar@gds.ae", viewCount: 51, lastActive: "2025-05-11" },
    { id: 7, name: "Noor Al Hashemi", company: "Sharjah Innovation Hub", email: "noor@sih.ae", viewCount: 34, lastActive: "2025-05-10" },
    { id: 8, name: "Khalid Al Marzouqi", company: "Tech Oasis", email: "khalid@techoasis.ae", viewCount: 45, lastActive: "2025-05-09" },
  ];

  // Filter active users (viewed within last 2 days)
  const filteredData = filterActive 
    ? mockHRData.filter(item => {
        const lastActiveDate = new Date(item.lastActive);
        const twoDaysAgo = new Date();
        twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
        return lastActiveDate >= twoDaysAgo;
      })
    : mockHRData;

  // Sort data
  const sortedData = [...filteredData].sort((a, b) => {
    if (sortBy === 'name') {
      return sortOrder === 'asc' 
        ? a.name.localeCompare(b.name) 
        : b.name.localeCompare(a.name);
    } else if (sortBy === 'company') {
      return sortOrder === 'asc' 
        ? a.company.localeCompare(b.company) 
        : b.company.localeCompare(a.company);
    } else if (sortBy === 'views') {
      return sortOrder === 'asc' 
        ? a.viewCount - b.viewCount 
        : b.viewCount - a.viewCount;
    } else if (sortBy === 'lastActive') {
      const dateA = new Date(a.lastActive);
      const dateB = new Date(b.lastActive);
      return sortOrder === 'asc' 
        ? dateA - dateB 
        : dateB - dateA;
    }
    return 0;
  });

  // Group by companies for company stats
  const companyStats = mockHRData.reduce((acc, hr) => {
    if (!acc[hr.company]) {
      acc[hr.company] = {
        name: hr.company,
        hrCount: 0,
        totalViews: 0
      };
    }
    acc[hr.company].hrCount += 1;
    acc[hr.company].totalViews += hr.viewCount;
    return acc;
  }, {});

  // Convert to array and sort by total views
  const companyStatsArray = Object.values(companyStats).sort(
    (a, b) => b.totalViews - a.totalViews
  );

  // Toggle sort order
  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  // Toggle active filter
  const toggleActiveFilter = () => {
    setFilterActive(!filterActive);
  };

  return (
    <div className={styles.insightsContainer}>
      <h1 className={styles.pageTitle}>HR Insights</h1>
      
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{mockHRData.length}</div>
          <div className={styles.statLabel}>Total HR Managers</div>
        </div>
        
        <div className={styles.statCard}>
          <div className={styles.statValue}>
            {Object.keys(companyStats).length}
          </div>
          <div className={styles.statLabel}>Companies</div>
        </div>
        
        <div className={styles.statCard}>
          <div className={styles.statValue}>
            {mockHRData.reduce((sum, hr) => sum + hr.viewCount, 0)}
          </div>
          <div className={styles.statLabel}>Total Candidate Views</div>
        </div>
        
        <div className={styles.statCard}>
          <div className={styles.statValue}>
            {Math.round(mockHRData.reduce((sum, hr) => sum + hr.viewCount, 0) / mockHRData.length)}
          </div>
          <div className={styles.statLabel}>Avg. Views per HR</div>
        </div>
      </div>
      
      <div className={styles.panelsContainer}>
        <div className={styles.hrPanel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>HR Manager Activity</h2>
            
            <div className={styles.panelControls}>
              <button 
                className={`${styles.filterButton} ${filterActive ? styles.activeFilter : ''}`} 
                onClick={toggleActiveFilter}
              >
                <FaFilter /> Recently Active
              </button>
              
              <div className={styles.sortControl}>
                <label>Sort by:</label>
                <select 
                  value={sortBy} 
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setSortOrder('desc');
                  }}
                >
                  <option value="views">Views</option>
                  <option value="name">Name</option>
                  <option value="company">Company</option>
                  <option value="lastActive">Last Active</option>
                </select>
                
                <button 
                  className={styles.sortOrderButton} 
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                >
                  {sortOrder === 'asc' ? <FaSortAmountUp /> : <FaSortAmountDown />}
                </button>
              </div>
            </div>
          </div>
          
          <div className={styles.tableContainer}>
            <table className={styles.insightsTable}>
              <thead>
                <tr>
                  <th onClick={() => handleSort('name')} className={styles.clickableHeader}>
                    Name {sortBy === 'name' && (sortOrder === 'asc' ? '▲' : '▼')}
                  </th>
                  <th onClick={() => handleSort('company')} className={styles.clickableHeader}>
                    Company {sortBy === 'company' && (sortOrder === 'asc' ? '▲' : '▼')}
                  </th>
                  <th>Email</th>
                  <th onClick={() => handleSort('views')} className={styles.clickableHeader}>
                    Profile Views {sortBy === 'views' && (sortOrder === 'asc' ? '▲' : '▼')}
                  </th>
                  <th onClick={() => handleSort('lastActive')} className={styles.clickableHeader}>
                    Last Active {sortBy === 'lastActive' && (sortOrder === 'asc' ? '▲' : '▼')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedData.map(hr => (
                  <tr key={hr.id}>
                    <td>{hr.name}</td>
                    <td>
                      <div className={styles.companyCell}>
                        <FaBuilding className={styles.companyIcon} />
                        <span>{hr.company}</span>
                      </div>
                    </td>
                    <td>{hr.email}</td>
                    <td>
                      <div className={styles.viewCell}>
                        <FaEye className={styles.viewIcon} />
                        <span>{hr.viewCount}</span>
                      </div>
                    </td>
                    <td>{hr.lastActive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className={styles.companyPanel}>
          <h2 className={styles.panelTitle}>Top Companies</h2>
          
          <div className={styles.companyList}>
            {companyStatsArray.map((company, index) => (
              <div key={company.name} className={styles.companyCard}>
                <div className={styles.companyRank}>{index + 1}</div>
                <div className={styles.companyInfo}>
                  <div className={styles.companyName}>{company.name}</div>
                  <div className={styles.companyStats}>
                    <div className={styles.companyStat}>
                      <strong>{company.hrCount}</strong> HR Managers
                    </div>
                    <div className={styles.companyStat}>
                      <strong>{company.totalViews}</strong> Total Views
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HRInsights;
