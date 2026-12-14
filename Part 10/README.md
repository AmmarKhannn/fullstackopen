# Rate Repository App — Full Stack Open Part 10 (React Native)

Complete **Expo SDK 55** React Native application (`rate-repository-app`) implementing **Full Stack Open Part 10** (**Exercises 0–29**, including optional **Exercise 27** infinite scrolling pagination).

> **Source Note:** No `Part 10.txt` file was attached in the generation workspace, so all requirements, GraphQL schemas, and Expo SDK 55 configurations were verified directly against the official Full Stack Open Part 10 curriculum and live API endpoint (`https://rate-repository-api-2.ext.ocp-prod-0.k8s.it.helsinki.fi/graphql`).

---

## Features

- **Repository Explorer**: Scrollable list of GitHub repositories with owner avatars, descriptions, programming language tags, and formatted statistics (`Stars`, `Forks`, `Reviews`, `Rating`).
- **Sorting & Debounced Search**: Sort by Latest, Highest Rated, or Lowest Rated repositories, with 500ms debounced keyword filtering.
- **Infinite Scrolling Pagination**: Cursor-based Relay pagination on both the repository list and repository review lists (`Exercise 27`).
- **Repository Details & GitHub Link**: View repository details, open the repository directly in GitHub via `expo-linking`, and read paginated user reviews.
- **Authentication & Registration**: Sign in (`authenticate`) and sign up (`createUser`) with Formik + Yup validation, AsyncStorage JWT persistence, authenticated Apollo Client headers, and safe sign-out.
- **Create & Manage Reviews**: Submit reviews (`0–100` rating + optional text), inspect personal reviews in **My reviews**, jump to reviewed repositories, and delete reviews with confirmation prompts.
- **Testing & Linting**: Jest + React Native Testing Library component/unit tests and ESLint 9 flat config (`eslint-config-expo`).

---

## Technology Stack

- **React Native** `0.83.10` + **React** `19.2.0`
- **Expo SDK 55** (`expo ~55.0.0`, `expo-constants`, `expo-linking`, `expo-status-bar`, `expo-updates`)
- **React Navigation** (`@react-navigation/native`, `@react-navigation/native-stack`)
- **Apollo Client** (`@apollo/client ^3.14.1`, `graphql`)
- **Formik** & **Yup**
- **AsyncStorage** (`@react-native-async-storage/async-storage`)
- **use-debounce** & **@react-native-picker/picker**
- **Jest** (`jest-expo ~55.0.22`) & **@testing-library/react-native**
- **ESLint** (`eslint` + `eslint-config-expo`)

---

## Folder Structure

```text
rate-repository-app/
├── App.js
├── index.js
├── app.json
├── app.config.js
├── babel.config.js
├── metro.config.js
├── jest.config.js
├── eslint.config.js
├── eas.json
├── .env.example
├── .gitignore
├── package.json
├── README.md
├── assets/
│   ├── adaptive-icon.png
│   ├── favicon.png
│   ├── icon.png
│   └── splash-icon.png
└── src/
    ├── components/
    │   ├── AppBar.js
    │   ├── AppBarTab.js
    │   ├── Button.js
    │   ├── FormikTextInput.js
    │   ├── ItemSeparator.js
    │   ├── RepositoryItem.js
    │   ├── RepositoryListHeader.js
    │   ├── ReviewItem.js
    │   ├── StateView.js
    │   ├── Text.js
    │   └── TextInput.js
    ├── context/
    │   └── AuthStorageContext.js
    ├── graphql/
    │   ├── fragments.js
    │   ├── mutations.js
    │   └── queries.js
    ├── hooks/
    │   ├── useAuthStorage.js
    │   ├── useCreateReview.js
    │   ├── useCreateUser.js
    │   ├── useCurrentUser.js
    │   ├── useDeleteReview.js
    │   ├── useRepositories.js
    │   ├── useRepository.js
    │   ├── useSignIn.js
    │   └── useSignOut.js
    ├── navigation/
    │   └── MainNavigator.js
    ├── screens/
    │   ├── CreateReviewScreen.js
    │   ├── MyReviewsScreen.js
    │   ├── RepositoryListScreen.js
    │   ├── SignInScreen.js
    │   ├── SignUpScreen.js
    │   └── SingleRepositoryScreen.js
    ├── test/
    │   ├── RepositoryList.test.js
    │   ├── SignIn.test.js
    │   ├── formatters.test.js
    │   └── setupTests.js
    ├── theme/
    │   └── theme.js
    └── utils/
        ├── apolloClient.js
        ├── authStorage.js
        └── formatters.js
```

