import { render, screen, fireEvent, act } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.runOnlyPendingTimers();
  jest.useRealTimers();
});

test('renders shopping cart app', () => {
  render(<App />);
  expect(screen.getByText(/Enterprise Checkout Box/i)).toBeInTheDocument();
  expect(screen.getByText(/Available Fleet Inventory/i)).toBeInTheDocument();
  expect(screen.getByText(/Your Configured Manifest \(0\)/i)).toBeInTheDocument();
});

test('adds a product and updates total', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /Add Cloud Engineering Monitor Ultra/i }));
  expect(screen.getByText(/Your Configured Manifest \(1\)/i)).toBeInTheDocument();
  expect(screen.getByText(/Cloud Engineering Monitor Ultra \(1\)/i)).toBeInTheDocument();
  expect(screen.getByText(/Total Due: \$299/i)).toBeInTheDocument();
});

test('increases quantity when adding the same product again', () => {
  render(<App />);
  const addBtn = screen.getByRole('button', { name: /Add Cloud Engineering Monitor Ultra/i });
  fireEvent.click(addBtn);
  fireEvent.click(addBtn);
  expect(screen.getByText(/Your Configured Manifest \(1\)/i)).toBeInTheDocument();
  expect(screen.getByText(/Cloud Engineering Monitor Ultra \(2\)/i)).toBeInTheDocument();
  expect(screen.getByText(/Total Due: \$598/i)).toBeInTheDocument();
});

test('removes one quantity at a time', () => {
  render(<App />);
  const addBtn = screen.getByRole('button', { name: /Add Cloud Engineering Monitor Ultra/i });
  fireEvent.click(addBtn);
  fireEvent.click(addBtn);
  fireEvent.click(screen.getByRole('button', { name: /Remove/i }));
  expect(screen.getByText(/Cloud Engineering Monitor Ultra \(1\)/i)).toBeInTheDocument();
  expect(screen.getByText(/Total Due: \$299/i)).toBeInTheDocument();
});

test('applies a valid coupon', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /Add Cloud Engineering Monitor Ultra/i }));
  fireEvent.change(screen.getByPlaceholderText(/Enter Promo Voucher Code/i), {
    target: { value: 'SAVE10' },
  });
  fireEvent.click(screen.getByRole('button', { name: /Apply Voucher/i }));
  expect(screen.getByRole('button', { name: /Validating/i })).toBeDisabled();

  act(() => {
    jest.advanceTimersByTime(600);
  });

  expect(screen.getByText(/Total Due: \$289/i)).toBeInTheDocument();
});

test('rejects an invalid coupon', () => {
  render(<App />);
  fireEvent.change(screen.getByPlaceholderText(/Enter Promo Voucher Code/i), {
    target: { value: 'BADCODE' },
  });
  fireEvent.click(screen.getByRole('button', { name: /Apply Voucher/i }));

  act(() => {
    jest.advanceTimersByTime(600);
  });

  expect(screen.getByText(/Invalid Coupon Code Provided/i)).toBeInTheDocument();
});

test('applies coupon when pressing Enter in the input', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /Add Cloud Engineering Monitor Ultra/i }));
  const input = screen.getByPlaceholderText(/Enter Promo Voucher Code/i);
  fireEvent.change(input, { target: { value: 'SAVE10' } });
  fireEvent.keyDown(input, { key: 'Enter' });

  act(() => {
    jest.advanceTimersByTime(600);
  });

  expect(screen.getByText(/Total Due: \$289/i)).toBeInTheDocument();
});
