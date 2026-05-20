// Register Screen - 注册完善页
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { COLORS } from '../App';

const INTERESTS = ['运动', '美食', '游戏', '读书', '穿搭', '手工', '追剧', '宠物'];

const BIRTH_YEARS = Array.from({ length: 50 }, (_, i) => 2026 - i - 18);

export default function RegisterScreen({ onComplete }) {
  const [nickname, setNickname] = useState('');
  const [gender, setGender] = useState('保密');
  const [birthYear, setBirthYear] = useState('2000');
  const [city, setCity] = useState('北京市');
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [locationVisible, setLocationVisible] = useState(true);

  const toggleInterest = (interest) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else if (selectedInterests.length < 5) {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.backBtn}>←</Text>
        <Text style={styles.title}>完善个人资料</Text>
      </View>

      <View style={styles.form}>
        {/* Nickname */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>昵称</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="请输入昵称，不超过8个字"
              placeholderTextColor={COLORS.gray}
              maxLength={8}
              value={nickname}
              onChangeText={setNickname}
            />
          </View>
        </View>

        {/* Gender */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>性别</Text>
          <View style={styles.optionRow}>
            {['男', '女', '保密'].map(g => (
              <TouchableOpacity
                key={g}
                style={[styles.optionBtn, gender === g && styles.optionBtnActive]}
                onPress={() => setGender(g)}
              >
                <Text style={[styles.optionText, gender === g && styles.optionTextActive]}>{g}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Birth Year */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>出生年月</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="选择年份"
              placeholderTextColor={COLORS.gray}
              value={birthYear}
              onChangeText={setBirthYear}
            />
          </View>
        </View>

        {/* City */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>常驻城市</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="自动获取定位"
              placeholderTextColor={COLORS.gray}
              value={city}
              onChangeText={setCity}
            />
          </View>
        </View>

        {/* Interests */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>兴趣标签 (3-5个)</Text>
          <View style={styles.interestGrid}>
            {INTERESTS.map(interest => (
              <TouchableOpacity
                key={interest}
                style={[
                  styles.interestBtn,
                  selectedInterests.includes(interest) && styles.interestBtnActive
                ]}
                onPress={() => toggleInterest(interest)}
              >
                <Text style={[
                  styles.interestText,
                  selectedInterests.includes(interest) && styles.interestTextActive
                ]}>
                  {interest}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Location Setting */}
        <View style={styles.inputGroup}>
          <View style={styles.switchRow}>
            <Text style={styles.label}>位置设置</Text>
            <View style={styles.switchContainer}>
              <Text style={styles.switchLabel}>100米位置可见</Text>
              <TouchableOpacity 
                style={[styles.switch, locationVisible && styles.switchActive]}
                onPress={() => setLocationVisible(!locationVisible)}
              >
                <View style={[styles.switchDot, locationVisible && styles.switchDotActive]} />
              </TouchableOpacity>
            </View>
          </View>
          <Text style={styles.hint}>开启后可加入百米聊天室、查看附近社群</Text>
        </View>

        {/* Submit Button */}
        <TouchableOpacity 
          style={[styles.submitBtn, !nickname && styles.submitBtnDisabled]}
          onPress={onComplete}
          disabled={!nickname}
        >
          <Text style={[styles.submitBtnText, !nickname && styles.submitBtnTextDisabled]}>进入首页</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backBtn: {
    fontSize: 24,
    color: COLORS.text,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginRight: 30,
  },
  form: {
    paddingHorizontal: 20,
  },
  inputGroup: {
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    color: COLORS.text,
    marginBottom: 10,
  },
  inputContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  input: {
    fontSize: 16,
    color: COLORS.text,
    paddingVertical: 10,
  },
  optionRow: {
    flexDirection: 'row',
    gap: 15,
  },
  optionBtn: {
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
  },
  optionBtnActive: {
    backgroundColor: COLORS.primary,
  },
  optionText: {
    fontSize: 14,
    color: COLORS.text,
  },
  optionTextActive: {
    color: COLORS.white,
  },
  interestGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  interestBtn: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    backgroundColor: '#F5F5F5',
  },
  interestBtnActive: {
    backgroundColor: COLORS.primary,
  },
  interestText: {
    fontSize: 14,
    color: COLORS.text,
  },
  interestTextActive: {
    color: COLORS.white,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  switchLabel: {
    fontSize: 14,
    color: COLORS.text,
  },
  switch: {
    width: 44,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  switchActive: {
    backgroundColor: COLORS.primary,
  },
  switchDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.white,
  },
  switchDotActive: {
    alignSelf: 'flex-end',
  },
  hint: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 8,
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  submitBtnDisabled: {
    backgroundColor: '#E0E0E0',
  },
  submitBtnText: {
    fontSize: 16,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  submitBtnTextDisabled: {
    color: COLORS.gray,
  },
});