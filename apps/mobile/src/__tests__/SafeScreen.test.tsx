import { render } from '@testing-library/react-native';
import { Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SafeScreen } from '@/components/SafeScreen';

describe('SafeScreen', () => {
  it('renders child content inside safe area provider', async () => {
    const { getByText } = await render(
      <SafeAreaProvider
        initialMetrics={{
          frame: { x: 0, y: 0, width: 390, height: 844 },
          insets: { top: 47, left: 0, right: 0, bottom: 34 },
        }}
      >
        <SafeScreen includeBottom>
          <Text>Safe Content</Text>
        </SafeScreen>
      </SafeAreaProvider>,
    );

    expect(getByText('Safe Content')).toBeTruthy();
  });
});
