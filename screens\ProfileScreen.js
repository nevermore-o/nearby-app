// Profile Screen - 我的 Tab
import { View, Text, ScrollView, TouchableOpacity, TextInput, Switch, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { COLORS } from '../App';

const SOCIAL_DATA = [
  { label: '好友', value: 128, icon: '💬' },
  { label: '粉丝', value: 256, icon: '👥' },
  { label: '社群', value: 12, icon: '👥' },
  { label: '访客', value: 89, icon: '👁️' },
];

const TRADE_ITEMS = [
  { label: '我的发布', icon: '📦', hasArrow: true },
  { label: '我的订单', icon: '📋', hasArrow: true, hasDot: true },
  { label: '买入记录', icon: '🛒', hasArrow: true },
  { label: '卖出记录', icon: '💰', hasArrow: true },
  { label: '钱包余额', icon: '💳', hasArrow: true, value: '¥1280' },
];

const PRIVACY_ITEMS = [
  { label: '关闭100米位置显示', key: 'hideDistance', defaultValue: false },
  { label: '禁止陌生人私聊', key: 'blockStranger', defaultValue: false },
  { label: '隐藏在线状态', key: 'hideOnline', defaultValue: false },
  { label: '屏蔽不良发言', key: 'blockBad', defaultValue: true },
];

export default function ProfileScreen() {
  const [privacy, setPrivacy] = useState(
    PRIVACY_ITEMS.reduce((acc, item) => ({ ...acc, [item.key]: item.defaultValue }), {})
  );

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.avatarSection}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>🧑</Text>
            </View>
            <TouchableOpacity style={styles.editAvatarBtn}>
              <Text style={styles.editAvatarText}>编辑</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.infoSection}>
            <Text style={styles.nickname}>用户昵称</Text>
            <Text style={styles.signature} numberOfLines={1}>个性签名在这里</Text>
            <View style={styles.locationToggle}>
              <Text style={styles.locationLabel}>位置可见</Text>
              <Switch 
                value={true} 
                onValueChange={() => {}}
                trackColor={{ true: COLORS.primary }}
              />
            </View>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editBtnText}>编辑资料</Text>
          </TouchableOpacity>
        </View>

        {/* Social Data Cards */}
        <View style={styles.socialCards}>
          {SOCIAL_DATA.map((item, index) => (
            <TouchableOpacity key={index} style={styles.socialCard}>
              <Text style={styles.socialValue}>{item.value}</Text>
              <Text style={styles.socialLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Trade Center */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>交易中心</Text>
          {TRADE_ITEMS.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuLabel}>{item.label}</Text>
              {item.value && <Text style={styles.menuValue}>{item.value}</Text>}
              {item.hasArrow && <Text style={styles.menuArrow}>›</Text>}
              {item.hasDot && <View style={styles.redDot} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Privacy Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>隐私安全</Text>
          {PRIVACY_ITEMS.map((item, index) => (
            <View key={index} style={styles.menuItem}>
              <Text style={styles.menuIcon}>🔒</Text>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Switch 
                value={privacy[item.key]} 
                onValueChange={(value) => setPrivacy({ ...privacy, [item.key]: value })}
                trackColor={{ true: COLORS.primary }}
              />
            </View>
          ))}
        </View>

        {/* Footer Menu */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuIcon}>📞</Text>
            <Text style={styles.menuLabel}>客服中心</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuIcon}>🚩</Text>
            <Text style={styles.menuLabel}>举报入口</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuIcon}>ℹ️</Text>
            <Text style={styles.menuLabel}>版本设置</Text>
            <Text style={styles.menuValue}>v1.0.0</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={[styles.menuIcon, styles.logoutText]}>🚪</Text>
            <Text style={[styles.menuLabel, styles.logoutText]}>退出登录</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.white,
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 15,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 40,
  },
  editAvatarBtn: {
    position: 'absolute',
    bottom: 0,
    right: -10,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  editAvatarText: {
    fontSize: 10,
    color: COLORS.white,
  },
  infoSection: {
    alignItems: 'center',
    marginBottom: 10,
  },
  nickname: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  signature: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 5,
    maxWidth: '80%',
  },
  locationToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },
  locationLabel: {
    fontSize: 12,
    color: COLORS.gray,
  },
  editBtn: {
    marginTop: 10,
  },
  editBtnText: {
    fontSize: 14,
    color: COLORS.gray,
  },
  socialCards: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    margin: 10,
    marginTop: 0,
    borderRadius: 12,
    padding: 15,
    justifyContent: 'space-around',
  },
  socialCard: {
    alignItems: 'center',
  },
  socialValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  socialLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 5,
  },
  section: {
    backgroundColor: COLORS.white,
    margin: 10,
    marginTop: 0,
    borderRadius: 12,
    padding: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 15,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
    position: 'relative',
  },
  menuIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  menuLabel: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },
  menuValue: {
    fontSize: 14,
    color: COLORS.gray,
    marginRight: 8,
  },
  menuArrow: {
    fontSize: 18,
    color: COLORS.gray,
  },
  redDot: {
    position: 'absolute',
    right: 10,
    top: '50%',
    marginTop: -4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.red,
  },
  logoutText: {
    color: COLORS.red,
  },
  bottomSpacer: {
    height: 20,
  },
});