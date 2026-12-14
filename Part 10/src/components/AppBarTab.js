import { Pressable, StyleSheet, View } from 'react-native';
import Text from './Text';
import theme from '../theme/theme';

const styles = StyleSheet.create({
  tab: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
  activeIndicator: {
    height: 3,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radii.full,
    marginTop: 4,
  },
  inactiveIndicator: {
    height: 3,
    marginTop: 4,
  },
});

const AppBarTab = ({ label, active = false, onPress, testID }) => {
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => [styles.tab, pressed && styles.pressed]}
    >
      <View>
        <Text
          color={active ? 'onDark' : undefined}
          fontSize="subheading"
          fontWeight={active ? 'bold' : 'medium'}
          style={!active ? { color: '#C9D1D9' } : undefined}
        >
          {label}
        </Text>
        <View style={active ? styles.activeIndicator : styles.inactiveIndicator} />
      </View>
    </Pressable>
  );
};

export default AppBarTab;
