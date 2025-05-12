import React from 'react';
import { Outlet } from 'react-router-dom';

const CandidatesLayout = () => {
  return (
    <main className="main-content">
      <Outlet />
    </main>
  );
};

export default CandidatesLayout; rf