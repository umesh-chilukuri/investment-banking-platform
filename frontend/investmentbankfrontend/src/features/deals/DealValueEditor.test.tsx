
import { screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import DealValueEditor from './DealValueEditor';
import { renderWithProviders } from '../../tests/test-utils';
import * as dealAPI from './dealAPI';

vi.mock('./dealAPI', () => ({
    updateDealValueAPI: vi.fn(),
}));

describe('DealValueEditor', () => {
    const dealId = '123';

    it('renders input and button', () => {
        renderWithProviders(<DealValueEditor dealId={dealId} />);
        expect(screen.getByPlaceholderText('Enter new deal value')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Update Value' })).toBeDisabled();
    });

    it('enables button when valid value entered', () => {
        renderWithProviders(<DealValueEditor dealId={dealId} />);
        const input = screen.getByPlaceholderText('Enter new deal value');

        fireEvent.change(input, { target: { value: '1000' } });

        expect(screen.getByRole('button', { name: 'Update Value' })).toBeEnabled();
    });

    it('submits value update', async () => {
        (dealAPI.updateDealValueAPI as any).mockResolvedValue({
            id: dealId,
            dealValue: 1000
        });

        renderWithProviders(<DealValueEditor dealId={dealId} />);
        const input = screen.getByPlaceholderText('Enter new deal value');
        fireEvent.change(input, { target: { value: '1000' } });

        fireEvent.click(screen.getByRole('button', { name: 'Update Value' }));

        await waitFor(() => {
            expect(screen.getByText('Deal value updated successfully')).toBeInTheDocument();
        });
    });
});
