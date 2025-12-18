import React, { useRef, useState } from 'react';
import { View, Text, Image, StyleSheet, Dimensions, FlatList, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    title: 'Learning Assessment – Precise and Accurate Framework',
    description: 'A rigorous, evidence-based system for measuring actual learning (knowledge acquisition, skill mastery, and transfer capability)',
    image: require('../assets/images/project/onboarding.png'),
    backgroundColor: '#AD6036', // Brownish
  },
  {
    id: '2',
    title: 'Interactive Learning – Subjects Beyond the Curriculum',
    description: 'Practical, Action-Oriented Training to Become a Calm, Competent, and Responsible Citizen (Offline + Online classes, workshops, and certifications)',
    image: require('../assets/images/project/onboarding1.png'),
    backgroundColor: '#A9B387', // Sage Green
  },
  {
    id: '3',
    title: 'Market-Ready Career Counselling and Handholding',
    description: 'A hyper-practical, outcome-driven program that turns confused students and job-seekers into employed, future-proof professionals.',
    image: require('../assets/images/project/onboarding2.png'),
    backgroundColor: '#D1A33C', // Mustard
  },
  {
    id: '4',
    title: 'Organica Hub – Your One-Stop Online Store for Organic Wellness',
    description: 'Pure, Sustainable Essentials: Foods, Recipes, Supplements, Drinks & Curated Boxes | Farm-to-Table Freshness Delivered Pan-India',
    image: require('../assets/images/project/onboarding3.png'),
    backgroundColor: '#6C7A4E', // Olive Green
  },
  {
    id: '5',
    title: 'SkillForge Academy – Real Skills, Real Opportunities',
    description: 'One Platform for Vocational Training, Student Exchange, Knowledge Trips, Exhibitions, Internships & Scholarships',
    image: require('../assets/images/project/onboarding4.png'),
    backgroundColor: '#005F63', // Teal
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: any[] }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      router.replace('/login');
    }
  };

  const handlePrev = () => {
      if (currentIndex > 0) {
        flatListRef.current?.scrollToIndex({ index: currentIndex - 1 });
      }
  };

  const renderItem = ({ item }: { item: typeof slides[0] }) => {
    return (
      <View style={[styles.slideContainer, { backgroundColor: item.backgroundColor }]}>
         <View style={styles.imageContainer}>
             <Image source={item.image} style={styles.image} resizeMode="cover" />
         </View>
        <View style={styles.contentContainer}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>

          <View style={styles.footer}>
             {/* Pagination Dots */}
             <View style={styles.paginationContainer}>
                {slides.map((_, index) => (
                    <View
                    key={index}
                    style={[
                        styles.dot,
                        currentIndex === index ? styles.activeDot : styles.inactiveDot,
                    ]}
                    />
                ))}
            </View>

            {/* Navigation Buttons */}
            <View style={styles.buttonContainer}>
             {currentIndex < slides.length - 1 ? (
                 <>
                    {currentIndex > 0 &&
                        <TouchableOpacity onPress={handlePrev} style={styles.navButton}>
                            <Ionicons name="arrow-back" size={24} color="#fff" />
                        </TouchableOpacity>
                    }
                    < View style={{flex: 1}}/>
                    <TouchableOpacity onPress={handleNext} style={styles.navButton}>
                        <Ionicons name="arrow-forward" size={24} color="#fff" />
                    </TouchableOpacity>
                 </>
             ) : (
                <TouchableOpacity onPress={handleNext} style={styles.getStartedButton}>
                  <Text style={styles.getStartedText}>Let's Started</Text>
                </TouchableOpacity>
             )}
            </View>

          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={{flex:1}}>
        <StatusBar hidden />
        <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewConfig}
        scrollEventThrottle={32}
        getItemLayout={(data, index) => (
          {length: width, offset: width * index, index}
        )}
        />
    </View>
  );
}

const styles = StyleSheet.create({
  slideContainer: {
    width: width,
    height: height,
    // alignItems: 'center',
    // justifyContent: 'flex-end',
  },
  imageContainer: {
      flex: 1, // Takes up remaining space above content
      width: '100%',
      backgroundColor: 'transparent'
  },
  image: {
    width: '100%',
    height: '100%',
  },
  contentContainer: {
    width: width * 0.9, // 90% width
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    paddingBottom: 30,
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  title: {
    fontSize: 20, // Increased for visibility
    fontWeight: 'bold',
    color: '#344955', // Dark grey/blue for text
    marginBottom: 10,
    textAlign: 'left',
  },
  description: {
    fontSize: 14,
    color: '#666',
    textAlign: 'left',
    lineHeight: 22,
    marginBottom: 20,
  },
  footer: {
      flexDirection: 'column', // Prepare for vertical stacking if needed, but primarily for structure
      alignItems: 'center',
      gap: 15
  },
  paginationContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  dot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#005696',
    width: 20,
  },
  inactiveDot: {
    backgroundColor: '#ccc',
  },
  buttonContainer: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'flex-end',
      alignItems: 'center'
  },
  navButton: {
    backgroundColor: '#005696',
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  getStartedButton: {
    backgroundColor: '#005696',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  getStartedText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
