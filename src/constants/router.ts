const AUTH_ROUTER_PATH = {
  login: "LoginScreen",
  registration: "RegistrationScreen",
} as const;
const APP_ROUTER_PATH = {
  home: "HomeScreen",
  topicList: "TopicListScreen",
  profile: "ProfileScreen",
  tabs:'TabsScreen',
  settings:'SettingsScreen'
} as const;

export const ROUTE_TITLES: Record<string, string> = {
  [APP_ROUTER_PATH.home]: "Home",
  [APP_ROUTER_PATH.topicList]: "Topic",
  [APP_ROUTER_PATH.profile]: "Profile",
  [APP_ROUTER_PATH.settings]: "Settings",
};

export {APP_ROUTER_PATH,AUTH_ROUTER_PATH}