import React from 'react';
import { StyleSheet, View, Text, Image, TextInput, ScrollView, TouchableOpacity, Dimensions, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image
              source={require('../../assets/images/project/home-page/img1.png')}
              style={styles.profileImage}
            />
            <View>
              <Text style={styles.welcomeText}>Welcome to</Text>
              <Text style={styles.brandText}>SAMARTH KIDS</Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="cart-outline" size={24} color="#333" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="notifications-outline" size={24} color="#333" />
              <View style={styles.notificationBadge} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#999"
          />
        </View>

        {/* Progress Section */}
        <View style={styles.progressContainer}>
            {/* Health Progress */}
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
                <Ionicons name="pulse" size={18} color="#005696" />
                <Text style={styles.progressTitle}>Your Health Progress</Text>
            </View>
            <View style={styles.circleContainer}>
                {/* Simplified Circular Progress - Visual representation */}
                <View style={[styles.circle, { borderColor: '#005696' }]}>
                    <Text style={styles.scoreText}>91%</Text>
                    <Text style={styles.scoreLabel}>Health</Text>
                    <Text style={styles.scoreLabel}>Score</Text>
                </View>
            </View>
            <TouchableOpacity style={styles.viewReportButton}>
                <Text style={styles.viewReportText}>View Full Report</Text>
            </TouchableOpacity>
          </View>

          {/* Study Progress */}
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
                <Ionicons name="school" size={18} color="#005696" />
                <Text style={styles.progressTitle}>Your Study Progress</Text>
            </View>
            <View style={styles.circleContainer}>
                <View style={[styles.circle, { borderColor: '#005696' }]}>
                    <Text style={styles.scoreText}>81%</Text>
                    <Text style={styles.scoreLabel}>Education</Text>
                    <Text style={styles.scoreLabel}>Score</Text>
                </View>
            </View>
            <TouchableOpacity style={styles.viewReportButton}>
                <Text style={styles.viewReportText}>View Full Report</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Resume Learning Section */}
        <Text style={styles.sectionTitle}>Resume Learning</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.learningScroll}>
            {/* Card 1 */}
            <View style={styles.learningCard}>
                <Image
                    // Using existing assets temporarily or placeholders
                    source={require('../../assets/images/project/onboarding1.png')}
                    style={styles.learningImage}
                    resizeMode="contain"
                />
                <Text style={styles.learningTitle}>Gender Safety in Schools</Text>
                <Text style={styles.learningSubtitle}>Confronting School Based Gender Violence</Text>

                <View style={styles.tagRow}>
                   <View style={styles.tag}>
                       <Text style={styles.tagText}>Tutorial</Text>
                   </View>
                   <Text style={styles.timeText}>12:20 Min</Text>
                </View>

                <TouchableOpacity style={styles.continueButton}>
                    <Text style={styles.continueText}>Continue</Text>
                </TouchableOpacity>
            </View>

             {/* Card 2 */}
             <View style={styles.learningCard}>
                <Image
                    source={require('../../assets/images/project/onboarding1.png')}
                    style={styles.learningImage}
                    resizeMode="contain"
                />
                <Text style={styles.learningTitle}>Gender Safety in Schools</Text>
                <Text style={styles.learningSubtitle}>Confronting School Based Gender Violence</Text>

                <View style={styles.tagRow}>
                   <View style={styles.tag}>
                       <Text style={styles.tagText}>Tutorial</Text>
                   </View>
                   <Text style={styles.timeText}>12:20 Min</Text>
                </View>

                <TouchableOpacity style={styles.continueButton}>
                    <Text style={styles.continueText}>Continue</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>

        {/* Learning Assessment Section */}
        <Text style={styles.sectionTitle}>Learning Assessment</Text>
        <View style={styles.assessmentCard}>
             {/* Progress Arc Simulation */}
             <View style={styles.arcContainer}>
                 <View style={styles.arcOuter}>
                     <View style={styles.arcInner}>
                         <Text style={styles.arcScore}>82/100</Text>
                         <Text style={styles.arcLabel}>Over all Score</Text>
                     </View>
                 </View>
             </View>

             {/* Stats Row */}
             <View style={styles.statsRow}>
                 <View style={styles.statItem}>
                     <Text style={styles.statScore}>72/100</Text>
                     <Text style={styles.statLabel}>Knowledge</Text>
                     <Text style={styles.statLabel}>Score</Text>
                 </View>
                 <View style={styles.verticalLine} />
                 <View style={styles.statItem}>
                     <Text style={styles.statScore}>85/100</Text>
                     <Text style={styles.statLabel}>Skill</Text>
                     <Text style={styles.statLabel}>Mastery</Text>
                 </View>
                 <View style={styles.verticalLine} />
                 <View style={styles.statItem}>
                     <Text style={styles.statScore}>80/100</Text>
                     <Text style={styles.statLabel}>Transfer</Text>
                     <Text style={styles.statLabel}>Capability</Text>
                 </View>
             </View>
        </View>

        {/* Quiz Section */}
        <Text style={styles.sectionTitle}>Quiz</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
             {[1, 2].map((item) => (
                <View key={item} style={styles.quizCard}>
                    <Image
                        source={require('../../assets/images/project/home-page/quiz.png')}
                        style={styles.quizImage}
                        resizeMode="cover"
                    />
                    <Text style={styles.quizTitle}>Quiz #12</Text>
                    <View style={styles.tagRow}>
                        <View style={styles.grayTag}><Text style={styles.grayTagText}>Quiz</Text></View>
                        <View style={styles.grayTag}><Text style={styles.grayTagText}>12 ques</Text></View>
                        <View style={styles.grayTag}><Text style={styles.grayTagText}>5 min</Text></View>
                    </View>
                    <TouchableOpacity style={styles.takeQuizButton}>
                        <Text style={styles.takeQuizText}>Take Quiz</Text>
                    </TouchableOpacity>
                </View>
             ))}
        </ScrollView>

        {/* Banner Section */}
        <View style={styles.bannerContainer}>
             <Image
                source={require('../../assets/images/project/home-page/CHAMPIONSHIP.png')}
                style={styles.bannerImage}
                resizeMode="cover"
             />
             <TouchableOpacity style={styles.joinButton}>
                 <Text style={styles.joinButtonText}>Join Now</Text>
             </TouchableOpacity>
        </View>

        {/* Shopping Section */}
        <View style={styles.shoppingHeader}>
             <Text style={styles.sectionTitle}>Shopping</Text>
             <TouchableOpacity><Text style={styles.viewAllText}>View All</Text></TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
             {[1, 2].map((item) => (
                <View key={item} style={styles.shoppingCard}>
                    <TouchableOpacity style={styles.heartIcon}>
                         <Ionicons name="heart-outline" size={20} color="#666" />
                    </TouchableOpacity>
                    <Image
                        source={require('../../assets/images/project/home-page/shopping.png')}
                        style={styles.productImage}
                        resizeMode="contain"
                    />
                    <View style={styles.productInfo}>
                        <View style={styles.productTitleRow}>
                            <Text style={styles.productBrand}>MRF</Text>
                            <View style={styles.ratingBadge}>
                                <Ionicons name="star" size={10} color="#fff" />
                                <Text style={styles.ratingText}>4.8</Text>
                            </View>
                        </View>
                        <Text style={styles.productName} numberOfLines={1}>The MRF JUNIOR KIT</Text>
                        <View style={styles.priceRow}>
                            <Text style={styles.price}>₹8,399</Text>
                            <Text style={styles.mrp}>₹12,200</Text>
                        </View>
                        <Text style={styles.discount}>32% OFF</Text>
                    </View>
                </View>
             ))}
        </ScrollView>
        <View style={{height: 100}} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#ddd'
  },
  welcomeText: {
    fontSize: 12,
    color: '#666',
  },
  brandText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#005696',
  },
  headerRight: {
    flexDirection: 'row',
    gap: 15,
  },
  iconButton: {
    padding: 5,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'red',
    borderWidth: 1,
    borderColor: '#fff',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    paddingHorizontal: 15,
    height: 50,
    borderWidth: 1,
    borderColor: '#eee',
    marginBottom: 25,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 16,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  progressCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    alignItems: 'center',
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 15,
    gap: 5
  },
  progressTitle: {
      fontSize: 10,
      fontWeight: 'bold',
      color: '#000',
      flex: 1,
      flexWrap: 'wrap'
  },
  circleContainer: {
    marginVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRightColor: '#eee', // Simulate partial circle
    borderBottomColor: '#eee', // Simulate partial circle
    transform: [{rotate: '-45deg'}]
  },
  scoreText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    position: 'absolute',
    transform: [{rotate: '45deg'}]
  },
  scoreLabel: {
      fontSize: 10,
      color: '#666',
      transform: [{rotate: '45deg'}]
  },
  viewReportButton: {
      backgroundColor: '#f0f8ff',
      paddingVertical: 8,
      width: '100%',
      borderRadius: 6,
      alignItems: 'center',
      marginTop: 10
  },
  viewReportText: {
      fontSize: 12,
      fontWeight: 'bold',
      color: '#005696'
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },
  learningScroll: {
      marginBottom: 25,
      paddingBottom: 10
  },
  learningCard: {
      width: 200,
      backgroundColor: '#fff',
      borderRadius: 12,
      padding: 12,
      marginRight: 15,
      borderWidth: 1,
      borderColor: '#f0f0f0',
      elevation: 3,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
  },
  learningImage: {
    width: '100%',
    height: 100,
    marginBottom: 10,
  },
  learningTitle: {
      fontSize: 14,
      fontWeight: 'bold',
      marginBottom: 5,
  },
  learningSubtitle: {
      fontSize: 10,
      color: '#666',
      marginBottom: 10,
  },
  tagRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 15
  },
  tag: {
      backgroundColor: '#e6f4fe',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 4
  },
  tagText: {
      color: '#005696',
      fontWeight: 'bold',
      fontSize: 10
  },
  timeText: {
      fontSize: 10,
      color: '#666'
  },
  continueButton: {
      backgroundColor: '#005696',
      paddingVertical: 10,
      borderRadius: 8,
      alignItems: 'center'
  },
  continueText: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize: 14
  },
  assessmentButton: {
      backgroundColor: '#005696',
      padding: 15,
      borderRadius: 10,
      alignItems: 'center'
  },
  assessmentButtonText: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize: 16
  },
  // New Styles
  assessmentCard: {
      backgroundColor: '#005696',
      borderRadius: 12,
      padding: 20,
      marginBottom: 25,
      alignItems: 'center'
  },
  arcContainer: {
      height: 100,
      overflow: 'hidden',
      marginBottom: 20
  },
  arcOuter: {
      width: 200,
      height: 200,
      borderRadius: 100,
      borderWidth: 10,
      borderColor: 'rgba(255,255,255,0.3)',
      borderTopColor: '#fff', // Actual progress
      borderRightColor: '#fff',
      transform: [{rotate: '-45deg'}]
  },
  arcInner: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      alignItems: 'center',
      justifyContent: 'center',
      transform: [{rotate: '45deg'}, {translateY: -30}]
  },
  arcScore: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#fff'
  },
  arcLabel: {
      fontSize: 12,
      color: '#ddd'
  },
  statsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      borderTopWidth: 1,
      borderTopColor: 'rgba(255,255,255,0.2)',
      paddingTop: 15
  },
  statItem: {
      alignItems: 'center',
      flex: 1
  },
  statScore: {
      fontSize: 14,
      fontWeight: 'bold',
      color: '#fff',
      marginBottom: 2
  },
  statLabel: {
      fontSize: 10,
      color: '#ddd',
      textAlign: 'center'
  },
  verticalLine: {
      width: 1,
      backgroundColor: 'rgba(255,255,255,0.2)',
      height: '80%'
  },
  // Quiz
  horizontalScroll: {
      marginBottom: 25,
      paddingBottom: 5 // Shadow space
  },
  quizCard: {
      width: 160,
      backgroundColor: '#fff',
      borderRadius: 12,
      padding: 10,
      marginRight: 15,
      borderWidth: 1,
      borderColor: '#f0f0f0',
      elevation: 3,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
  },
  quizImage: {
      width: '100%',
      height: 100,
      borderRadius: 8,
      marginBottom: 10
  },
  quizTitle: {
      fontSize: 14,
      fontWeight: 'bold',
      marginBottom: 8
  },
  grayTag: {
      backgroundColor: '#f5f5f5',
      paddingHorizontal: 6,
      paddingVertical: 3,
      borderRadius: 4
  },
  grayTagText: {
      fontSize: 10,
      color: '#666'
  },
  takeQuizButton: {
      backgroundColor: '#005696',
      paddingVertical: 8,
      borderRadius: 6,
      marginTop: 10,
      alignItems: 'center'
  },
  takeQuizText: {
      color: '#fff',
      fontSize: 12,
      fontWeight: 'bold'
  },
  // Banner
  bannerContainer: {
      width: '100%',
      height: 150,
      borderRadius: 12,
      overflow: 'hidden',
      marginBottom: 25,
      position: 'relative'
  },
  bannerImage: {
      width: '100%',
      height: '100%'
  },
  joinButton: {
      position: 'absolute',
      bottom: 15,
      left: 15,
      backgroundColor: '#005696',
      paddingVertical: 6,
      paddingHorizontal: 15,
      borderRadius: 4
  },
  joinButtonText: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize: 12
  },
  // Shopping
  shoppingHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 15
  },
  viewAllText: {
      color: '#005696',
      fontWeight: 'bold',
      fontSize: 12
  },
  shoppingCard: {
      width: 160,
      backgroundColor: '#fff',
      borderRadius: 12,
      padding: 10,
      marginRight: 15,
      borderWidth: 1,
      borderColor: '#f0f0f0',
      elevation: 2,
  },
  heartIcon: {
      position: 'absolute',
      right: 10,
      top: 10,
      zIndex: 1
  },
  productImage: {
      width: '100%',
      height: 120,
      marginBottom: 10
  },
  productInfo: {
      alignItems: 'flex-start'
  },
  productTitleRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      alignItems: 'center',
      marginBottom: 2
  },
  productBrand: {
      fontSize: 12,
      fontWeight: 'bold',
      color: '#000'
  },
  ratingBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#005696',
      paddingHorizontal: 4,
      paddingVertical: 2,
      borderRadius: 4,
      gap: 2
  },
  ratingText: {
      color: '#fff',
      fontSize: 10,
      fontWeight: 'bold'
  },
  productName: {
      fontSize: 10,
      color: '#666',
      marginBottom: 5
  },
  priceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      marginBottom: 2
  },
  price: {
      fontSize: 12,
      fontWeight: 'bold',
      color: '#000'
  },
  mrp: {
      fontSize: 10,
      color: '#999',
      textDecorationLine: 'line-through'
  },
  discount: {
      fontSize: 10,
      color: '#005696',
      fontWeight: 'bold'
  }
});
