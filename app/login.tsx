import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, Dimensions, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function LoginScreen() {
  const router = useRouter();
  const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(20);

  useEffect(() => {
    let interval: any;
    if (step === 'OTP' && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const handleGetOTP = () => {
    if (phoneNumber.length === 10) {
      setStep('OTP');
      setTimer(20); // Reset timer
    } else {
        alert("Please enter a valid 10-digit mobile number");
    }
  };

  const handleVerifyOTP = () => {
    // Basic validation - check if all OTP fields are filled
    if (otp.join('').length === 4) {
       router.replace('/(tabs)');
    } else {
        alert("Please enter a valid 4-digit OTP");
    }
  };

  const handleChangeNumber = () => {
    setStep('PHONE');
    setOtp(['', '', '', '']); // Clear OTP
  };

  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 3) {
        // In a real app we'd use refs to focus the next input
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      {/* Top Image Section */}
      <View style={styles.imageContainer}>
        <Image
          source={require('../assets/images/project/login.png')}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      {/* Bottom Content Section */}
      <View style={styles.contentContainer}>
        {step === 'PHONE' ? (
            // Phone Number View
            <View style={styles.formContainer}>
                <Text style={styles.headerTitle}>Login</Text>
                <Text style={styles.subSubtitle}>Enter mobile number to get OTP.</Text>

                <View style={styles.inputRow}>
                    <View style={styles.countryCode}>
                        <Text style={styles.countryCodeText}>+91</Text>
                        <Ionicons name="chevron-down" size={16} color="black" />
                    </View>
                    <TextInput
                        style={styles.phoneInput}
                        placeholder="Mobile Number"
                        keyboardType="number-pad"
                        maxLength={10}
                        value={phoneNumber}
                        onChangeText={setPhoneNumber}
                    />
                </View>

                <Text style={styles.termsText}>
                    By Continuing with mobile number, I agree to <Text style={styles.linkText}>Terms of use</Text> & <Text style={styles.linkText}>Privacy Policy</Text>
                </Text>

                <TouchableOpacity style={styles.primaryButton} onPress={handleGetOTP}>
                    <Text style={styles.primaryButtonText}>Get OTP</Text>
                </TouchableOpacity>
            </View>
        ) : (
            // OTP View
            <View style={styles.formContainer}>
                <View style={styles.otpHeaderRow}>
                    <Text style={styles.headerTitle}>Enter OTP</Text>
                    <TouchableOpacity onPress={handleChangeNumber} style={styles.changeNumberBtn}>
                        <Text style={styles.changeNumberText}>Change Number</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.subSubtitle}>Please Enter 4-digit OTP sent to +91 {phoneNumber}</Text>

                <View style={styles.otpInputContainer}>
                    {otp.map((digit, index) => (
                        <TextInput
                            key={index}
                            style={styles.otpBox}
                            keyboardType="number-pad"
                            maxLength={1}
                            value={digit}
                            onChangeText={(val) => handleOtpChange(val, index)}
                        />
                    ))}
                </View>

                <View style={styles.timerRow}>
                    <Text style={styles.timerText}>00 : {timer < 10 ? `0${timer}` : timer} Sec</Text>
                    <TouchableOpacity disabled={timer > 0} onPress={()=>{setTimer(20)}}>
                        <Text style={[styles.resendText, timer > 0 && {opacity: 0.5}]}>Resend OTP</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.primaryButton} onPress={handleVerifyOTP}>
                    <Text style={styles.primaryButtonText}>Verify OTP</Text>
                </TouchableOpacity>
            </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', // Or match the dark header color if needed behind status bar
  },
  imageContainer: {
    height: height * 0.65, // Takes up top 60-65%
    width: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20, // Does not look like it has radius in design, but common practice
    borderTopRightRadius: 20,
    marginTop: -20, // Overlap slightly or just sit below
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  formContainer: {
    width: '100%',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 5,
  },
  subSubtitle: {
    fontSize: 14,
    color: '#333',
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 15,
    gap: 10,
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 50,
    width: 80,
    gap: 5
  },
  countryCodeText: {
    fontSize: 16,
    color: '#000',
  },
  phoneInput: {
    flex: 1,
    backgroundColor: '#fff', // White background
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 15,
    height: 50,
    fontSize: 16,
  },
  termsText: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 18,
  },
  linkText: {
    color: '#005696',
    fontWeight: 'bold',
  },
  primaryButton: {
    backgroundColor: '#005696', // Blue color from screenshots
    borderRadius: 8,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // OTP Specific Styles
  otpHeaderRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 5,
  },
  changeNumberBtn: {
      backgroundColor: '#F0F8FF',
      paddingVertical: 5,
      paddingHorizontal: 10,
      borderRadius: 5,
  },
  changeNumberText: {
      color: '#005696',
      fontSize: 12,
      fontWeight: 'bold',
  },
  otpInputContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between', // Distribute boxes evenly
      gap: 10, // Or use gap for space between
      marginBottom: 20,
  },
  otpBox: {
      width: 50,
      height: 50,
      borderWidth: 1,
      borderColor: '#E0E0E0',
      borderRadius: 8,
      textAlign: 'center',
      fontSize: 18,
      fontWeight: 'bold',
      backgroundColor: '#fff',
  },
  timerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 20,
  },
  timerText: {
      color: '#000',
      fontSize: 14,
  },
  resendText: {
      color: '#005696',
      fontWeight: 'bold',
      fontSize: 14,
  },

});
