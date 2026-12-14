import { StyleSheet, View } from 'react-native';
import theme from '../theme/theme';

const styles = StyleSheet.create({
  separator: {
    height: theme.spacing.sm,
    backgroundColor: theme.colors.mainBackground,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

export default ItemSeparator;
