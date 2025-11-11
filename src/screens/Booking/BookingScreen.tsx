import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams } from 'expo-router';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/apiService';
import { Service } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

interface BookingForm {
  name: string;
  phone: string;
  date: string;
  time: string;
}

const BookingScreen: React.FC = () => {
  const params = useLocalSearchParams();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [formData, setFormData] = useState<BookingForm>({
    name: '',
    phone: '',
    date: '',
    time: '',
  });
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<Date>(new Date());
  const insets = useSafeAreaInsets();
  const tabBarHeight = 60 + Math.max(insets.bottom - 8, 0);
  
  // Memoize params values to prevent unnecessary re-renders
  const serviceId = useMemo(() => {
    const value = params.serviceId;
    return Array.isArray(value) ? value[0] : value;
  }, [params.serviceId]) as string | undefined;
  
  const serviceName = useMemo(() => {
    const value = params.serviceName;
    return Array.isArray(value) ? value[0] : value;
  }, [params.serviceName]) as string | undefined;

  useEffect(() => {
    // Only process if we have a serviceId
    if (serviceId) {
      // Use functional update to check current state without adding it to dependencies
      setSelectedServices(prevServices => {
        // Check if service already exists
        const existingService = prevServices.find(s => s.id === serviceId);
        if (existingService) {
          return prevServices; // Return same array if service already exists
        }
        
        // Add new service
        const service: Service = {
          id: serviceId,
          name: serviceName || 'Service',
          description: '',
          price: 0,
          image: '',
          category: '',
          barberShopId: '',
          barberShopName: '',
          duration: 0,
          rating: 0,
          reviews: 0,
          isAvailable: true,
        };
        return [service];
      });
    }
  }, [serviceId, serviceName]); // Include serviceName since we use it in the effect

  const handleInputChange = (field: keyof BookingForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const formatDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const formatTime = (date: Date): string => {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const handleDateChange = (event: any, date?: Date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    if (date) {
      setSelectedDate(date);
      setFormData(prev => ({ ...prev, date: formatDate(date) }));
    }
  };

  const handleTimeChange = (event: any, date?: Date) => {
    if (Platform.OS === 'android') {
      setShowTimePicker(false);
    }
    if (date) {
      setSelectedTime(date);
      setFormData(prev => ({ ...prev, time: formatTime(date) }));
    }
  };

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      Alert.alert(t('common.error'), t('booking.errors.nameRequired'));
      return false;
    }
    if (!formData.phone.trim()) {
      Alert.alert(t('common.error'), t('booking.errors.phoneRequired'));
      return false;
    }
    if (!formData.date.trim()) {
      Alert.alert(t('common.error'), t('booking.errors.dateRequired'));
      return false;
    }
    if (!formData.time.trim()) {
      Alert.alert(t('common.error'), t('booking.errors.timeRequired'));
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    if (selectedServices.length === 0) {
      Alert.alert(t('common.error'), t('booking.errors.serviceRequired'));
      return;
    }

    setIsLoading(true);
    try {
      const bookingData = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        date: formData.date,
        time: formData.time,
        services: selectedServices.map(service => ({
          serviceId: service.id,
          serviceName: service.name,
        })),
      };

      const response = await apiService.bookAppointmentapi(bookingData);

      if (response.success) {
        Alert.alert(t('booking.success.title'), t('booking.success.message'), [
          {
            text: 'OK',
            onPress: () => {
              // Reset form
              setFormData({
                name: '',
                phone: '',
                date: '',
                time: '',
              });
              setSelectedServices([]);
            },
          },
        ]);
      } else {
        Alert.alert(t('booking.error.title'), response.error || t('booking.error.message'));
      }
    } catch (error: any) {
      Alert.alert(t('booking.error.title'), error.message || t('booking.error.message'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={[styles.scrollContainer, { paddingBottom: tabBarHeight + SPACING[4] }]}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <LinearGradient
            colors={[COLORS.primary, COLORS.primaryLight]}
            style={styles.header}
          >
            <View style={styles.headerContent}>
              <View style={styles.iconContainer}>
                <Ionicons name="calendar" size={48} color={COLORS.secondary} />
              </View>
              <Text style={styles.headerTitle}>{t('booking.title')}</Text>
              <Text style={styles.headerSubtitle}>{t('booking.subtitle')}</Text>
            </View>
          </LinearGradient>

          {/* Form */}
          <View style={styles.formContainer}>
            {/* Selected Services */}
            {selectedServices.length > 0 && (
              <View style={styles.servicesContainer}>
                <Text style={[styles.sectionTitle, { textAlign: isRTL ? 'right' : 'left' }]}>{t('booking.selectedServices')}</Text>
                {selectedServices.map((service, index) => (
                  <View key={index} style={[styles.serviceItem, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                    <Ionicons name="checkmark-circle" size={20} color={COLORS.secondary} />
                    <Text style={styles.serviceName}>{service.name}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Name Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { textAlign: isRTL ? 'right' : 'left' }]}>{t('booking.name')} *</Text>
              <View style={[styles.inputWrapper, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <Ionicons name="person-outline" size={20} color={COLORS.gray[500]} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
                  placeholder={t('booking.namePlaceholder')}
                  placeholderTextColor={COLORS.gray[400]}
                  value={formData.name}
                  onChangeText={(value) => handleInputChange('name', value)}
                  autoCapitalize="words"
                />
              </View>
            </View>

            {/* Phone Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { textAlign: isRTL ? 'right' : 'left' }]}>{t('booking.phone')} *</Text>
              <View style={[styles.inputWrapper, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <Ionicons name="call-outline" size={20} color={COLORS.gray[500]} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
                  placeholder={t('booking.phonePlaceholder')}
                  placeholderTextColor={COLORS.gray[400]}
                  value={formData.phone}
                  onChangeText={(value) => handleInputChange('phone', value)}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            {/* Date Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { textAlign: isRTL ? 'right' : 'left' }]}>{t('booking.date')} *</Text>
              <TouchableOpacity
                style={[styles.inputWrapper, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
                onPress={() => setShowDatePicker(true)}
              >
                <Ionicons name="calendar-outline" size={20} color={COLORS.gray[500]} style={styles.inputIcon} />
                <View style={styles.pickerInput}>
                  <Text style={[styles.pickerText, { textAlign: isRTL ? 'right' : 'left' }, !formData.date && styles.pickerPlaceholder]}>
                    {formData.date || t('booking.datePlaceholder')}
                  </Text>
                </View>
              </TouchableOpacity>
              {showDatePicker && (
                <DateTimePicker
                  value={selectedDate}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={handleDateChange}
                  minimumDate={new Date()}
                  locale={isRTL ? 'ar' : 'en'}
                />
              )}
              {Platform.OS === 'ios' && showDatePicker && (
                <View style={styles.iosPickerActions}>
                  <TouchableOpacity
                    style={styles.iosPickerButton}
                    onPress={() => setShowDatePicker(false)}
                  >
                    <Text style={styles.iosPickerButtonText}>{t('common.done') || 'Done'}</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>

            {/* Time Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { textAlign: isRTL ? 'right' : 'left' }]}>{t('booking.time')} *</Text>
              <TouchableOpacity
                style={[styles.inputWrapper, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
                onPress={() => setShowTimePicker(true)}
              >
                <Ionicons name="time-outline" size={20} color={COLORS.gray[500]} style={styles.inputIcon} />
                <View style={styles.pickerInput}>
                  <Text style={[styles.pickerText, { textAlign: isRTL ? 'right' : 'left' }, !formData.time && styles.pickerPlaceholder]}>
                    {formData.time || t('booking.timePlaceholder')}
                  </Text>
                </View>
              </TouchableOpacity>
              {showTimePicker && (
                <DateTimePicker
                  value={selectedTime}
                  mode="time"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={handleTimeChange}
                  is24Hour={true}
                  locale={isRTL ? 'ar' : 'en'}
                />
              )}
              {Platform.OS === 'ios' && showTimePicker && (
                <View style={styles.iosPickerActions}>
                  <TouchableOpacity
                    style={styles.iosPickerButton}
                    onPress={() => setShowTimePicker(false)}
                  >
                    <Text style={styles.iosPickerButtonText}>{t('common.done') || 'Done'}</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
              onPress={handleSubmit}
              disabled={isLoading}
            >
              <LinearGradient
                colors={[COLORS.secondary, COLORS.secondaryDark]}
                style={styles.submitButtonGradient}
              >
                {isLoading ? (
                  <Text style={styles.submitButtonText}>{t('booking.booking')}</Text>
                ) : (
                  <>
                    <Ionicons name="checkmark-circle" size={24} color={COLORS.white} />
                    <Text style={styles.submitButtonText}>{t('booking.bookButton')}</Text>
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  header: {
    paddingTop: SPACING[8],
    paddingBottom: SPACING[12],
    paddingHorizontal: SPACING[6],
    borderBottomLeftRadius: RADIUS['3xl'],
    borderBottomRightRadius: RADIUS['3xl'],
  },
  headerContent: {
    alignItems: 'center',
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING[4],
  },
  headerTitle: {
    fontSize: FONTS.sizes['3xl'],
    fontWeight: '900',
    color: COLORS.white,
    marginBottom: SPACING[2],
  },
  headerSubtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.gray[200],
    textAlign: 'center',
  },
  formContainer: {
    padding: SPACING[6],
    flex: 1,
  },
  inputGroup: {
    marginBottom: SPACING[6],
  },
  label: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.text.primary,
    marginBottom: SPACING[2],
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gray[50],
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.gray[200],
    paddingHorizontal: SPACING[4],
    minHeight: 56,
  },
  inputIcon: {
    marginRight: SPACING[3],
  },
  input: {
    flex: 1,
    fontSize: FONTS.sizes.md,
    color: COLORS.text.primary,
    paddingVertical: SPACING[3],
  },
  helpText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.gray[500],
    marginTop: SPACING[1],
    marginLeft: SPACING[1],
  },
  submitButton: {
    marginTop: SPACING[8],
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: COLORS.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING[4],
    paddingHorizontal: SPACING[6],
    gap: SPACING[2],
  },
  submitButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
  servicesContainer: {
    marginBottom: SPACING[6],
    padding: SPACING[4],
    backgroundColor: COLORS.gray[50],
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.gray[200],
  },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: SPACING[3],
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING[2],
    gap: SPACING[2],
  },
  serviceName: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text.primary,
    fontWeight: '600',
  },
  pickerInput: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: SPACING[3],
  },
  pickerText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text.primary,
  },
  pickerPlaceholder: {
    color: COLORS.gray[400],
  },
  iosPickerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: SPACING[2],
  },
  iosPickerButton: {
    paddingHorizontal: SPACING[4],
    paddingVertical: SPACING[2],
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
  },
  iosPickerButtonText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.white,
  },
});

export default BookingScreen;

