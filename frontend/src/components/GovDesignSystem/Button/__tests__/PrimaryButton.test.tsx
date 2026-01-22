import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryButton } from '../PrimaryButton';
import { ThemeProvider } from '../../../../theme/ThemeProvider';

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider>{component}</ThemeProvider>);
};

describe('PrimaryButton', () => {
  it('should render button with children', () => {
    renderWithTheme(<PrimaryButton>Click Me</PrimaryButton>);
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  });

  it('should call onClick when clicked', () => {
    const handleClick = jest.fn();
    renderWithTheme(<PrimaryButton onClick={handleClick}>Click Me</PrimaryButton>);

    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should be disabled when disabled prop is true', () => {
    renderWithTheme(<PrimaryButton disabled>Click Me</PrimaryButton>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('should show loading state', () => {
    renderWithTheme(<PrimaryButton isLoading>Loading</PrimaryButton>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  });

  it('should apply fullWidth style when fullWidth is true', () => {
    renderWithTheme(<PrimaryButton fullWidth>Full Width</PrimaryButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveStyle({ width: '100%' });
  });

  it('should apply correct size styles', () => {
    const { rerender } = renderWithTheme(<PrimaryButton size="sm">Small</PrimaryButton>);
    expect(screen.getByRole('button')).toHaveStyle({ minHeight: '32px' });

    rerender(
      <ThemeProvider>
        <PrimaryButton size="lg">Large</PrimaryButton>
      </ThemeProvider>
    );
    expect(screen.getByRole('button')).toHaveStyle({ minHeight: '48px' });
  });
});

