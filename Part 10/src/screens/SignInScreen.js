import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';
import { useNavigation } from '@react-navigation/native';
import FormikTextInput from '../components/FormikTextInput';
import Button from '../components/Button';
import Text from '../components/Text';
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
  footerAction: {
    marginTop: theme.spacing.md,
  },
});

const validationSchema = yup.object().shape({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required'),
});

const initialValues = {
  username: '',
  password: '',
};

export const SignInContainer = ({
  onSubmit,
  loading = false,
  errorMessage = '',
  onNavigateSignUp,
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
            Sign in
          </Text>
          <Text color="textSecondary" style={styles.subtitle}>
            Sign in to rate repositories and manage your reviews.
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
                  placeholder="Enter your username"
                  autoCapitalize="none"
                  autoCorrect={false}
                  testID="usernameField"
                />
                <FormikTextInput
                  name="password"
                  label="Password"
                  placeholder="Enter your password"
                  secureTextEntry
                  autoCapitalize="none"
                  testID="passwordField"
                />
                <Button
                  label="Sign in"
                  onPress={handleSubmit}
                  loading={loading}
                  style={styles.submitButton}
                  testID="signInSubmitButton"
                />
              </View>
            )}
          </Formik>

          {onNavigateSignUp ? (
            <Button
              label="Create a new account"
              variant="secondary"
              onPress={onNavigateSignUp}
              style={styles.footerAction}
            />
          ) : null}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const SignInScreen = () => {
  const [signIn, { loading }] = useSignIn();
  const [errorMessage, setErrorMessage] = useState('');
  const navigation = useNavigation();

  const onSubmit = async (values) => {
    setErrorMessage('');
    try {
      await signIn(values);
      navigation.navigate('Repositories');
    } catch (error) {
      setErrorMessage(
        error?.message || 'Sign in failed. Please check your credentials.'
      );
    }
  };

  return (
    <SignInContainer
      onSubmit={onSubmit}
      loading={loading}
      errorMessage={errorMessage}
      onNavigateSignUp={() => navigation.navigate('SignUp')}
    />
  );
};

export default SignInScreen;
