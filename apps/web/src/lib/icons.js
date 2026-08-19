import {
  ShoppingBasket, Baby, Pill, Heart, HeartHandshake, Package,
  Stethoscope, Users, Home, Utensils, Shirt, BookOpen,
  Crown, Megaphone, ShieldCheck, Handshake, ClipboardList,
} from 'lucide-react';

export const ICON_MAP = {
  ShoppingBasket, Baby, Pill, Heart, HeartHandshake, Package,
  Stethoscope, Users, Home, Utensils, Shirt, BookOpen,
  Crown, Megaphone, ShieldCheck, Handshake, ClipboardList,
};

export function getIcon(name) {
  return ICON_MAP[name] || Heart;
}
