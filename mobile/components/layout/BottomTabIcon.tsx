import { History, Home, Plus, User } from 'lucide-react-native';

type BottomTabIconProps = {
  name: 'dashboard' | 'start' | 'history' | 'profile';
  color: string;
  focused: boolean;
  size: number;
};

export function BottomTabIcon({ name, color, focused, size }: BottomTabIconProps) {
  const strokeWidth = focused ? 2.8 : 2.2;

  if (name === 'start') {
    return <Plus color={color} size={size} strokeWidth={2.5} />;
  }

  if (name === 'history') {
    return <History color={color} size={size} strokeWidth={strokeWidth} />;
  }

  if (name === 'profile') {
    return <User color={color} size={size} strokeWidth={strokeWidth} />;
  }

  return <Home color={color} size={size} strokeWidth={strokeWidth} />;
}
