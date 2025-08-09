import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import {AiOutlineClose, AiOutlineSearch} from 'react-icons/ai'

import Header from '../Header'
import ThemeandContainer from '../../context/ThemeandContainer'
import HomeVideos from '../HomeVideos'
import ApiFailureView from '../ApiFailureView'
import NavigationSection from '../NavigationSection'

import {
  HomeContainer,
  BannerContainer,
  BannerImage,
  BannerText,
  BannerButton,
  BannerLeftPart,
  BannerRightPart,
  BannerCloseButton,
  SearchContainer,
  SearchInput,
  SearchButton,
  LoaderContainer,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {
    displayBanner: 'flex',
    searchedInput: '',
    searchResultsStatus: apiStatusConstants.initial,
    homeVideos: [],
  }

  componentDidMount() {
    this.getVideos()
  }

  getVideos = async () => {
    const {searchedInput} = this.state
    const urlOfVideo = `https://apis.ccbp.in/videos/all?search=${searchedInput}`
    this.setState({
      searchResultsStatus: apiStatusConstants.inProgress,
    })
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(urlOfVideo, options)
    const data = await response.json()

    if (response.ok) {
      const updatedData = data.videos.map(eachVideo => ({
        id: eachVideo.id,
        title: eachVideo.title,
        thumbnailUrl: eachVideo.thumbnail_url,
        name: eachVideo.channel.name,
        viewCount: eachVideo.view_count,
        publishedAt: eachVideo.published_at,
        profileImageUrl: eachVideo.channel.profile_image_url,
      }))
      this.setState({
        homeVideos: updatedData,
        searchResultsStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        searchResultsStatus: apiStatusConstants.failure,
      })
    }
  }

  onBannerClick = () => {
    this.setState({
      displayBanner: 'none',
    })
  }

  onRetry = () => {
    this.setState(
      {
        searchedInput: '',
      },
      this.getVideos,
    )
  }

  renderVideosView = () => {
    const {homeVideos} = this.state
    return <HomeVideos videosList={homeVideos} onRetry={this.onRetry} />
  }

  renderLoader = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </LoaderContainer>
  )

  renderFailureView = () => <ApiFailureView onRetry={this.onRetry} />

  renderHomeVideos = () => {
    const {searchResultsStatus} = this.state

    switch (searchResultsStatus) {
      case apiStatusConstants.success:
        return this.renderVideosView()
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  getSearchResults = () => {
    this.getVideos()
  }

  onChangeSearch = event => {
    this.setState({
      searchedInput: event.target.value,
    })
  }

  render() {
    const {searchedInput, displayBanner} = this.state

    return (
      <ThemeandContainer.Consumer>
        {value => {
          const {isDarkTheme} = value
          const bgColor = isDarkTheme ? '#181818' : '#f9f9f9'
          const textColor = isDarkTheme ? '#f9f9f9' : '#231f20'
          const display = displayBanner === 'flex' ? 'flex' : 'none'
          return (
            <div>
              <Header />
              <NavigationSection />
              <HomeContainer data-testid="home" bgColor={bgColor}>
                <BannerContainer data-testid="banner" display={display}>
                  <BannerLeftPart>
                    <BannerImage
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                      alt="nxt watch logo"
                    />
                    <BannerText display={display}>
                      Buy Nxt Watch Premium plans with UPI
                    </BannerText>
                    <BannerButton type="button">GET IT NOW</BannerButton>
                  </BannerLeftPart>
                  <BannerRightPart>
                    <BannerCloseButton
                      type="button"
                      onClick={this.onBannerClick}
                      data-testid="close"
                    >
                      <AiOutlineClose size={25} />
                    </BannerCloseButton>
                  </BannerRightPart>
                </BannerContainer>
                <SearchContainer>
                  <SearchInput
                    type="search"
                    placeholder="search"
                    onChange={this.onChangeSearch}
                    value={searchedInput}
                    color={textColor}
                  />
                  <SearchButton
                    type="button"
                    onClick={this.getSearchResults}
                    data-testid="searchButton"
                  >
                    <AiOutlineSearch size={20} />
                  </SearchButton>
                </SearchContainer>
                {this.renderHomeVideos()}
              </HomeContainer>
            </div>
          )
        }}
      </ThemeandContainer.Consumer>
    )
  }
}

export default Home
