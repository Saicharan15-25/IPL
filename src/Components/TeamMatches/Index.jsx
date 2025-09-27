import React from "react";
import "./Index.css";
import UseDataFetch from "../UseDataFetch";
import LatestMatch from "../LatestMatch/Index.jsx";
import TeamCard from "../TeamCard/Index.jsx";
import { useParams } from "react-router-dom";
import MatchCard from "../MatchCard/Index.jsx";
import { Circles } from "react-loader-spinner";

const Index = () => {
  const { id } = useParams();
  const { data, loading } = UseDataFetch(`https://apis.ccbp.in/ipl/${id}`);

  if (!data) return null;

  const classBackground = () => {
    switch (id.toUpperCase()) {
      case "RCB":
        return "rcb";
      case "KKR":
        return "kkr";
      case "KXP":
        return "kxp";
      case "CSK":
        return "csk";
      case "RR":
        return "rr";
      case "MI":
        return "mi";
      case "SH":
        return "srh";
      case "DC":
        return "dc";
      default:
        return "normal";
    }
  };

  console.log(classBackground);

  return (
    <div className={`team-matches-container ${classBackground()}`}>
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
        <div className="responsive-container">
          <img
            src={data.team_banner_url}
            alt={data.name}
            className="team-banner"
          />
          <LatestMatch matchDetails={data.latest_match_details} />
          {data.recent_matches && data.recent_matches.length > 0 ? (
            <ul className="match-list">
              {data.recent_matches.map((match) => (
                <MatchCard key={match.id} matchcard={match} />
              ))}
            </ul>
          ) : (
            <p>No recent matches found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Index;
