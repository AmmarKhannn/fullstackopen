import { Pressable, StyleSheet, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import TextInput from './TextInput';
import Text from './Text';
import theme from '../theme/theme';

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
    backgroundColor: theme.colors.mainBackground,
  },
  searchWrapper: {
    position: 'relative',
    justifyContent: 'center',
    marginBottom: theme.spacing.sm,
  },
  searchInput: {
    paddingRight: 64,
    paddingVertical: 10,
    fontSize: theme.fontSizes.body,
  },
  clearButton: {
    position: 'absolute',
    right: 10,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
  },
  pickerWrapper: {
    backgroundColor: theme.colors.cardBackground,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.md,
    overflow: 'hidden',
  },
  picker: {
    color: theme.colors.textPrimary,
  },
});

export const ORDER_OPTIONS = [
  { label: 'Latest repositories', value: 'latest' },
  { label: 'Highest rated repositories', value: 'highestRated' },
  { label: 'Lowest rated repositories', value: 'lowestRated' },
];

const RepositoryListHeader = ({
  searchKeyword,
  onSearchChange,
  selectedOrder,
  onOrderChange,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.searchWrapper}>
        <TextInput
          testID="repositorySearchInput"
          value={searchKeyword}
          onChangeText={onSearchChange}
          placeholder="Search repositories by name or keyword..."
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          style={styles.searchInput}
        />
        {searchKeyword ? (
          <Pressable
            onPress={() => onSearchChange('')}
            style={styles.clearButton}
            accessibilityRole="button"
            accessibilityLabel="Clear search"
          >
            <Text color="primary" fontWeight="semibold" fontSize="caption">
              Clear
            </Text>
          </Pressable>
        ) : null}
      </View>

      <View style={styles.pickerWrapper}>
        <Picker
          testID="repositorySortPicker"
          selectedValue={selectedOrder}
          onValueChange={onOrderChange}
          style={styles.picker}
        >
          {ORDER_OPTIONS.map((option) => (
            <Picker.Item
              key={option.value}
              label={option.label}
              value={option.value}
            />
          ))}
        </Picker>
      </View>
    </View>
  );
};

export default RepositoryListHeader;
