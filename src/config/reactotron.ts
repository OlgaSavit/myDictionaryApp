import Reactotron from 'reactotron-react-native'

Reactotron.configure({ name: 'MyDictionaryApp' })
  .useReactNative()
  .connect()

export default Reactotron