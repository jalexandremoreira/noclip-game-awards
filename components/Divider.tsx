'use client';

import React from 'react';
import Stack from '@mui/material/Stack';
import { Box, Typography } from '@mui/material';

import useAppDimensions from '@/hooks/useAppDimensions';

interface Props {
  children?: string;
  isOpen: boolean;
  setIsOpen: () => void;
}

export default function Divider({ children, isOpen, setIsOpen }: Props) {
  const { isMobile } = useAppDimensions();

  return (
    <Stack
      style={{
        cursor: 'pointer',
      }}
      onClick={setIsOpen}
      sx={{
        alignItems: 'center',
        flexDirection: 'row',
        gap: '20px',
        width: '100%',
      }}
    >
      <Stack
        sx={{
          alignItems: 'center',
          flexDirection: 'row',
          flexWrap: 'nowrap',
          gap: '3px',
          height: '1px',
          transition: 'width 400ms',
          width: isOpen ? '100%' : 6,
        }}
      >
        <Stack
          sx={{
            bgcolor: '#fff',
            width: '3px',
            height: '1px',
          }}
        />

        <Stack
          sx={{
            bgcolor: '#fff',
            height: '1px',
            flex: 1,
          }}
        />
      </Stack>

      <Typography
        sx={{
          color: '#fff',
          fontSize: isMobile ? '26px' : '35px',
        }}
        style={{ userSelect: 'none' }}
      >
        {children}
      </Typography>

      <Stack
        sx={{
          alignItems: 'center',
          flexDirection: 'row',
          gap: '3px',
          width: '100%',
        }}
      >
        <Box
          sx={{
            bgcolor: '#fff',
            display: 'inline-block',
            height: '1px',
            width: '100%',
          }}
        />

        <Stack sx={{ bgcolor: '#fff', width: '3px', height: '1px' }} />
      </Stack>
    </Stack>
  );
}
