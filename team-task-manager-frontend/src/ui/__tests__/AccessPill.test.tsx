import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AccessPill from '../AccessPill';

describe('AccessPill Component', () => {
  it('renders correctly for admin role', () => {
    render(<AccessPill role="admin" />);
    const pillElement = screen.getByText(/Access: Admin/i);
    expect(pillElement).toBeInTheDocument();
    expect(pillElement).toHaveClass('ttm-access-pill');
    expect(pillElement).toHaveClass('ttm-access-admin');
  });

  it('renders correctly for member role', () => {
    render(<AccessPill role="member" />);
    const pillElement = screen.getByText(/Access: Member/i);
    expect(pillElement).toBeInTheDocument();
    expect(pillElement).toHaveClass('ttm-access-pill');
    expect(pillElement).toHaveClass('ttm-access-member');
  });
});
