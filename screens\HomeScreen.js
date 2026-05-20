// Home Screen - 首页 Tab
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import React, { useState } from 'react';
import { COLORS } from '../App';

// Mock data
const MOCK_MESSAGES = [
  { id: '1', name: '小明', distance: '58米', text: '有人今天去三里屯吗？', isMe: false, avatar: '👨' },
  { id: '2', name: '小红', distance: '32米', text: '附近新开了一家咖啡店☕', isMe: false, avatar: '👩' },
  { id: '3', name: '我', distance: '', text: '有人一起打篮球吗？', isMe: true, avatar: '🧑' },
  { id: '4', name: '阿强', distance: '85米', text: '周末有个读书会，有兴趣的加我', isMe: false, avatar: '👨‍🦱' },
];

const MOCK_NEARBY_USERS = [
  { id: '1', name: '阿花', distance: '58米', tags: ['运动', '读书'], avatar: '👩' },
  { id: '2', name: '小王', distance: '32米', tags: ['游戏'], avatar: '👨' },
  { id: '3', name: '阿明', distance: '85米', tags: ['美食', '追剧'], avatar: '🧑' },
];

const MOCK_ACTIVITIES = [
  { id: '1', title: '周末读书会', time: '周六 14:00', participants: 12, distance: '200米' },
  { id: '2', title: '篮球友谊赛', time: '周日 10:00', participants: 8, distance: '150米' },
];

