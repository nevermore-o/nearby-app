// Community Screen - 社群 Tab
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, FlatList } from 'react-native';
import React, { useState } from 'react';
import { COLORS } from '../App';

const MOCK_GROUPS = [
  { id: '1', name: '篮球爱好者', members: 28, distance: '75米', tags: ['运动'], avatar: '🏀' },
  { id: '2', name: '读书会', members: 45, distance: '150米', tags: ['读书'], avatar: '📚' },
  { id: '3', name: '美食探索', members: 32, distance: '200米', tags: ['美食'], avatar: '🍜' },
  { id: '4', name: '游戏开黑', members: 18, distance: '50米', tags: ['游戏'], avatar: '🎮' },
];

const MY_GROUPS = [
  { id: '1', name: '篮球爱好者', members: 28, lastMsg: '小明：周末一起打球', unread: 3, avatar: '🏀' },
  { id: '2', name: '读书会', members: 45, lastMsg: '今天分享《活着》', unread: 0, avatar: '📚' },
];

export default function CommunityScreen() {
  const [category, setCategory] = useState('全部');
  const [activeTab, setActiveTab] = useState('已加入');
  const [showCreate, setShowCreate] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [groupIntro, setGroupIntro] = useState('');

  const categories = ['全部', '运动', '美食', '游戏', '读书'];

  return (
    <View style={styles.container}>
      <ScrollView stickyHeaderIndices={[0]}>
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.categoryBtn}>
              <Text style={styles.categoryText}>{category} ▼</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.createGroupBtn}
              onPress={() => setShowCreate(!showCreate)}
            >
              <Text style={styles.createGroupText}>+ 创建兴趣小组</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Create Form (Collapsible) */}
        {showCreate && (
          <View style={styles.createForm}>
            <Text style={styles.createTitle}>创建属于你的兴趣小组</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="请输入社群名称，不超过10个字"
                placeholderTextColor={COLORS.gray}
                value={groupName}
                onChangeText={setGroupName}
              />
            </View>
            <View style={styles.inputContainer}>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="简单介绍社群，不超过50字"
                placeholderTextColor={COLORS.gray}
                value={groupIntro}
                onChangeText={setGroupIntro}
                multiline
              />
            </View>
            <TouchableOpacity style={styles.submitBtn}>
              <Text style={styles.submitBtnText}>创建社群</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* 百米兴趣社区 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>百米兴趣社区</Text>
            <Text style={styles.sectionHint}>展示100米内公开社群</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {MOCK_GROUPS.map(group => (
              <TouchableOpacity key={group.id} style={styles.groupCard}>
                <Text style={styles.groupAvatar}>{group.avatar}</Text>
                <Text style={styles.groupName}>{group.name}</Text>
                <Text style={styles.groupMeta}>{group.members}人 · {group.distance}</Text>
                <View style={styles.groupTags}>
                  {group.tags.map((tag, i) => (
                    <Text key={i} style={styles.groupTag}>{tag}</Text>
                  ))}
                </View>
                <TouchableOpacity style={styles.joinBtn}>
                  <Text style={styles.joinBtnText}>加入</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* My Groups */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>我的社群</Text>
            <TouchableOpacity><Text style={styles.manageBtn}>管理</Text></TouchableOpacity>
          </View>
          
          {/* Tab Switcher */}
          <View style={styles.tabSwitcher}>
            <TouchableOpacity 
              style={[styles.tab, activeTab === '已加入' && styles.tabActive]}
              onPress={() => setActiveTab('已加入')}
            >
              <Text style={[styles.tabText, activeTab === '已加入' && styles.tabTextActive]}>已加入社群</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.tab, activeTab === '我创建' && styles.tabActive]}
              onPress={() => setActiveTab('我创建')}
            >
              <Text style={[styles.tabText, activeTab === '我创建' && styles.tabTextActive]}>我创建的</Text>
            </TouchableOpacity>
          </View>

          {MY_GROUPS.map(group => (
            <TouchableOpacity key={group.id} style={styles.myGroupItem}>
              <Text style={styles.myGroupAvatar}>{group.avatar}</Text>
              <View style={styles.myGroupInfo}>
                <Text style={styles.myGroupName}>{group.name}</Text>
                <Text style={styles.myGroupMeta}>{group.members}人</Text>
                <Text style={styles.lastMsg} numberOfLines={1}>{group.lastMsg}</Text>
              </View>
              <View style={styles.myGroupActions}>
                {group.unread > 0 && (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{group.unread}</Text>
                  </View>
                )}
                <TouchableOpacity style={styles.enterBtn}>
                  <Text style={styles.enterBtnText}>进入</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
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
  header: {
    backgroundColor: COLORS.white,
    paddingTop: 50,
    paddingBottom: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBtn: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  categoryText: {
    fontSize: 14,
    color: COLORS.text,
  },
  createGroupBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  createGroupText: {
    fontSize: 14,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  createForm: {
    backgroundColor: COLORS.white,
    margin: 10,
    padding: 15,
    borderRadius: 12,
  },
  createTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 15,
  },
  inputContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    marginBottom: 15,
  },
  input: {
    fontSize: 14,
    color: COLORS.text,
    paddingVertical: 10,
  },
  textArea: {
    height: 60,
    textAlignVertical: 'top',
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 10,
  },
  submitBtnText: {
    fontSize: 16,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  section: {
    backgroundColor: COLORS.white,
    margin: 10,
    marginTop: 0,
    padding: 15,
    borderRadius: 12,
  },
  sectionHeader: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  sectionHint: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 2,
  },
  manageBtn: {
    fontSize: 14,
    color: COLORS.primary,
  },
  groupCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    alignItems: 'center',
    width: 110,
  },
  groupAvatar: {
    fontSize: 36,
    marginBottom: 8,
  },
  groupName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
  },
  groupMeta: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 2,
  },
  groupTags: {
    flexDirection: 'row',
    marginVertical: 5,
  },
  groupTag: {
    fontSize: 10,
    backgroundColor: '#E0E0E0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginHorizontal: 2,
  },
  joinBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
    marginTop: 5,
  },
  joinBtnText: {
    fontSize: 12,
    color: COLORS.white,
  },
  tabSwitcher: {
    flexDirection: 'row',
    marginBottom: 15,
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    padding: 3,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 18,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: COLORS.white,
  },
  tabText: {
    fontSize: 14,
    color: COLORS.gray,
  },
  tabTextActive: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  myGroupItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  myGroupAvatar: {
    fontSize: 36,
    marginRight: 12,
  },
  myGroupInfo: {
    flex: 1,
  },
  myGroupName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  myGroupMeta: {
    fontSize: 12,
    color: COLORS.gray,
  },
  lastMsg: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 2,
  },
  myGroupActions: {
    alignItems: 'flex-end',
  },
  unreadBadge: {
    backgroundColor: COLORS.red,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  unreadText: {
    fontSize: 12,
    color: COLORS.white,
  },
  enterBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 15,
  },
  enterBtnText: {
    fontSize: 12,
    color: COLORS.white,
  },
});