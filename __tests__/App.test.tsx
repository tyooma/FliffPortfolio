/**
 * @format
 */

import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import App from '../App';

jest.mock('react-native-safe-area-context', () => {
  const mockReact = require('react');
  const { View } = require('react-native');

  const insets = { bottom: 0, left: 0, right: 0, top: 0 };
  const frame = { height: 640, width: 320, x: 0, y: 0 };
  const SafeAreaInsetsContext = mockReact.createContext(insets);
  const SafeAreaFrameContext = mockReact.createContext(frame);

  return {
    SafeAreaInsetsContext,
    SafeAreaFrameContext,
    initialWindowMetrics: { frame, insets },
    SafeAreaProvider: ({ children }: { children: React.ReactNode }) => (
      <SafeAreaFrameContext.Provider value={frame}>
        <SafeAreaInsetsContext.Provider value={insets}>
          {children}
        </SafeAreaInsetsContext.Provider>
      </SafeAreaFrameContext.Provider>
    ),
    SafeAreaView: ({
      children,
      style,
    }: {
      children: React.ReactNode;
      style?: unknown;
    }) => <View style={style}>{children}</View>,
    useSafeAreaFrame: () => frame,
    useSafeAreaInsets: () => insets,
  };
});

test('renders correctly', () => {
  jest.useFakeTimers();

  const { unmount } = render(<App />);

  unmount();
  jest.runOnlyPendingTimers();

  jest.useRealTimers();
});

test('navigates from home asset press to detail screen and back', () => {
  jest.useFakeTimers();

  const { unmount, getAllByTestId, getByTestId, getByText } = render(<App />);

  fireEvent.press(getAllByTestId(/^asset-row-/)[0]);

  expect(getByText('Asset Fields')).toBeTruthy();

  fireEvent.press(getByTestId('detail-back'));

  expect(getByTestId('asset-list')).toBeTruthy();

  unmount();
  jest.runOnlyPendingTimers();
  jest.useRealTimers();
});
