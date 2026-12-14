import { StyleSheet, View } from 'react-native';
import { useField } from 'formik';
import TextInput from './TextInput';
import Text from './Text';
import theme from '../theme/theme';

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  label: {
    marginBottom: theme.spacing.xs,
  },
  errorText: {
    marginTop: theme.spacing.xs,
  },
});

const FormikTextInput = ({ name, label, ...props }) => {
  const [field, meta, helpers] = useField(name);
  const showError = Boolean(meta.touched && meta.error);

  return (
    <View style={styles.container}>
      {label ? (
        <Text fontWeight="semibold" fontSize="caption" color="textSecondary" style={styles.label}>
          {label}
        </Text>
      ) : null}
      <TextInput
        onChangeText={(value) => helpers.setValue(value)}
        onBlur={() => helpers.setTouched(true)}
        value={field.value}
        error={showError}
        {...props}
      />
      {showError ? (
        <Text color="error" fontSize="caption" style={styles.errorText}>
          {meta.error}
        </Text>
      ) : null}
    </View>
  );
};

export default FormikTextInput;