---

## Requirements

- **Node.js** 20 LTS or 22 LTS
- **npm** 10+
- **Expo Go** app (SDK 55) on Android/iOS, or Android Studio Emulator / iOS Simulator

---

## Windows 10/11 Installation & Run Instructions

### PowerShell or Command Prompt (CMD)

```powershell
cd rate-repository-app
npm install
copy .env.example .env
npm start
```

### Run on Specific Platforms

- **Android (Expo Go / Emulator):**
  ```powershell
  npm run android
  ```
- **iOS (macOS Simulator or Expo Go QR scan on iPhone):**
  ```powershell
  npm run ios
  ```
- **Web (if testing in browser):**
  ```powershell
  npm run web
  ```

---

## Environment & Backend API Configuration

By default, `app.config.js` and `src/utils/apolloClient.js` connect to the official Full Stack Open production API:

```text
https://rate-repository-api-2.ext.ocp-prod-0.k8s.it.helsinki.fi/graphql
```

To customize via `.env` (copied from `.env.example`):

```env
ENV=development
EXPO_PUBLIC_APOLLO_URI=https://rate-repository-api-2.ext.ocp-prod-0.k8s.it.helsinki.fi/graphql
APOLLO_URI=https://rate-repository-api-2.ext.ocp-prod-0.k8s.it.helsinki.fi/graphql
```

### Running the Local Backend (Optional)

If you want to run `rate-repository-api` locally:

```powershell
git clone https://github.com/fullstack-hy2020/rate-repository-api.git
cd rate-repository-api
npm install
npm run build
npm start
```

Then update `.env` in `rate-repository-app` with your computer's local network IPv4 address (for example `http://192.168.1.100:4000/graphql`, found via `ipconfig` on Windows).

---

## Testing & Linting

- **Run Jest + React Native Testing Library tests:**
  ```powershell
  npm test
  ```
- **Run ESLint:**
  ```powershell
  npm run lint
  ```

---

## Exercise 28 — EAS Update Publishing Steps (Manual User Action)

`eas.json` and `app.json` (`expo-updates` plugin + `runtimeVersion`) are pre-configured. To publish to Expo EAS with your personal Expo account:

```powershell
npm install -g eas-cli
eas login
eas init
eas update:configure
eas update --branch preview --message "Full Stack Open Part 10 submission"
```

After running `eas update`, open the Expo dashboard link printed by the CLI and capture the QR code screenshot as required by Exercise 28.

---

## Exercise 29 — GitHub Submission Steps (Manual User Action)

Create a new GitHub repository under your personal account, push this project, and submit the repository URL on the Full Stack Open submission portal:

```powershell
git init
git add .
git commit -m "Complete Full Stack Open Part 10 (Exercises 0-29)"
git branch -M main
git remote add origin https://github.com/<your-username>/rate-repository-app.git
git push -u origin main
```

---

## Exercise Completion Checklist (Exercises 0–29)

| Chapter | Exercises | Topic | Status |
| :--- | :--- | :--- | :--- |
| Chapter 1 — Getting Started | 0–2 | Expo SDK 55 setup, entry point, ESLint flat config | Implemented |
| Chapter 2 — React Native Basics | 3–7 | RepositoryList, RepositoryItem, stats, AppBar, React Navigation | Implemented |
| Chapter 3 — Forms | 8–10 | SignIn Formik form, Yup validation, platform fonts (`Roboto` / `Arial` / `System`) | Implemented |
| Chapter 4 — Communicating with Server | 11–16 | Apollo Client, `GET_REPOSITORIES`, `.env`, `AUTHENTICATE`, AsyncStorage, `ME`, Sign out | Implemented |
| Chapter 5 — Testing | 17–18 | `RepositoryListContainer` & `SignInContainer` Jest + RNTL tests | Implemented |
| Chapter 6 — Additional Features | 19–26 | Single repository view, reviews, create review, sign up, sort picker, debounced search, my reviews, delete review | Implemented |
| Chapter 7 — Publishing & Submission | 27 | Cursor-based infinite scrolling pagination (`repositories` & `reviews`) | Implemented |
| Chapter 7 — Publishing & Submission | 28 | EAS Update config (`eas.json`, `app.json`) & personal publish instructions | Configured (user login required) |
| Chapter 7 — Publishing & Submission | 29 | GitHub repository submission instructions | Documented (user repo required) |
