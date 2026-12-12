import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App.jsx';

describe('RouteMind landing dashboard', () => {
  it('renders its overview and synthetic sample orders without an API', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /good morning, team/i })).toBeInTheDocument();
    expect(screen.getByText('SYN-001')).toBeInTheDocument();
    expect(screen.getByText('SYNTHETIC DEMO')).toBeInTheDocument();
  });
});
