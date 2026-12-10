const AUTH_ROUTER_PATH = {
  login: 'LoginScreen',
  registration: 'RegistrationScreen',
} as const;
const APP_ROUTER_PATH = {
  home: 'HomeScreen',
  topicTab: 'TopicTab',
  topic: 'TopicScreen',
  topicList: 'TopicListScreen',
  topicPinned: 'TopicPinnedScreen',
  topicFilter: 'TopicFilterScreen',
  topicForm: 'TopicFormScreen',
  wordForm: 'WordFormScreen',
  study: 'StudyScreen',
  profile: 'ProfileScreen',
  tabs: 'TabsScreen',
  settings: 'SettingsScreen',
} as const;

export const ROUTE_TITLES: Record<string, string> = {
  [APP_ROUTER_PATH.home]: 'Home',
  [APP_ROUTER_PATH.topic]: 'Topic',
  [APP_ROUTER_PATH.topicList]: 'Topic List',
  [APP_ROUTER_PATH.topicPinned]: 'Pinned Topics',
  [APP_ROUTER_PATH.topicFilter]: 'Topic Filter',
  [APP_ROUTER_PATH.topicForm]: 'Topic',
  [APP_ROUTER_PATH.wordForm]: 'Word',
  [APP_ROUTER_PATH.study]: 'Study',
  [APP_ROUTER_PATH.profile]: 'Profile',
  [APP_ROUTER_PATH.settings]: 'Settings',
};

export { APP_ROUTER_PATH, AUTH_ROUTER_PATH };
