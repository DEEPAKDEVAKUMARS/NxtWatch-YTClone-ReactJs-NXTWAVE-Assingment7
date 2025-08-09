import {Switch, Route, Redirect} from 'react-router-dom'
import {Component} from 'react'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import ProtectedRoute from './components/ProtectedRoute'
import ThemeandContainer from './context/ThemeandContainer'
import DetailedVideoView from './components/DetailedVideoView'
import TrendingViewMain from './components/TrendingViewMain'
import GamingVideoMain from './components/GamingVideoMain'
import SavedVideos from './components/SavedVideos'
import NotFound from './components/NotFound'

import './App.css'

class App extends Component {
  state = {
    isDarkTheme: false,
    activeTab: 'home',
    savedVideosList: [],
  }

  toggleTheme = () => {
    this.setState(prevState => ({
      isDarkTheme: !prevState.isDarkTheme,
    }))
  }

  addVideoToSavedVideo = video => {
    const {savedVideosList} = this.state
    const index = savedVideosList.findIndex(
      eachVideo => eachVideo.id === video.id,
    )
    if (index === -1) {
      this.setState({
        savedVideosList: [...savedVideosList, video],
      })
    } else {
      savedVideosList.splice(index, 1)
      this.setState({savedVideosList})
    }
  }

  changeTab = tab => {
    this.setState({
      activeTab: tab,
    })
  }

  render() {
    const {isDarkTheme, activeTab, savedVideosList} = this.state

    return (
      <ThemeandContainer.Provider
        value={{
          isDarkTheme,
          savedVideosList,
          addVideoToSavedVideo: this.addVideoToSavedVideo,
          toggleTheme: this.toggleTheme,
          changeTab: this.changeTab,
          activeTab,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute
            exact
            path="/videos/:id"
            component={DetailedVideoView}
          />
          <ProtectedRoute exact path="/trending" component={TrendingViewMain} />
          <ProtectedRoute exact path="/gaming" component={GamingVideoMain} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </ThemeandContainer.Provider>
    )
  }
}

export default App
