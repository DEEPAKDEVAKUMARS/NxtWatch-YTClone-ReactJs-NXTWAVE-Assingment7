import ReactPlayer from 'react-player'

import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import {BiListPlus} from 'react-icons/bi'

import ThemeandContainer from '../../context/ThemeandContainer'

import {
  VideoPlayer,
  PlayVideoTitle,
  PlayVideoStatus,
  PlayVideoStatusContainer,
  PlayVideoDot,
  PlaySocialButtonsContainer,
  SocialButton,
  ButtonText,
  HrLine,
  ChannelImage,
  ChannelContainer,
  ChannelInfo,
  ChannelName,
  ChannelSubscribers,
  ChannelDescription,
  BtnContainer,
} from './styledComponents'

const VideoPlayerView = props => {
  const {videoDetail, isLiked, isDisLiked, clickLiked, clickDisLike} = props

  const onClickLike = () => {
    clickLiked()
  }

  const onClickDisLike = () => {
    clickDisLike()
  }

  return (
    <ThemeandContainer.Consumer>
      {value => {
        const {isDarkTheme, addVideoToSavedVideo, savedVideosList} = value
        const textColor = isDarkTheme ? '#64748b' : '#231f20'
        const likeIconColor = isLiked ? '#2563eb' : '#64748b'
        const dislikeIconColor = isDisLiked ? '#2563eb' : '#64748b'
        let isSaved
        const index = savedVideosList.findIndex(
          eachVideo => eachVideo.id === videoDetail.id,
        )
        if (index === -1) {
          isSaved = false
        } else {
          isSaved = true
        }

        const saveIconColor = isSaved ? '#2563eb' : textColor

        const onClickSave = () => {
          addVideoToSavedVideo(videoDetail)
        }

        return (
          <VideoPlayer>
            <ReactPlayer url={videoDetail.videoUrl} controls width="100%" />
            <PlayVideoTitle color={textColor}>
              {videoDetail.title}
            </PlayVideoTitle>
            <PlayVideoStatusContainer>
              <PlayVideoStatus color={textColor}>
                {videoDetail.viewCount} views
                <PlayVideoDot> &#8226; </PlayVideoDot>
                {videoDetail.publishedAt}
              </PlayVideoStatus>
              <PlaySocialButtonsContainer>
                <BtnContainer>
                  <SocialButton
                    typr="button"
                    onClick={onClickLike}
                    color={likeIconColor}
                  >
                    <AiOutlineLike size={25} />
                    <ButtonText>Like</ButtonText>
                  </SocialButton>
                  <SocialButton
                    typr="button"
                    onClick={onClickDisLike}
                    color={dislikeIconColor}
                  >
                    <AiOutlineDislike size={25} />
                    <ButtonText>Dislike</ButtonText>
                  </SocialButton>
                  <SocialButton
                    typr="button"
                    onClick={onClickSave}
                    color={saveIconColor}
                  >
                    <BiListPlus size={25} />
                    <ButtonText>{isSaved ? 'Saved' : 'Save'}</ButtonText>
                  </SocialButton>
                </BtnContainer>
              </PlaySocialButtonsContainer>
            </PlayVideoStatusContainer>
            <HrLine />
            <ChannelContainer>
              <ChannelImage
                src={videoDetail.profileImageUrl}
                alt="channel logo"
              />
              <ChannelInfo>
                <ChannelName color={textColor}>{videoDetail.name}</ChannelName>
                <ChannelSubscribers color={textColor}>
                  {videoDetail.subscriberCount} Subscribers
                </ChannelSubscribers>
                <ChannelDescription color={textColor}>
                  {videoDetail.description}
                </ChannelDescription>
              </ChannelInfo>
            </ChannelContainer>
          </VideoPlayer>
        )
      }}
    </ThemeandContainer.Consumer>
  )
}

export default VideoPlayerView
