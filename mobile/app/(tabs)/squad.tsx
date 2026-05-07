import { UsersRound } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { AppCard } from '@/components/common/AppCard';
import { EmptyState } from '@/components/common/EmptyState';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { Header } from '@/components/layout/Header';
import { GroupCard } from '@/components/squad/GroupCard';
import { GroupFeedItem } from '@/components/squad/GroupFeedItem';
import { palette, radius, spacing, typefaces } from '@/src/theme';

type LocalGroup = {
  id: string;
  name: string;
  weeklyGoal: number;
  inviteCode: string;
};

export default function SquadScreen() {
  const [groups, setGroups] = useState<LocalGroup[]>([]);
  const [groupName, setGroupName] = useState('');
  const [weeklyGoal, setWeeklyGoal] = useState('4');
  const [inviteCode, setInviteCode] = useState('');

  function createGroup() {
    if (!groupName.trim()) {
      Alert.alert('Name your squad', 'Example: Iron Republic Crew.');
      return;
    }

    const nextGroup = {
      id: `${Date.now()}`,
      name: groupName.trim(),
      weeklyGoal: Number(weeklyGoal) || 4,
      inviteCode: Math.random().toString(36).slice(2, 8).toUpperCase(),
    };
    setGroups((items) => [nextGroup, ...items]);
    setGroupName('');
    Alert.alert('Squad created', `Invite code: ${nextGroup.inviteCode}`);
  }

  function joinGroup() {
    if (!inviteCode.trim()) {
      Alert.alert('Add an invite code', 'Your friend can share this from their squad.');
      return;
    }

    Alert.alert('Join squad placeholder', 'Supabase group lookup is ready for V1.5 once invite-code RPC is added.');
    setInviteCode('');
  }

  return (
    <ScreenContainer>
      <Header eyebrow="Private Squads" title="Show up together" subtitle="No global feed. Just small accountability circles." />

      {groups.length === 0 ? (
        <EmptyState
          icon={<UsersRound color={palette.orange} size={24} />}
          title="Create or join a squad"
          description="Private gym squads will let friends share workout cards, react, and keep weekly goals honest."
        />
      ) : (
        groups.map((group) => (
          <View key={group.id} style={styles.groupWrap}>
            <GroupCard name={group.name} weeklyGoal={group.weeklyGoal} members={1} />
            <Text style={styles.invite}>Invite code: {group.inviteCode}</Text>
          </View>
        ))
      )}

      <AppCard style={styles.form}>
        <Text style={styles.cardTitle}>Create Squad</Text>
        <TextInput placeholder="Group name" placeholderTextColor={palette.dim} style={styles.input} value={groupName} onChangeText={setGroupName} />
        <TextInput keyboardType="numeric" placeholder="Weekly goal" placeholderTextColor={palette.dim} style={styles.input} value={weeklyGoal} onChangeText={setWeeklyGoal} />
        <AppButton title="Create Squad" onPress={createGroup} />
      </AppCard>

      <AppCard style={styles.form}>
        <Text style={styles.cardTitle}>Join Squad</Text>
        <TextInput autoCapitalize="characters" placeholder="Invite code" placeholderTextColor={palette.dim} style={styles.input} value={inviteCode} onChangeText={setInviteCode} />
        <AppButton title="Join Squad" variant="secondary" onPress={joinGroup} />
      </AppCard>

      <GroupFeedItem name="LiftMap Bot" caption="When your squad starts posting cards, they will appear here with simple reactions: fire, strong, showed up." />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  groupWrap: {
    gap: 8,
  },
  invite: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '900',
    paddingHorizontal: 4,
  },
  form: {
    gap: spacing.md,
  },
  cardTitle: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 20,
    fontWeight: '900',
  },
  input: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 15,
    minHeight: 54,
    paddingHorizontal: 14,
  },
});
