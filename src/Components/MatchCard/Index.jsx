import React from "react";
import "./Index.css";

const Index = ({ matchcard }) => {
  const {
    competing_team_logo: competingTeamLogo,
    competing_team: competingTeam,
    result,
    match_status: matchStatus,
  } = matchcard;

  const matchStatusClassName = `match-status ${
    matchStatus === "Won" ? "match-won" : "match-lost"
  }`;

  return (
    <li className="match-item">
      <img
        src={competingTeamLogo}
        className="competing-team-logo"
        alt={`competing team ${competingTeam}`}
      />
      <p className="competing-team-name">{competingTeam}</p>
      <p className="result">{result}</p>
      <p className={matchStatusClassName}>{matchStatus}</p>
    </li>
  );
};

export default Index;
