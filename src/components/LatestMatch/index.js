import './index.css'

const LatestMatch = props => {
  const {matchDetails} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
    matchStatus,
  } = matchDetails

  return (
    <div className="latest-match-details-container">
      <div className="latest-match-team-details-container">
        <div className="latest-match-status-info">
          <p className="latest-match-competing-team-name">{competingTeam}</p>
          <p className="latest-match-date">{date}</p>
          <p className="latest-match-venue">{venue}</p>
          <p className="latest-match-result">{result}</p>
        </div>
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="latest-match-img"
        />
      </div>
      <div className="latest-match-innings-info">
        <p className="latest-match-title-text">First Innings</p>
        <p className="latest-match-title-value">{firstInnings}</p>
        <p className="latest-match-title-text">Second Innings</p>
        <p className="latest-match-title-value">{secondInnings}</p>
        <p className="latest-match-title-text">Man of the Match</p>
        <p className="latest-match-title-value">{manOfTheMatch}</p>
        <p className="latest-match-title-text">Umpires</p>
        <p className="latest-match-title-value">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
