import React from "react";
import "./Index.css";
const Index = ({ matchDetails }) => {
  if (!matchDetails) {
    console.error("No match details available");
  }
  return (
    <div className="latest-match-container">
      <h1 className="latest-match-heading">Latest Matches</h1>
      <div className="latest-match-card">
        <div className="latest-match-details-logo-container">
          <div className="latest-match-details-1">
            <p className="latest-match-team-name">
              {matchDetails.competing_team}
            </p>
            <p className="latest-match-date">{matchDetails.date}</p>
            <p className="match-details">{matchDetails.venue}</p>
            <p className="match-details">{matchDetails.result}</p>
          </div>
          <img
            src={matchDetails.competing_team_logo}
            className="latest-match-team-logo"
            alt={`latest match ${matchDetails.competing_team}`}
          />
        </div>
        <hr className="separator" />
        <div className="latest-match-details-2">
          <p className="latest-match-details-label">First Innings</p>
          <p className="latest-match-details-value">
            {matchDetails.first_innings}
          </p>
          <p className="latest-match-details-label">Second Innings</p>
          <p className="latest-match-details-value">
            {matchDetails.second_innings}
          </p>
          <p className="latest-match-details-label">Man Of The Match</p>
          <p className="latest-match-details-value">
            {matchDetails.man_of_the_match}
          </p>
          <p className="latest-match-details-label">Umpires</p>
          <p className="latest-match-details-value">{matchDetails.umpires}</p>
        </div>
      </div>
    </div>
  );
};

export default Index;