export default function HomeScreen() {
  const [message, setMessage] = useState('');
  const [distance, setDistance] = useState('100米');

  const renderMessageItem = ({ item }) => (
    <View style={[styles.messageBubble, item.isMe ? styles.messageRight : styles.messageLeft]}>
      {!item.isMe && (
        <View style={styles.messageHeader}>
          <Text style={styles.messageAvatar}>{item.avatar}</Text>
          <View>
            <Text style={styles.messageName}>{item.name}</Text>
            <Text style={styles.messageDistance}>{item.distance}</Text>
          </View>
        </View>
      )}
      <Text style={[styles.messageText, item.isMe && styles.messageTextMe]}>{item.text}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.locationRow}>
            <Text style={styles.location}>北京·朝阳区</Text>
            <TouchableOpacity style={styles.distanceBtn}>
              <Text style={styles.distanceText}>{distance} ▼</Text>
            </TouchableOpacity>
          </View>
          
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <TextInput 
              style={styles.searchInput}
              placeholder="搜索昵称、兴趣、社群、闲置"
              placeholderTextColor={COLORS.gray}
            />
            <Text style={styles.searchIcon}>🔍</Text>
          </View>

          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconBtn}>
              <Text>🔔</Text>
              <View style={styles.redDot} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Text>⚙️</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 100米聊天室 */}
        <View style={styles.chatSection}>
          <View style={styles.chatTitleRow}>
            <Text style={styles.chatTitle}>百米同城群聊</Text>
            <View style={styles.chatActions}>
              <TouchableOpacity style={styles.anonymousBtn}>
                <Text style={styles.anonymousText}>匿名发言</Text>
              </TouchableOpacity>
              <TouchableOpacity><Text>🚩</Text></TouchableOpacity>
            </View>
          </View>

          <Text style={styles.onlineHint}>当前100米��有23人在线</Text>
          
          <FlatList
            data={MOCK_MESSAGES}
            renderItem={renderMessageItem}
            keyExtractor={item => item.id}
            style={styles.messageList}
            scrollEnabled={false}
          />
        </View>

        {/* 附近在线陌生人 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>附近在线陌生人</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {MOCK_NEARBY_USERS.map(user => (
              <TouchableOpacity key={user.id} style={styles.userCard}>
                <Text style={styles.userAvatar}>{user.avatar}</Text>
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.userDistance}>{user.distance}</Text>
                <View style={styles.userTags}>
                  {user.tags.map((tag, i) => (
                    <Text key={i} style={styles.userTag}>{tag}</Text>
                  ))}
                </View>
                <TouchableOpacity style={styles.hiBtn}>
                  <Text style={styles.hiBtnText}>打招呼</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* 热门同城活动 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>热门同城活动</Text>
          {MOCK_ACTIVITIES.map(activity => (
            <TouchableOpacity key={activity.id} style={styles.activityCard}>
              <View style={styles.activityCover}>
                <Text style={styles.activityCoverText}>📷</Text>
              </View>
              <View style={styles.activityInfo}>
                <Text style={styles.activityTitle}>{activity.title}</Text>
                <Text style={styles.activityMeta}>{activity.time} · {activity.participants}人参与</Text>
                <Text style={styles.activityDistance}>{activity.distance}</Text>
              </View>
              <TouchableOpacity style={styles.joinBtn}>
                <Text style={styles.joinBtnText}>报名</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Input */}
      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          placeholder="发送消息..."
          placeholderTextColor={COLORS.gray}
          value={message}
          onChangeText={setMessage}
        />
        <View style={styles.inputIcons}>
          <TouchableOpacity style={styles.inputIcon}>😊</TouchableOpacity>
          <TouchableOpacity style={styles.inputIcon}>🖼️</TouchableOpacity>
          <TouchableOpacity style={styles.inputIcon}>📍</TouchableOpacity>
        </View>
      </View>

      {/* Bottom Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.quickBtn}>
          <Text style={styles.quickIcon}>➕</Text>
          <Text style={styles.quickText}>建群</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.quickBtn, styles.quickBtnHighlight]}>
          <Text style={styles.quickIcon}>📦</Text>
          <Text style={[styles.quickText, styles.quickTextHighlight]}>发布</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickBtn}>
          <Text style={styles.quickIcon}>👥</Text>
          <Text style={styles.quickText}>加组</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 15,
    paddingTop: 50,
    paddingBottom: 15,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  location: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  distanceBtn: {
    backgroundColor: '#E0E0E0',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  distanceText: {
    fontSize: 14,
    color: COLORS.text,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    paddingVertical: 10,
  },
  searchIcon: {
    fontSize: 16,
  },
  headerIcons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 15,
  },
  iconBtn: {
    position: 'relative',
  },
  redDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.red,
  },
  chatSection: {
    backgroundColor: COLORS.white,
    margin: 10,
    padding: 15,
    borderRadius: 12,
  },
  chatTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  chatTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  chatActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  anonymousBtn: {
    backgroundColor: '#E0E0E0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  anonymousText: {
    fontSize: 12,
    color: COLORS.text,
  },
  onlineHint: {
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: 10,
  },
  messageList: {
    maxHeight: 200,
  },
  messageBubble: {
    marginBottom: 10,
    maxWidth: '80%',
  },
  messageLeft: {
    alignSelf: 'flex-start',
  },
  messageRight: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
    gap: 8,
  },
  messageAvatar: {
    fontSize: 24,
  },
  messageName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  messageDistance: {
    fontSize: 10,
    color: COLORS.gray,
  },
  messageText: {
    backgroundColor: '#F5F5F5',
    padding: 10,
    borderRadius: 12,
    fontSize: 14,
    color: COLORS.text,
  },
  messageTextMe: {
    backgroundColor: COLORS.primary,
    color: COLORS.white,
  },
  section: {
    backgroundColor: COLORS.white,
    margin: 10,
    marginTop: 0,
    padding: 15,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 15,
  },
  horizontalScroll: {
    flexDirection: 'row',
  },
  userCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    alignItems: 'center',
    width: 100,
  },
  userAvatar: {
    fontSize: 40,
    marginBottom: 8,
  },
  userName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  userDistance: {
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: 5,
  },
  userTags: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 8,
  },
  userTag: {
    fontSize: 10,
    backgroundColor: '#E0E0E0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    color: COLORS.text,
  },
  hiBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
  },
  hiBtnText: {
    fontSize: 12,
    color: COLORS.white,
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
  },
  activityCover: {
    width: 60,
    height: 60,
    backgroundColor: '#E0E0E0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityCoverText: {
    fontSize: 24,
  },
  activityInfo: {
    flex: 1,
    marginLeft: 12,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  activityMeta: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 2,
  },
  activityDistance: {
    fontSize: 12,
    color: COLORS.primary,
    marginTop: 2,
  },
  joinBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  joinBtnText: {
    fontSize: 12,
    color: COLORS.white,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  input: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    fontSize: 14,
    color: COLORS.text,
  },
  inputIcons: {
    flexDirection: 'row',
    marginLeft: 10,
    gap: 10,
  },
  inputIcon: {
    fontSize: 20,
  },
  quickActions: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    justifyContent: 'space-around',
  },
  quickBtn: {
    alignItems: 'center',
    flex: 1,
  },
  quickBtnHighlight: {
    backgroundColor: '#FFF3E0',
    marginHorizontal: -10,
    paddingVertical: 8,
    borderRadius: 12,
  },
  quickIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  quickText: {
    fontSize: 12,
    color: COLORS.text,
  },
  quickTextHighlight: {
    color: COLORS.secondary,
    fontWeight: 'bold',
  },
});