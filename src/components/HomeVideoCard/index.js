import ThemeandContainer from '../../context/ThemeandContainer'

import {
  ListItem,
  NavLink,
  ThumbNailImage,
  VideoDetails,
  ProfileImage,
  ContentSection,
  Title,
  ChannelName,
  ViewsAndDate,
  Dot,
} from './styledComponents'

const HomeVideoCard = props => {
  const {videoDetails} = props
  const {
    id,
    title,
    name,
    viewCount,
    publishedAt,
    profileImageUrl,
    thumbnailUrl,
  } = videoDetails

  return (
    <ThemeandContainer.Consumer>
      {value => {
        const {isDarkTheme} = value
        const textColor = isDarkTheme ? '#f9f9f9' : '#231f20'

        return (
          <NavLink to={`/videos/${id}`}>
            <ListItem>
              <ThumbNailImage src={thumbnailUrl} alt="video thumbnail" />
              <VideoDetails>
                <ProfileImage src={profileImageUrl} alt="channel logo" />
                <ContentSection>
                  <Title color={textColor}>{title}</Title>
                  <ChannelName color={textColor}>{name}</ChannelName>
                  <ViewsAndDate color={textColor}>
                    {viewCount} views<Dot>&#8226;</Dot> {publishedAt}
                  </ViewsAndDate>
                </ContentSection>
              </VideoDetails>
            </ListItem>
          </NavLink>
        )
      }}
    </ThemeandContainer.Consumer>
  )
}

export default HomeVideoCard
