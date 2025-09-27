import React from "react";
import "./Index.css";
import UseDataFetch from "../UseDataFetch";
import TeamCard from "../TeamCard/Index.jsx";
import { Circles } from 'react-loader-spinner';

const Index = () => {
  const { data, loading } = UseDataFetch("https://apis.ccbp.in/ipl");

  const teams = data ? data.teams : [];

  return (
    <div className="team-container">
      <div className="team-list-container">
        <div className="ipl-dashboard-heading-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
            alt="ipl logo"
            className="ipl-logo"
          />
          <h1 className="heading">IPL Dashboard</h1>
        </div>
        {loading ? (
          <div data-testid="loader" className="loader-container">
            <Circles
              height="80"
              width="80"
              color="#4fa94d"
              ariaLabel="loading"
              visible={true}
            />
          </div>
        ) : (
          <ul className="teams-list">
            {teams.map((team) => (
              <TeamCard key={team.id} team={team} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Index;
