import React from 'react'
import { Alert, FlatList, TouchableOpacity } from 'react-native'
import housseList from '@/assets/datas/datas-appartement.json'
import { View, StyleSheet, Text, ImageBackground } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';

export default function AppetementList() {
  const router = useRouter();

  const touchableOpacity = () =>{
  
  }
  return (
   <>
   <FlatList    keyExtractor={(item) => item.cover_image_url.toLowerCase().toString()+Math.floor(Math.random() * 1000)} horizontal data={housseList} contentContainerStyle={{gap:20,marginLeft: 15,paddingRight: 15}}

renderItem={({item})=>
<TouchableOpacity  onPress={() => router.push({
  pathname: "/details",
  params: { appartement: JSON.stringify(item) }
})} style={styles.imageBlock}>
  <ImageBackground

    source={{uri: item.cover_image_url}}
 
    style={styles.imageBackground}
  > 
  <View style={{flexDirection:"row"}}> 
<View style={styles.tag}>

  <Text style={styles.tagText}  >Enregistrer Nouvellment</Text>  
  </View>
  </View>
  </ImageBackground>

  <View style={{marginTop: 10}}>
  <View style={{flexDirection:"row", justifyContent:"space-between"}} >
  <Text style={{color:"black", padding: 5,fontSize: 20}} >{item.location_city}</Text>
  <View style={styles.tagContainer} >
  <Text style={{color:"white", padding: 5}}>{item.propriétaire.totalStars}</Text>
  <Text  ><MaterialIcons name="stars" size={20} color="orange" /></Text>
  </View>
  </View>


  <View style={{flexDirection:"row", justifyContent:"space-between",marginTop: 10}} >
  <Text style={{color:"gray", padding: 5,fontSize: 15}} >{item.month_price} €/mois</Text>
  <View style={styles.tagContainer} >
  <Text  ><MaterialIcons name="person" size={20} color="orange" /></Text>
  <Text style={{color:"white", padding: 5}}>{item.propriétaire.totalOffers} visiteurs</Text>
  </View>
  </View>
  </View>
  </TouchableOpacity>}> 

</FlatList>
    
   </>
  )
}


const styles = StyleSheet.create({  

    imageBlock : {
        width: 300,
        },
        imageBackground: {
          height: 300,
          borderRadius: 30,
          overflow: 'hidden',
          padding: 20
        },
        tag : {
          padding :5,
          backgroundColor: "#4e5ac8",
          borderRadius: 30,
          opacity: 0.8
        },
        tagText:{
          color:"white",
          padding: 5
        },
        tagContainer: {
          backgroundColor:'gray',
          flexDirection: 'row',
          alignItems: 'center',
          gap:5,
          borderRadius: 5,
          
        },
        title: {
          fontSize: 20,
          fontWeight: 'bold'
        },
        price: {
          fontSize: 20,
          fontWeight: 'bold'
        }      
})