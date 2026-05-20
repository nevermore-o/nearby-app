// Trade Screen - 易物 Tab
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, FlatList } from 'react-native';
import React, { useState } from 'react';
import { COLORS } from '../App';

const MOCK_ITEMS = [
  { id: '1', name: 'iPhone 13', price: '¥2800', condition: '九成新', mode: '纯售卖', distance: '46米', image: '📱' },
  { id: '2', name: 'Switch游戏机', price: '¥1500', condition: '八成新', mode: '以物易物', distance: '80米', image: '🎮' },
  { id: '3', name: '电动滑板车', price: '¥800', condition: '九成新', mode: '纯售卖', distance: '120米', image: '🛴' },
  { id: '4', name: '空气净化器', price: '¥500', condition: '全新', mode: '纯售卖', distance: '200米', image: '💨' },
  { id: '5', name: '蓝牙耳机', price: '¥200', condition: '九成新', mode: '以物易物', distance: '50米', image: '🎧' },
];

export default function TradeScreen() {
  const [category, setCategory] = useState('全部');
  const [sortBy, setSortBy] = useState('distance');

  const categories = ['全部', '闲置好物', '同城互换', '二手售卖', '同城服务'];
  const sortOptions = [
    { key: 'distance', label: '距离优先' },
    { key: 'price_low', label: '价格从低到高' },
    { key: 'price_high', label: '价格从高到低' },
    { key: 'latest', label: '最新发布' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView stickyHeaderIndices={[0]}>
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.categoryBtn}>
              <Text style={styles.categoryText}>{category} ▼</Text>
            </TouchableOpacity>
            <View style={styles.searchBox}>
              <TextInput 
                style={styles.searchInput}
                placeholder="搜索闲置物品、服务"
                placeholderTextColor={COLORS.gray}
              />
              <Text style={styles.searchIcon}>🔍</Text>
            </View>
            <TouchableOpacity style={styles.orderBtn}>
              <Text>📋</Text>
              <View style={styles.redDot} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Filters */}
        <View style={styles.filters}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity style={styles.filterChip}><Text style={styles.filterText}>品类</Text></TouchableOpacity>
            <TouchableOpacity style={styles.filterChip}><Text style={styles.filterText}>价格</Text></TouchableOpacity>
            <TouchableOpacity style={styles.filterChip}><Text style={styles.filterText}>交易方式</Text></TouchableOpacity>
            <TouchableOpacity style={styles.filterChip}><Text style={styles.filterText}>成色</Text></TouchableOpacity>
          </ScrollView>
          <View style={styles.sortRow}>
            <Text style={styles.sortLabel}>排序:</Text>
            {sortOptions.map(opt => (
              <TouchableOpacity 
                key={opt.key}
                style={[styles.sortOption, sortBy === opt.key && styles.sortOptionActive]}
                onPress={() => setSortBy(opt.key)}
              >
                <Text style={[styles.sortText, sortBy === opt.key && styles.sortTextActive]}>{opt.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Item List */}
        <View style={styles.itemList}>
          {MOCK_ITEMS.map(item => (
            <TouchableOpacity key={item.id} style={styles.itemCard}>
              <View style={styles.itemImage}>
                <Text style={styles.itemImageText}>{item.image}</Text>
              </View>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                <View style={styles.itemMeta}>
                  <Text style={styles.itemCondition}>{item.condition}</Text>
                  <Text style={styles.itemMode}>{item.mode}</Text>
                </View>
                <Text style={styles.itemPrice}>{item.price}</Text>
              </View>
              <View style={styles.itemActions}>
                <Text style={styles.itemDistance}>{item.distance}</Text>
                <TouchableOpacity style={styles.contactBtn}>
                  <Text style={styles.contactBtnText}>联系</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Publish Button */}
      <TouchableOpacity style={styles.publishBtn}>
        <Text style={styles.publishBtnText}>+ 发布物品</Text>
      </TouchableOpacity>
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
    alignItems: 'center',
    gap: 10,
  },
  categoryBtn: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 15,
  },
  categoryText: {
    fontSize: 14,
    color: COLORS.text,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    paddingVertical: 8,
  },
  searchIcon: {
    fontSize: 16,
  },
  orderBtn: {
    position: 'relative',
    padding: 5,
  },
  redDot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.red,
  },
  filters: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 15,
    paddingBottom: 10,
  },
  filterChip: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
  },
  filterText: {
    fontSize: 12,
    color: COLORS.text,
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    flexWrap: 'wrap',
  },
  sortLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginRight: 8,
  },
  sortOption: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 5,
    borderRadius: 8,
  },
  sortOptionActive: {
    backgroundColor: COLORS.primary,
  },
  sortText: {
    fontSize: 12,
    color: COLORS.gray,
  },
  sortTextActive: {
    color: COLORS.white,
  },
  itemList: {
    padding: 10,
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  itemImage: {
    width: 80,
    height: 80,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemImageText: {
    fontSize: 32,
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  itemMeta: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  itemCondition: {
    fontSize: 12,
    color: COLORS.gray,
  },
  itemMode: {
    fontSize: 12,
    color: COLORS.secondary,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.secondary,
    marginTop: 5,
  },
  itemActions: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  itemDistance: {
    fontSize: 12,
    color: COLORS.primary,
  },
  contactBtn: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  contactBtnText: {
    fontSize: 12,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  publishBtn: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: COLORS.secondary,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  publishBtnText: {
    fontSize: 16,
    color: COLORS.white,
    fontWeight: 'bold',
  },
});