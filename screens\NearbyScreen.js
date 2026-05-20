// Nearby Screen - 附近 Tab
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import React, { useState } from 'react';
import { COLORS } from '../App';

const MOCK_NEARBY_USERS = [
  { id: '1', name: '阿花', distance: '58米', signature: '热爱生活的插画师', tags: ['运动', '读书'], avatar: '👩', online: true },
  { id: '2', name: '小王', distance: '32米', signature: '游戏达人', tags: ['游戏'], avatar: '👨', online: true },
  { id: '3', name: '阿明', distance: '85米', signature: '美食爱好者', tags: ['美食', '追剧'], avatar: '🧑', online: false },
  { id: '4', name: '小红', distance: '120米', signature: '养猫日常', tags: ['宠物', '手工'], avatar: '👩', online: true },
  { id: '5', name: '阿强', distance: '200米', signature: '程序员一枚', tags: ['游戏', '读书'], avatar: '👨‍🦱', online: false },
];

const MOCK_DYNAMICS = [
  { id: '1', name: '阿花', distance: '58米', time: '2分钟前', content: '今天天气真好，出门散步啦🌸', likes: 12, comments: 3, avatar: '👩' },
  { id: '2', name: '小王', distance: '32米', time: '5分钟前', content: '新买的游戏到了，有一起玩的嘛？', likes: 8, comments: 5, avatar: '👨' },
];

const DISTANCE_OPTIONS = ['100米', '300米', '500米', '1km', '全城'];
const FILTER_OPTIONS = [
  { label: '性别', options: ['男', '女', '不限'] },
  { label: '年龄', options: ['18-25', '26-35', '35+'] },
  { label: '在线', options: ['在线', '不限'] },
];

export default function NearbyScreen() {
  const [selectedDistance, setSelectedDistance] = useState('100米');

  const renderUserItem = ({ item }) => (
    <TouchableOpacity style={styles.userItem}>
      <Text style={styles.userAvatar}>{item.avatar}</Text>
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.userSignature} numberOfLines={1}>{item.signature}</Text>
        <View style={styles.userTags}>
          {item.tags.map((tag, i) => (
            <Text key={i} style={styles.userTag}>{tag}</Text>
          ))}
        </View>
      </View>
      <View style={styles.userActions}>
        <Text style={styles.userDistance}>{item.distance}</Text>
        <View style={styles.actionBtns}>
          <TouchableOpacity style={styles.actionBtn}><Text style={styles.actionBtnText}>打招呼</Text></TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}><Text style={styles.actionBtnText}>私聊</Text></TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ScrollView stickyHeaderIndices={[0]}>
        {/* Filter Bar */}
        <View style={styles.filterBar}>
          {/* Distance Filter */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.distanceRow}>
            {DISTANCE_OPTIONS.map(d => (
              <TouchableOpacity 
                key={d} 
                style={[styles.distanceBtn, selectedDistance === d && styles.distanceBtnActive]}
                onPress={() => setSelectedDistance(d)}
              >
                <Text style={[styles.distanceText, selectedDistance === d && styles.distanceTextActive]}>{d}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Additional Filters */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
            {FILTER_OPTIONS.map(filter => (
              <View key={filter.label} style={styles.filterGroup}>
                <Text style={styles.filterLabel}>{filter.label}: </Text>
                {filter.options.map(opt => (
                  <TouchableOpacity key={opt} style={styles.filterOption}>
                    <Text style={styles.filterOptionText}>{opt}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </ScrollView>
        </View>

        {/* User List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>附近用户</Text>
          <FlatList
            data={MOCK_NEARBY_USERS}
            renderItem={renderUserItem}
            keyExtractor={item => item.id}
            scrollEnabled={false}
          />
        </View>

        {/* Dynamic Square */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>同城动态</Text>
            <TouchableOpacity><Text style={styles.publishBtn}>+ 发布动态</Text></TouchableOpacity>
          </View>
          
          {MOCK_DYNAMICS.map(dynamic => (
            <View key={dynamic.id} style={styles.dynamicCard}>
              <View style={styles.dynamicHeader}>
                <Text style={styles.dynamicAvatar}>{dynamic.avatar}</Text>
                <View>
                  <Text style={styles.dynamicName}>{dynamic.name}</Text>
                  <Text style={styles.dynamicMeta}>{dynamic.distance} · {dynamic.time}</Text>
                </View>
              </View>
              <Text style={styles.dynamicContent}>{dynamic.content}</Text>
              <View style={styles.dynamicActions}>
                <TouchableOpacity style={styles.dynamicAction}>
                  <Text>❤️ {dynamic.likes}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.dynamicAction}>
                  <Text>💬 {dynamic.comments}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.dynamicAction}>
                  <Text>📤</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  filterBar: {
    backgroundColor: COLORS.white,
    paddingTop: 50,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  distanceRow: {
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  distanceBtn: {
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 10,
    backgroundColor: '#F5F5F5',
  },
  distanceBtnActive: {
    backgroundColor: COLORS.primary,
  },
  distanceText: {
    fontSize: 14,
    color: COLORS.text,
  },
  distanceTextActive: {
    color: COLORS.white,
  },
  filterRow: {
    paddingHorizontal: 15,
  },
  filterGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  filterLabel: {
    fontSize: 12,
    color: COLORS.gray,
  },
  filterOption: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginRight: 5,
  },
  filterOptionText: {
    fontSize: 12,
    color: COLORS.text,
  },
  section: {
    backgroundColor: COLORS.white,
    margin: 10,
    padding: 15,
    borderRadius: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 15,
  },
  publishBtn: {
    fontSize: 14,
    color: COLORS.primary,
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  userAvatar: {
    fontSize: 40,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  userSignature: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 2,
  },
  userTags: {
    flexDirection: 'row',
    marginTop: 5,
    gap: 4,
  },
  userTag: {
    fontSize: 10,
    backgroundColor: '#E0E0E0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    color: COLORS.text,
  },
  userActions: {
    alignItems: 'flex-end',
  },
  userDistance: {
    fontSize: 12,
    color: COLORS.primary,
    marginBottom: 8,
  },
  actionBtns: {
    flexDirection: 'row',
    gap: 5,
  },
  actionBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: '#F5F5F5',
  },
  actionBtnText: {
    fontSize: 10,
    color: COLORS.text,
  },
  dynamicCard: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  dynamicHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  dynamicAvatar: {
    fontSize: 32,
    marginRight: 10,
  },
  dynamicName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  dynamicMeta: {
    fontSize: 12,
    color: COLORS.gray,
  },
  dynamicContent: {
    fontSize: 14,
    color: COLORS.text,
    marginBottom: 10,
  },
  dynamicActions: {
    flexDirection: 'row',
    gap: 20,
  },
  dynamicAction: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});