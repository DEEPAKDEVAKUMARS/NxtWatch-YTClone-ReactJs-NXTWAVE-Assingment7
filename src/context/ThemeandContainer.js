import React from 'react'

const ThemeandContainer = React.createContext({
  isDarkTheme: false,
  activeTab: 'home',
  toggleTheme: () => {},
  changeTab: () => {},
  savedVideosList: [],
  addVideoToSavedVideo: () => {},
})

export default ThemeandContainer
