import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react-native';
import { SignInContainer } from '../screens/SignInScreen';

describe('SignIn', () => {
  describe('SignInContainer', () => {
    it('calls onSubmit function with correct arguments when a valid form is submitted', async () => {
      const onSubmit = jest.fn();
      render(<SignInContainer onSubmit={onSubmit} />);

      fireEvent.changeText(screen.getByTestId('usernameField'), 'kalle');
      fireEvent.changeText(screen.getByTestId('passwordField'), 'password');
      fireEvent.press(screen.getByTestId('signInSubmitButton'));

      await waitFor(() => {
        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit.mock.calls[0][0]).toEqual({
          username: 'kalle',
          password: 'password',
        });
      });
    });

    it('shows validation errors and does not submit when fields are empty', async () => {
      const onSubmit = jest.fn();
      render(<SignInContainer onSubmit={onSubmit} />);

      fireEvent.press(screen.getByTestId('signInSubmitButton'));

      await waitFor(() => {
        expect(screen.getByText('Username is required')).toBeOnTheScreen();
        expect(screen.getByText('Password is required')).toBeOnTheScreen();
      });

      expect(onSubmit).not.toHaveBeenCalled();
    });
  });
});
