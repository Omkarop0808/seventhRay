import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import DashboardClient from './DashboardClient';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

// Mock Next.js hooks
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
  useSearchParams: jest.fn(),
}));

describe('DashboardClient Component', () => {
  const mockPush = jest.fn();

  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
    (usePathname as jest.Mock).mockReturnValue('/contracts');
    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams());
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const mockData = {
    content: [
      {
        id: '1',
        title: 'Test Contract',
        description: 'Test Desc',
        status: 'DRAFT',
        ownerName: 'Alice',
        createdAt: '2026-01-01T00:00:00Z',
        updatedAt: '2026-01-01T00:00:00Z',
      }
    ],
    totalElements: 1,
    totalPages: 1,
    size: 10,
    number: 0,
  };

  it('renders the search and filter inputs', () => {
    render(<DashboardClient initialData={mockData} error={null} currentPage={0} currentSize={10} />);
    
    expect(screen.getByPlaceholderText('Search by title or owner...')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('renders the contract data correctly', () => {
    render(<DashboardClient initialData={mockData} error={null} currentPage={0} currentSize={10} />);
    
    expect(screen.getByText('Test Contract')).toBeInTheDocument();
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('DRAFT')).toBeInTheDocument();
  });

  it('shows empty state when no data is provided', () => {
    const emptyData = { ...mockData, content: [], totalElements: 0 };
    render(<DashboardClient initialData={emptyData} error={null} currentPage={0} currentSize={10} />);
    
    expect(screen.getByText('No contracts found matching your criteria.')).toBeInTheDocument();
  });

  it('shows error state when error is passed', () => {
    render(<DashboardClient initialData={null} error="Failed to fetch" currentPage={0} currentSize={10} />);
    
    expect(screen.getByText('Failed to load contracts')).toBeInTheDocument();
    expect(screen.getByText('Failed to fetch')).toBeInTheDocument();
  });
});
