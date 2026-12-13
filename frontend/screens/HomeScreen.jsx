// React and its hooks must come from 'react'
import React, { useRef } from 'react'; 

// React Native components come from 'react-native'
import { StyleSheet, Text, View, TouchableOpacity, Pressable, ScrollView, Image, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeHeader from '../components/HomeHeader';

export default function HomeScreen({ navigation }) {

  return (
    
    <SafeAreaView style={styles.container}>
      <HomeHeader/>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        

        <Text style={styles.title}>Farm Guides</Text>
        <View style={styles.library}>
          <TouchableOpacity
            style={[styles.library_element]}
            activeOpacity={0.6}
            onPress={() => navigation.navigate('Crops')}
          >
            <Image source={require('../assets/wheat-plant.png')} style={styles.library_element_image} />
            <Text style={styles.library_element_text}>Crops</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.library_element]}
            activeOpacity={0.6}
            onPress={() => navigation.navigate('Animals')}
          >
            <Image source={require('../assets/poultry.png')} style={styles.library_element_image} />
            <Text style={styles.library_element_text}>Livestock</Text>
          </TouchableOpacity>

          {/* <TouchableOpacity style={[styles.library_element, { width: '98%', aspectRatio: 3, flexDirection: 'row' }]} activeOpacity={0.6}>
            <Image source={require('../assets/cultivation.png')} style={styles.library_element_image} />
            <Text style={styles.library_element_text}>Cultivation Tips</Text>
          </TouchableOpacity> */}
        </View>

        <Text style={styles.title}>Tools</Text>
        <View style={styles.library}>
          
          <TouchableOpacity style={[styles.tool_element]} activeOpacity={0.6}>
            <Image source={require('../assets/ai-image.png')} style={[styles.tool_image, { width: '37', height: '35' }]} />
            <Text style={styles.tool_element_text}>Plant Diagnosis</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.tool_element]} activeOpacity={0.6}>
            <Image source={require('../assets/fertilizer.png')} style={styles.tool_image} />
            <Text style={styles.tool_element_text}>Fertilizer Calculator</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.tool_element]} activeOpacity={0.6}>
            <Image source={require('../assets/pesticide.png')} style={styles.tool_image} />
            <Text style={styles.tool_element_text}>Pesticide Calculator</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9F7',
},
  scrollContent: {
    paddingBottom: 30,
  },
  title: {
    width: '100%',
    paddingLeft: 32,
    paddingTop: 10,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'left',
  },
  library: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 18,
    paddingHorizontal: 30,
    paddingTop: 15,
    paddingBottom: 10,
  },
  library_element: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5EAE5',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    width: '46.1%',
    height: '46.1%',
    padding: 15,
    aspectRatio: 1,
    borderRadius: 17,
    // iOS Shadow
    shadowColor: '#142D19',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    // Android Shadow
    elevation: 2,
  },
  library_element_text: {
    fontWeight: 'bold',
  },
  library_element_pressed: {
    backgroundColor: '#1ac12b38',
  },
  // tool_element: {
  //   backgroundColor: '#fff',
  //   borderWidth: 1,
  //   borderColor: '#ddd',
  //   shadowColor: '#000',
  //   shadowOffset: { width: 0, height: 2 },
  //   shadowOpacity: 0.25,
  //   shadowRadius: 3.84,
  //   elevation: 5,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   gap: 10,
  //   width: '29.5%',
  //   padding: 10,
  //   aspectRatio: 1,
  //   borderRadius: 17,
  // },
  tool_element: {
  backgroundColor: '#FFFFFF',
  borderWidth: 1,
  borderColor: '#E5EAE5',
  borderRadius: 16,
  flexDirection: 'row',
  justifyContent: 'flex-start',
  alignItems: 'center',
  gap: 16,
  width: '100%',
  minHeight: 76,
  paddingVertical: 14,
  paddingHorizontal: 18,
  // iOS Shadow
  shadowColor: '#142D19',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.06,
  shadowRadius: 12,
  // Android Shadow
  elevation: 2,
},
  tool_element_text: {
    textAlign: 'center',
    fontWeight : '500'
  },
  tool_element_pressed: {
    backgroundColor: '#1ac12b38',
  },
  tool_image : {
    // width : 32,
    // height : 32,
    width : 42,
    height : 42
  },
  library_element_image: {
    width: 52,
    height: 52,
  },
});

