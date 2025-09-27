import React from "react";
import "./Index.css";
import { Link } from "react-router-dom";

const Index = ({ team }) => {
  return (
    <Link to={`/matches/${team.id}`} className="team-link">
      <li className="team-item">
        <div className="content-card">
          <p className="team-name">{team.name}</p>
          <img
            src={team.team_image_url}
            alt={team.name}
            className="team-image"
          />
        </div>
      </li>
    </Link>
  );
};

export default Index;
