import React, { useState } from 'react';
import { FaUser, FaCalendarAlt, FaPlus, FaClipboard, FaCopy } from 'react-icons/fa';
import styles from './VisitorAccounts.module.css';

const VisitorAccounts = () => {
  const [username, setUsername] = useState('');
  const [days, setDays] = useState(7);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [newAccount, setNewAccount] = useState(null);
  const [copySuccess, setCopySuccess] = useState('');

  // Mock data for existing accounts
  const mockAccounts = [
    { id: 1, username: 'visitor123', created: '2025-05-01', expires: '2025-05-15', status: 'Active' },
    { id: 2, username: 'demo_user', created: '2025-04-28', expires: '2025-05-12', status: 'Active' },
    { id: 3, username: 'temp_hr42', created: '2025-04-15', expires: '2025-04-29', status: 'Expired' },
  ];

  const handleGenerateAccount = async (e) => {
    e.preventDefault();
    
    if (!username.trim()) {
      setError('Username is required');
      return;
    }
    
    if (isNaN(days) || days < 1) {
      setError('Please enter a valid number of days');
      return;
    }
    
    setLoading(true);
    setError('');
    setNewAccount(null);
    
    try {
      const response = await fetch('/api/generate_visitor_account', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          days: parseInt(days)
        }),
      });
      
      const data = await response.json();
      
      if (data.status === 'ok' && data.data?.user) {
        setNewAccount(data.data.user);
        // Reset form fields
        setUsername('');
        setDays(7);
      } else {
        setError(data.error || 'Failed to create account');
      }
    } catch (err) {
      console.error('Error creating visitor account:', err);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        setCopySuccess('Copied!');
        setTimeout(() => setCopySuccess(''), 2000);
      })
      .catch(() => {
        setCopySuccess('Failed to copy');
      });
  };

  return (
    <div className={styles.accountsContainer}>
      <h1 className={styles.pageTitle}>Visitor Account Management</h1>
      
      <div className={styles.accountsGrid}>
        <div className={styles.generatorCard}>
          <h2 className={styles.cardTitle}>
            <FaPlus className={styles.cardIcon} />
            Generate New Visitor Account
          </h2>
          
          <form className={styles.accountForm} onSubmit={handleGenerateAccount}>
            {error && <div className={styles.errorMessage}>{error}</div>}
            
            <div className={styles.formGroup}>
              <label htmlFor="username">
                <FaUser className={styles.inputIcon} />
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="days">
                <FaCalendarAlt className={styles.inputIcon} />
                Access Duration (Days)
              </label>
              <input
                type="number"
                id="days"
                value={days}
                onChange={(e) => setDays(e.target.value)}
                min="1"
                max="30"
                required
              />
            </div>
            
            <button 
              type="submit" 
              className={styles.generateButton}
              disabled={loading}
            >
              {loading ? 'Generating...' : 'Generate Account'}
            </button>
          </form>
          
          {newAccount && (
            <div className={styles.newAccountInfo}>
              <h3>Account Created Successfully!</h3>
              
              <div className={styles.credentialsBox}>
                <div className={styles.credentialItem}>
                  <span className={styles.credentialLabel}>Username:</span>
                  <div className={styles.credentialValue}>
                    <span>{newAccount.username}</span>
                    <button 
                      className={styles.copyButton}
                      onClick={() => copyToClipboard(newAccount.username)}
                    >
                      <FaCopy />
                    </button>
                  </div>
                </div>
                
                <div className={styles.credentialItem}>
                  <span className={styles.credentialLabel}>Password:</span>
                  <div className={styles.credentialValue}>
                    <span>{newAccount.password}</span>
                    <button 
                      className={styles.copyButton}
                      onClick={() => copyToClipboard(newAccount.password)}
                    >
                      <FaCopy />
                    </button>
                  </div>
                </div>
                
                {copySuccess && <div className={styles.copySuccess}>{copySuccess}</div>}
              </div>
              
              <button 
                className={styles.copyAllButton}
                onClick={() => copyToClipboard(`Username: ${newAccount.username}\nPassword: ${newAccount.password}`)}
              >
                <FaClipboard className={styles.buttonIcon} />
                Copy All Credentials
              </button>
            </div>
          )}
        </div>
        
        <div className={styles.existingAccountsCard}>
          <h2 className={styles.cardTitle}>Existing Visitor Accounts</h2>
          
          <div className={styles.tableContainer}>
            <table className={styles.accountsTable}>
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Created</th>
                  <th>Expires</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {mockAccounts.map(account => (
                  <tr key={account.id} className={account.status === 'Expired' ? styles.expiredAccount : ''}>
                    <td>{account.username}</td>
                    <td>{account.created}</td>
                    <td>{account.expires}</td>
                    <td>
                      <span className={`${styles.statusBadge} ${
                        account.status === 'Active' ? styles.activeBadge : styles.expiredBadge
                      }`}>
                        {account.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitorAccounts;
