import { View, Text } from 'react-native'
import { Link,Redirect } from 'expo-router'
export default function index() {
  return (
   <Redirect href="/accueil" />
  )
}
