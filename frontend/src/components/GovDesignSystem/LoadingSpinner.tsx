import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../../theme/ThemeProvider';

const SpinnerContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
  width: 100%;
`;

const Spinner = styled.div<{ primaryColor: string }>`
  width: 48px;
  height: 48px;
  border: 4px solid ${(props) => props.primaryColor}20;
  border-top: 4px solid ${(props) => props.primaryColor};
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;

export const LoadingSpinner: React.FC = () => {
  const { theme } = useTheme();

  return (
    <SpinnerContainer>
      <Spinner primaryColor={theme.colors.primary.main} />
    </SpinnerContainer>
  );
};

