import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

import './index.css'

class TeamMatches extends Component {
  state = {
    teamBannerUrl: '',
    latestMatchDetailsData: {},
    recentMatchesList: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getRecentMatchesDetails()
  }

  getRecentMatchesDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const bannerUrl = data.team_banner_url

    const latestMatchDetails = data.latest_match_details
    const formattedLatestMatchDetails = {
      id: latestMatchDetails.id,
      umpires: latestMatchDetails.umpires,
      result: latestMatchDetails.result,
      manOfTheMatch: latestMatchDetails.man_of_the_match,
      date: latestMatchDetails.date,
      venue: latestMatchDetails.venue,
      competingTeam: latestMatchDetails.competing_team,
      competingTeamLogo: latestMatchDetails.competing_team_logo,
      firstInnings: latestMatchDetails.first_innings,
      secondInnings: latestMatchDetails.second_innings,
      matchStatus: latestMatchDetails.match_status,
    }

    const recentMatches = data.recent_matches
    const formattedRecentMatches = recentMatches.map(each => ({
      id: each.id,
      umpires: each.umpires,
      result: each.result,
      manOfTheMatch: each.man_of_the_match,
      date: each.date,
      venue: each.venue,
      competingTeam: each.competing_team,
      competingTeamLogo: each.competing_team_logo,
      firstInnings: each.first_innings,
      secondInnings: each.second_innings,
      matchStatus: each.match_status,
    }))

    this.setState({
      teamBannerUrl: bannerUrl,
      latestMatchDetailsData: formattedLatestMatchDetails,
      recentMatchesList: formattedRecentMatches,
      isLoading: false,
    })
  }

  renderRecentMatchesDetails = () => {
    const {teamBannerUrl, latestMatchDetailsData, recentMatchesList} =
      this.state

    return (
      <div className="team-matches-container">
        <div className="responsive-container">
          <img
            src={teamBannerUrl}
            alt="team banner"
            className="team-banner-image"
          />
          <h1 className="latest-matches-heading">Latest Matches</h1>
          <LatestMatch matchDetails={latestMatchDetailsData} />
          <ul className="recent-matches-list">
            {recentMatchesList.map(each => (
              <MatchCard matchDetails={each} key={each.id} />
            ))}
          </ul>
        </div>
      </div>
    )
  }

  render() {
    const {isLoading} = this.state

    return (
      <>
        {isLoading ? (
          <div className="loader" testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          this.renderRecentMatchesDetails()
        )}
      </>
    )
  }
}

export default TeamMatches
