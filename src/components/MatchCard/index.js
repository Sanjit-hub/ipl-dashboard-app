import './index.css'

const MatchCard = props => {
  const {matchDetails} = props
  const {competingTeamLogo, competingTeam, result, matchStatus} = matchDetails
  const isWon = matchStatus === 'Won' ? 'is-won' : ''

  return (
    <li className="recent-match-item">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="recent-match-img"
      />
      <p className="recent-match-competing-team-name">{competingTeam}</p>
      <p className="recent-match-result">{result}</p>
      <p className={`recent-match-status ${isWon}`}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
