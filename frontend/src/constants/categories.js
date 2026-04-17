// ============================================
// constants/categories.js
// ============================================
import { TrendingUp, Music, Gamepad2, Newspaper, Clapperboard, GraduationCap, Dumbbell, ChefHat } from 'lucide-react';

export const CATEGORIES = [
  { id: 'all',           name: 'มาแรง',      icon: TrendingUp,   ytId: '',   color: '#FF2D55' },
  { id: 'music',         name: 'เพลง',        icon: Music,        ytId: '10', color: '#BF5AF2' },
  { id: 'gaming',        name: 'เกมมิ่ง',     icon: Gamepad2,     ytId: '20', color: '#30D158' },
  { id: 'news',          name: 'ข่าว',        icon: Newspaper,    ytId: '25', color: '#0A84FF' },
  { id: 'entertainment', name: 'บันเทิง',     icon: Clapperboard, ytId: '24', color: '#FF9F0A' },
  { id: 'education',     name: 'การศึกษา',    icon: GraduationCap,ytId: '27', color: '#64D2FF' },
  { id: 'sport',         name: 'กีฬา',        icon: Dumbbell,     ytId: '17', color: '#FF6B00' },
  { id: 'food',          name: 'อาหาร',       icon: ChefHat,      ytId: '26', color: '#FFD60A' },
];
