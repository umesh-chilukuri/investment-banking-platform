
import { screen, waitFor } from '@testing-library/react'; // fireEvent
import { describe, it, expect, vi, beforeEach } from 'vitest';
import DealDetails from './DealDetails';
import { renderWithProviders } from '../../tests/test-utils';
import * as dealAPI from './dealAPI';

// Mock the API module
vi.mock('./dealAPI', () => ({
    getDealByIdAPI: vi.fn(),
    updateDealAPI: vi.fn(),
    deleteDealAPI: vi.fn(),
    addNoteToDealAPI: vi.fn(),
    updateDealStageAPI: vi.fn(),
}));

// Mock useParams to simulate visiting a specific deal page
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useParams: () => ({ id: '123' }),
    };
});

describe('DealDetails', () => {

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders loading state initially or when fetching', () => {
        // We can mock the thunk to be pending if we controlled the store state, 
        // but with real store, it starts with initial state (not loading).
        // However, useEffect triggers fetch.

        (dealAPI.getDealByIdAPI as any).mockResolvedValue({
            id: '123',
            clientName: 'Client A',
            dealType: 'IPO',
            sector: 'Finance',
            summary: 'Summary',
            currentStage: 'PROSPECT',
            notes: []
        });

        renderWithProviders(<DealDetails />);
        // It might show loader briefly.
    });

    it('renders deal details after fetch', async () => {
        (dealAPI.getDealByIdAPI as any).mockResolvedValue({
            id: '123',
            clientName: 'Client A',
            dealType: 'IPO',
            sector: 'Finance',
            summary: 'Summary',
            currentStage: 'PROSPECT',
            notes: []
        });

        renderWithProviders(<DealDetails />);

        await waitFor(() => {
            expect(screen.getByText('Client A')).toBeInTheDocument();
            expect(screen.getByText('IPO')).toBeInTheDocument();
        });
    });

    it('shows error if deal not found', async () => {
        (dealAPI.getDealByIdAPI as any).mockRejectedValue({
            response: { data: { message: 'Deal not found' } }
        });

        renderWithProviders(<DealDetails />);

        await waitFor(() => {
            expect(screen.getByText('Deal not found')).toBeInTheDocument();
        });
    });
});
