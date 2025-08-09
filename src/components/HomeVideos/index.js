import {
  NoVideosView,
  NoVideosImage,
  NoVideosHeading,
  NoVideosNote,
  RetryButton,
  VideoCardList,
} from './styledComponents'

import ThemeandContainer from '../../context/ThemeandContainer'
import HomeVideoCard from '../HomeVideoCard'

const HomeVideos = props => {
  const {videosList, onRetry} = props
  const videoListLength = videosList.length

  const onRetryBtn = () => {
    onRetry()
  }

  return (
    <ThemeandContainer.Consumer>
      {value => {
        const {isDarkTheme} = value
        const noteColor = isDarkTheme ? '#e2e8f0' : '#475569'
        const headingColor = isDarkTheme ? '#f1f5f9' : '#1e293b'

        return videoListLength > 0 ? (
          <VideoCardList>
            {videosList.map(eachVideo => (
              <HomeVideoCard videoDetails={eachVideo} id={eachVideo.id} />
            ))}
          </VideoCardList>
        ) : (
          <NoVideosView>
            <NoVideosImage
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
              alt="no videos"
            />
            <NoVideosHeading headingColor={headingColor}>
              No Search results Found
            </NoVideosHeading>
            <NoVideosNote noteColor={noteColor}>
              Try different key words or remove search filter
            </NoVideosNote>
            <RetryButton type="button" onClickRetry={onRetryBtn}>
              Retry
            </RetryButton>
          </NoVideosView>
        )
      }}
    </ThemeandContainer.Consumer>
  )
}

export default HomeVideos
