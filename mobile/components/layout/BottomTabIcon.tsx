import { History, Home, Plus, UserRound, UsersRound } from 'lucide-react-native';

type BottomTabIconProps = {
  name: 'dashboard' | 'start' | 'squad' | 'history' | 'profile';
  color: string;
  focused: boolean;
  size: number;
};

export function BottomTabIcon({ name, color, focused, size }: BottomTabIconProps) {
  const strokeWidth = focused ? 2.8 : 2.2;

  if (name === 'start') {
    return <Plus color={color} size={size + 3} strokeWidth={strokeWidth} />;
  }

  if (name === 'squad') {
    return <UsersRound color={color} size={size} strokeWidth={strokeWidth} />;
  }

  if (name === 'history') {
    return <History color={color} size={size} strokeWidth={strokeWidth} />;
  }

  if (name === 'profile') {
    return <UserRound color={color} size={size} strokeWidth={strokeWidth} />;
  }

  return <Home color={color} size={size} strokeWidth={strokeWidth} />;
}
