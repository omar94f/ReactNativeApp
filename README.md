# React Native Rewards App

A mobile app for browsing and collecting loyalty rewards. Built with React Native, TypeScript, and Redux.

## What It Does

- Displays a list of rewards from an API
- Users can collect rewards by tapping a button

## Running It

```bash
# Install dependencies
npm install


# Start Metro bundler
npm start

# Run on iOS (in another terminal)
npm run ios
```

## Structure

```
src/
├── redux/          # Store, actions, reducers
├── services/       # API calls
├── screens/        # Available and Collected screens
├── components/     # RewardListItem
└── navigation/     # Bottom tabs
```

## Notes

- Rewards without images are filtered out

