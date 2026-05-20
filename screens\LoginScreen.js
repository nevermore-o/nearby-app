// Login Screen - 登录页
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import React, { useState } from 'react';
import { COLORS } from '../App';

export default function LoginScreen({ onLogin }) {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [countdown, setCountdown] = useState(0);

  const handleGetCode = () => {
    if (phone.length === 11 && countdown === 0) {
      setCountdown(60);
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev === 1) clearInterval(timer);
          return prev - 1;
        });
      }, 1000);
    }
  };

  const isValid = phone.length === 11 && code.length === 6;

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <Text style={styles.backBtn}>←</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.title}>登录</Text>
        
        {/* Phone Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="请输入手机号"
            placeholderTextColor={COLORS.gray}
            keyboardType="phone-pad"
            maxLength={11}
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        {/* Code Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.input, styles.codeInput]}
            placeholder="请输入6位验证码"
            placeholderTextColor={COLORS.gray}
            keyboardType="number-pad"
            maxLength={6}
            value={code}
            onChangeText={setCode}
          />
          <TouchableOpacity 
            style={[styles.codeBtn, countdown > 0 && styles.codeBtnDisabled]}
            onPress={handleGetCode}
            disabled={countdown > 0}
          >
            <Text style={[styles.codeBtnText, countdown > 0 && styles.codeBtnTextDisabled]}>
              {countdown > 0 ? `${countdown}s` : '获取验证码'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity 
          style={[styles.loginBtn, !isValid && styles.loginBtnDisabled]}
          onPress={onLogin}
          disabled={!isValid}
        >
          <Text style={[styles.loginBtnText, !isValid && styles.loginBtnTextDisabled]}>登录</Text>
        </TouchableOpacity>

        {/* WeChat Login */}
        <TouchableOpacity style={styles.wechatBtn}>
          <Text style={styles.wechatIcon}>💬</Text>
          <Text style={styles.wechatText}>微信登录</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>未注册？点击注册</Text>
        <Text style={styles.footerText}>登录即同意《用户协议》《隐私政策》</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    height: 90,
  },
  backBtn: {
    fontSize: 24,
    color: COLORS.text,
  },
  form: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 40,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
    paddingVertical: 15,
  },
  codeInput: {
    flex: 1,
  },
  codeBtn: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 15,
    backgroundColor: COLORS.primary,
  },
  codeBtnDisabled: {
    backgroundColor: '#E0E0E0',
  },
  codeBtnText: {
    color: COLORS.white,
    fontSize: 14,
  },
  codeBtnTextDisabled: {
    color: COLORS.gray,
  },
  loginBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  loginBtnDisabled: {
    backgroundColor: '#E0E0E0',
  },
  loginBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginBtnTextDisabled: {
    color: COLORS.gray,
  },
  wechatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    marginTop: 30,
  },
  wechatIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  wechatText: {
    fontSize: 16,
    color: COLORS.text,
  },
  footer: {
    paddingHorizontal: 30,
    paddingBottom: 40,
  },
  footerText: {
    fontSize: 12,
    color: COLORS.gray,
    textAlign: 'center',
    marginBottom: 8,
  },
});