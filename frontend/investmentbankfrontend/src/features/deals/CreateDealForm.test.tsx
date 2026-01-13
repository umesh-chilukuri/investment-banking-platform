
import { screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import CreateDealForm from './CreateDealForm';
import { renderWithProviders } from '../../tests/test-utils';
import * as dealAPI from './dealAPI';

vi.mock('./dealAPI', () => ({
    createDealAPI: vi.fn(),
    fetchDealsAPI: vi.fn(),
}));

describe('CreateDealForm', () => {
    it('renders form fields', () => {
        renderWithProviders(<CreateDealForm />);
        expect(screen.getByPlaceholderText(/Enter client name/i)).toBeInTheDocument();
        // Use exact match to avoid matching the select option "Select deal type"
        expect(screen.getByText('Deal Type *')).toBeInTheDocument();
    });

    it('validates required fields', async () => {
        renderWithProviders(<CreateDealForm />);
        const submitBtn = screen.getByRole('button', { name: /Create Deal/i });

        fireEvent.click(submitBtn);

        expect(await screen.findByText('Client name is required')).toBeInTheDocument();
    });

    it('submits valid form data', async () => {
        (dealAPI.createDealAPI as any).mockResolvedValue({
            id: '1', clientName: 'New Client', dealType: 'IPO', sector: 'Tech', currentStage: 'PROSPECT'
        });
        (dealAPI.fetchDealsAPI as any).mockResolvedValue([]);

        renderWithProviders(<CreateDealForm />);

        // Use placeholders to find inputs
        fireEvent.change(screen.getByPlaceholderText(/Enter client name/i), { target: { value: 'New Client' } });
        fireEvent.change(screen.getByPlaceholderText(/Enter sector/i), { target: { value: 'Tech' } });

        // Select is harder with placeholder, usually use getByRole('combobox') or display value
        // The select has "Select deal type" as first option.
        fireEvent.change(screen.getByRole('combobox'), { target: { value: 'IPO' } });

        fireEvent.click(screen.getByRole('button', { name: /Create Deal/i }));

        await waitFor(() => {
            expect(screen.getByText('Deal created successfully!')).toBeInTheDocument();
        });
    });
});
