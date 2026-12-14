import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';
import { useNavigation } from '@react-navigation/native';
import FormikTextInput from '../components/FormikTextInput';
import Button from '../components/Button';
import Text from '../components/Text';
import useCreateUser from '../hooks/useCreateUser';
import useSignIn from '../hooks/useSignIn';
import theme from '../theme/theme';

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: theme.colors.mainBackground,
  },
  scrollContent: {
    padding: theme.spacing.lg,
  },
  card: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.radii.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  title: {
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    marginBottom: theme.spacing.lg,
  },
  errorBanner: {
    backgroundColor: theme.colors.errorBackground,
    borderWidth: 1,
    borderColor: theme.colors.error,
    borderRadius: theme.radii.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  submitButton: {
    marginTop: theme.spacing.sm,
  },
});

const validationSchema = yup.object().shape({
  username: yup
    .string()
    .min(5, 'Username must be at least 5 characters')
    .max(30, 'Username must be at most 30 characters')
    .required('Username is required'),
  password: yup
    .string()
    .min(5, 'Password must be at least 5 characters')
    .max(50, 'Password must be at most 50 characters')
    .required('Password is required'),
  passwordConfirm: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Password confirmation is required'),
});

const initialValues = {
  username: '',
  password: '',
  passwordConfirm: '',
};

export const SignUpContainer = ({
  onSubmit,
  loading = false,
  errorMessage = '',
}) => {
  return (
    <KeyboardAvoidingView
      style={styles.wrapper}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text fontSize="heading" fontWeight="bold" style={styles.title}>
            Sign up
          </Text>
          <Text color="textSecondary" style={styles.subtitle}>
            Create an account to review open-source repositories.
          </Text>

          {errorMessage ? (
            <View style={styles.errorBanner}>
              <Text color="error" fontWeight="medium">
                {errorMessage}
              </Text>
            </View>
          ) : null}

          <Formik
            initialValues={initialValues}
            onSubmit={onSubmit}
            validationSchema={validationSchema}
          >
            {({ handleSubmit }) => (
              <View>
                <FormikTextInput
                  name="username"
                  label="Username"
                  placeholder="Username (5–30 characters)"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <FormikTextInput
                  name="password"
                  label="Password"
                  placeholder="Password (5–50 characters)"
                  secureTextEntry
                  autoCapitalize="none"
                />
                <FormikTextInput
                  name="passwordConfirm"
                  label="Password confirmation"
                  placeholder="Re-enter your password"
                  secureTextEntry
                  autoCapitalize="none"
                />
                <Button
                  label="Sign up"
                  onPress={handleSubmit}
                  loading={loading}
                  style={styles.submitButton}
                />
              </View>
            )}
          </Formik>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const SignUpScreen = () => {
  const [createUser, { loading: creating }] = useCreateUser();
  const [signIn, { loading: signingIn }] = useSignIn();
  const [errorMessage, setErrorMessage] = useState('');
  const navigation = useNavigation();

  const onSubmit = async ({ username, password }) => {
    setErrorMessage('');
    try {
      await createUser({ username, password });
      await signIn({ username, password });
      navigation.navigate('Repositories');
    } catch (error) {
      setErrorMessage(
        error?.message || 'Could not create account. Please try another username.'
      );
    }
  };

  return (
    <SignUpContainer
      onSubmit={onSubmit}
      loading={creating || signingIn}
      errorMessage={errorMessage}
    />
  );
};

export default SignUpScreen;
