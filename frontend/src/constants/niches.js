// ============================================
// constants/niches.js
// ============================================
import { Heart, Home, Laptop, Car, Plane, Coins, Baby, Coffee, Activity, BookOpen, Sun, Sparkles } from 'lucide-react';

export const NICHES = [
  { id: 'n1',  name: 'ลดน้ำหนัก/หุ่นดี', query: 'ลดน้ำหนัก ออกกำลังกาย', icon: Activity, color: '#FF2D55' },
  { id: 'n2',  name: 'จัดโต๊ะคอม',      query: 'จัดโต๊ะคอม',            icon: Laptop,   color: '#0A84FF' },
  { id: 'n3',  name: 'การเงิน/ลงทุน',    query: 'สอนลงทุน การเงินส่วนบุคคล',icon: Coins,    color: '#FFD60A' },
  { id: 'n4',  name: 'พ่อแม่มือใหม่',    query: 'แม่และเด็ก 육아',        icon: Baby,     color: '#BF5AF2' },
  { id: 'n5',  name: 'รถยนต์ EV',      query: 'รีวิวรถ EV',            icon: Car,      color: '#30D158' },
  { id: 'n6',  name: 'สุขภาพจิต/ฮีลใจ',  query: 'ฮีลใจ จิตวิทยา',        icon: Heart,    color: '#FF9F0A' },
  { id: 'n7',  name: 'จัดบ้าน/มินิมอล',  query: 'จัดบ้าน มินิมอล',       icon: Home,     color: '#64D2FF' },
  { id: 'n8',  name: 'เที่ยวต่างประเทศ', query: 'vlog เที่ยวต่างประเทศ',   icon: Plane,    color: '#FF6B00' },
  { id: 'n9',  name: 'ทาสแมว/หมา',     query: 'หมาแมว น่ารัก',         icon: Sun,      color: '#FFD60A' },
  { id: 'n10', name: 'พัฒนาตัวเอง',    query: 'พัฒนาตัวเอง motivation',icon: BookOpen, color: '#30D158' },
  { id: 'n11', name: 'บิวตี้/แต่งหน้า',   query: 'สอนแต่งหน้า สกินแคร์',   icon: Sparkles, color: '#FF2D55' },
  { id: 'n12', name: 'คาเฟ่/รีวิวร้าน',   query: 'รีวิวคาเฟ่',            icon: Coffee,   color: '#BF5AF2' },
];
