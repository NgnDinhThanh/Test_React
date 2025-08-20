import { render, screen } from '@testing-library/react';
import App from './App';

test('renders heading and sample result', () => {
  render(<App />);
  expect(screen.getByText(/Tính độ dài các cạnh của Polygon/i)).toBeInTheDocument();
  // With default sample, lengths should include 3, 4, 5
  expect(screen.getByText(/Cạnh 1: 3/)).toBeInTheDocument();
  expect(screen.getByText(/Cạnh 2: 4/)).toBeInTheDocument();
  expect(screen.getByText(/Cạnh 3: 5/)).toBeInTheDocument();
});
