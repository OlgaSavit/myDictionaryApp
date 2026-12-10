import { render, fireEvent } from '@testing-library/react-native';
import { PaperProvider } from 'react-native-paper';
import { WordCard } from './index';
import { WordItemType } from '@/features/topics/types';

jest.mock('expo-blur', () => ({
  BlurView: 'BlurView',
}));
jest.mock('./useAudioPlayer', () => ({
  useAudioPlayer: () => ({ isPlaying: false, playAudio: jest.fn() }),
}));

const makeWord = (overrides: Partial<WordItemType> = {}): WordItemType => ({
  id: 1,
  word: 'apple',
  wordTranslate: 'яблуко',
  wordPhonetic: null,
  marker: 'star-blank',
  status: 'new',
  emoji: null,
  image: null,
  voice: null,
  langDirect: 'en-uk',
  version: 1,
  userId: 42,
  createdAt: '2024-01-01',
  updatedAt: '2024-01-01',
  ...overrides,
});

const renderCard = (props: Partial<React.ComponentProps<typeof WordCard>> = {}) =>
  render(
    <PaperProvider>
      <WordCard word={makeWord()} {...props} />
    </PaperProvider>,
  );

describe('WordCard — edit/delete menu', () => {
  it('does not render dots button when both onEdit and onDelete are absent', () => {
    const { queryByLabelText } = renderCard();

    expect(queryByLabelText('Open word menu')).toBeNull();
  });

  it('renders dots button when only onEdit is provided', () => {
    const { getByLabelText } = renderCard({ onEdit: jest.fn() });

    expect(getByLabelText('Open word menu')).toBeTruthy();
  });

  it('renders dots button when only onDelete is provided', () => {
    const { getByLabelText } = renderCard({ onDelete: jest.fn() });

    expect(getByLabelText('Open word menu')).toBeTruthy();
  });

  it('shows Edit item and hides Remove when only onEdit is provided', async () => {
    const { getByLabelText, findByText, queryByText } = renderCard({ onEdit: jest.fn() });

    fireEvent.press(getByLabelText('Open word menu'));

    expect(await findByText('Edit')).toBeTruthy();
    expect(queryByText('Remove')).toBeNull();
  });

  it('shows Remove item and hides Edit when only onDelete is provided', async () => {
    const { getByLabelText, findByText, queryByText } = renderCard({ onDelete: jest.fn() });

    fireEvent.press(getByLabelText('Open word menu'));

    expect(await findByText('Remove')).toBeTruthy();
    expect(queryByText('Edit')).toBeNull();
  });

  it('calls onEdit with the word when Edit is pressed', async () => {
    const onEdit = jest.fn();
    const word = makeWord();
    const { getByLabelText, findByText } = render(
      <PaperProvider>
        <WordCard word={word} onEdit={onEdit} />
      </PaperProvider>,
    );

    fireEvent.press(getByLabelText('Open word menu'));
    fireEvent.press(await findByText('Edit'));

    expect(onEdit).toHaveBeenCalledWith(word);
  });

  it('calls onDelete with the word when Remove is pressed', async () => {
    const onDelete = jest.fn();
    const word = makeWord();
    const { getByLabelText, findByText } = render(
      <PaperProvider>
        <WordCard word={word} onDelete={onDelete} />
      </PaperProvider>,
    );

    fireEvent.press(getByLabelText('Open word menu'));
    fireEvent.press(await findByText('Remove'));

    expect(onDelete).toHaveBeenCalledWith(word);
  });
});
