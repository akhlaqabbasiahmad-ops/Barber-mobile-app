import React from 'react';
import { TouchableOpacity, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLanguage } from '../../contexts/LanguageContext';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';

const LanguageSwitcher: React.FC = () => {
  const { language, changeLanguage } = useLanguage();

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'ar' : 'en';
    changeLanguage(newLang);
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={toggleLanguage}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={['#D4AF37', '#B8941F']}
        style={styles.gradient}
      >
        <Ionicons 
          name="language" 
          size={18} 
          color={COLORS.white} 
        />
        <Text style={styles.text}>
          {language === 'en' ? 'EN' : 'AR'}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    zIndex: 102,
    elevation: 102,
  },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING[2],
    paddingVertical: SPACING[1],
    gap: SPACING[1],
  },
  text: {
    color: COLORS.white,
    fontSize: FONTS.sizes.sm,
    fontWeight: '700',
  },
});

export default LanguageSwitcher;

