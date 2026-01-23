const AUTH_ROUTER_PATH = {
  login: "LoginScreen",
  registration: "RegistrationScreen",
} as const;
const APP_ROUTER_PATH = {
  home: "HomeScreen",
  topicList: "TopicListScreen",
  profile: "ProfileScreen",
  tabs:'TabsScreen'
} as const;
export {APP_ROUTER_PATH,AUTH_ROUTER_PATH}