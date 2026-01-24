import React from 'react';
import { StyleSheet, View, ImageBackground, Image, SafeAreaView, TouchableOpacity, Text } from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

export default function MainMenuScreen() {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../assets/images/background.jpg')}
        style={styles.background}
        resizeMode="cover"
      >
        {/* --- PHẦN TRÊN: Level và Loa --- */}
        <SafeAreaView style={styles.topBar}>
          <View style={styles.levelContainer}>
            <Text style={styles.levelText}>1</Text>
          </View>
          <TouchableOpacity style={styles.iconCircleTop}>
            <Ionicons name="volume-medium" size={20} color="black" />
          </TouchableOpacity>
        </SafeAreaView>

        {/* --- NHÂN VẬT CHÍNH --- */}
        <Image
          source={require('../../assets/images/hutao2.png')}
          style={styles.character}
        />

        {/* --- PHẦN DƯỚI: Thanh Menu Nút Bấm --- */}
        <View style={styles.bottomMenu}>
          {/* Nút Giỏ hàng & Game (Bên trái) */}
          <View style={styles.sideButtons}>
             <TouchableOpacity style={styles.iconCircleSmall}>
                <Ionicons name="cart" size={24} color="black" />
             </TouchableOpacity>
             <TouchableOpacity style={[styles.iconCircleSmall, {marginTop: 10}]}>
                <Ionicons name="game-controller" size={24} color="green" />
             </TouchableOpacity>
          </View>

          {/* Dãy nút chính dưới cùng */}
          <View style={styles.mainButtonsRow}>
            <TouchableOpacity style={styles.iconCircleMain}>
              <Ionicons name="happy" size={35} color="#4CAF50" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconCircleMain}>
              <MaterialCommunityIcons name="silverware-fork-knife" size={35} color="red" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconCircleMain}>
              <FontAwesome5 name="toilet" size={30} color="#795548" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconCircleMain}>
              <Ionicons name="moon" size={35} color="#3F51B5" />
            </TouchableOpacity>
          </View>
        </View>

      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  topBar: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 40,
    alignItems: 'center',
  },
  levelContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'white',
    borderWidth: 3,
    borderColor: '#555',
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8A2BE2',
  },
  iconCircleTop: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: 'white',
    marginLeft: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  character: {
    position: 'absolute',
    bottom: 120, // Đẩy lên một chút để không bị các nút bấm che mất chân
    alignSelf: 'center',
    width: '100%',
    height: '75%',
    resizeMode: 'contain',
  },
  bottomMenu: {
    position: 'absolute',
    bottom: 30,
    width: '100%',
    paddingHorizontal: 10,
  },
  sideButtons: {
    marginBottom: 20,
    marginLeft: 10,
  },
  mainButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  iconCircleSmall: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#333',
  },
  iconCircleMain: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#333',
    // Đổ bóng cho nút giống game
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
});