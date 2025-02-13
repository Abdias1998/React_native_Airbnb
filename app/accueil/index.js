import { View, Text, StyleSheet } from 'react-native'
import Fontisto from '@expo/vector-icons/Fontisto';
import { FlashList } from '@shopify/flash-list';

import AppetementList from '../../components/Home/Appetement-list';
import UserSearchList from '../../components/Home/UserSearchList';

export default function Accueil() {
  const sections = [
    { id: '1', type: 'appartements' },
    { id: '2', type: 'users' }
  ];

  const renderItem = ({ item }) => {
    if (item.type === 'appartements') {
      return <AppetementList />;
    } else {
      return <UserSearchList />;
    }
  };

  return (
    <View style={styles.appContainer}>
      <View style={styles.greetingContainer}>
        <Text style={styles.greetingText}>Découvrir</Text>
        <Fontisto name="search" size={30} color="black" />
      </View>
      <FlashList
        data={sections}
        renderItem={renderItem}
        estimatedItemSize={200}
        contentContainerStyle={styles.listContent}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  listContent: {
    paddingBottom: 20,
  },
  greetingContainer: {
    justifyContent: 'space-between',
    display: 'flex', 
    alignItems: 'center',
    alignContent: 'center',
    flexDirection: 'row',
    marginHorizontal: 20,
    marginVertical: 50
  },
  greetingText: {
    fontSize: 30,
    fontWeight: 'semibold'
  },
})