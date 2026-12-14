import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';
import { useNavigation } from '@react-navigation/native';
import FormikTextInput from '../components/FormikTextInput';
import Button from '../components/Button';
import Text from '../components/Text';
import useCreateReview from '../hooks/useCreateReview';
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
  ownerName: yup.string().required('Repository owner name is required'),
  repositoryName: yup.string().required('Repository name is required'),
  rating: yup
    .number()
    .typeError('Rating must be a number between 0 and 100')
    .integer('Rating must be an integer')
    .min(0, 'Rating must be between 0 and 100')
    .max(100, 'Rating must be between 0 and 100')
    .required('Rating is required'),
  text: yup.string(),
});

const initialValues = {
  ownerName: '',
  repositoryName: '',
  rating: '',
  text: '',
};

export const CreateReviewContainer = ({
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
            Create a review
          </Text>
          <Text color="textSecondary" style={styles.subtitle}>
            Share a rating (0–100) and feedback for a GitHub repository.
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
                  name="ownerName"
                  label="Repository owner name"
                  placeholder="e.g. jaredpalmer"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <FormikTextInput
                  name="repositoryName"
                  label="Repository name"
                  placeholder="e.g. formik"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <FormikTextInput
                  name="rating"
                  label="Rating between 0 and 100"
                  placeholder="e.g. 92"
                  keyboardType="numeric"
                />
                <FormikTextInput
                  name="text"
                  label="Review (optional)"
                  placeholder="Write your thoughts on this repository..."
                  multiline
                />
                <Button
                  label="Create a review"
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

const CreateReviewScreen = () => {
  const [createReview, { loading }] = useCreateReview();
  const [errorMessage, setErrorMessage] = useState('');
  const navigation = useNavigation();

  const onSubmit = async (values) => {
    setErrorMessage('');
    try {
      const response = await createReview(values);
      const repositoryId = response?.data?.createReview?.repositoryId;
      if (repositoryId) {
        navigation.navigate('Repository', { id: repositoryId });
      }
    } catch (error) {
      setErrorMessage(
        error?.message || 'Unable to submit review. Verify repository details and sign-in status.'
      );
    }
  };

  return (
    <CreateReviewContainer
      onSubmit={onSubmit}
      loading={loading}
      errorMessage={errorMessage}
    />
  );
};

export default CreateReviewScreen;
