'use client';

import React from 'react';
import Stack from '@mui/material/Stack';
import { Typography, Link } from '@mui/material';

import useAppDimensions from '@/hooks/useAppDimensions';
import ListLinks from './ListLinks';

interface Props {
  award: string;
  children: React.ReactNode;
  game: string;
  links?: string[];
  comment: string | null;
}

export default function ListItem({
  children,
  game,
  award,
  links,
  comment,
}: Props) {
  const { isMobile } = useAppDimensions();

  if (!isMobile) {
    return (
      <Stack
        sx={{
          alignItems: 'center',
          flexDirection: 'row',
          gap: '60px',
        }}
      >
        {children && children}

        <Stack sx={{ flex: 1, gap: '10px' }}>
          <Typography sx={{ color: '#fff', fontSize: '22px' }}>
            <Typography
              sx={{
                color: '#fff',
                component: 'span',
                display: 'inline',
                fontSize: '22px',
                fontStyle: 'italic',
              }}
            >
              {award}
            </Typography>
            &nbsp;awarded to&nbsp;{game}
          </Typography>
          {comment && (
            <Typography sx={{ color: '#fff', fontSize: '16px' }}>
              &nbsp;{comment}
            </Typography>
          )}

          {links && <ListLinks links={links} />}
        </Stack>
      </Stack>
    );
  }

  return (
    <Stack sx={{ gap: '10px', alignItems: 'center', width: '100%' }}>
      <Stack
        sx={{
          alignItems: 'flex-end',
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        {children && children}

        {links && <ListLinks links={links} />}
      </Stack>

      <Stack sx={{ flex: 1, width: '100%' }}>
        <Typography sx={{ color: '#fff', fontSize: '18px' }}>
          <Typography
            sx={{
              color: '#fff',
              component: 'span',
              display: 'inline',
              fontSize: '18px',
              fontStyle: 'italic',
            }}
          >
            {award}
          </Typography>
          &nbsp;awarded to&nbsp;{game}
        </Typography>
        {comment && (
          <Typography sx={{ color: '#fff', fontSize: '16px' }}>
            &nbsp;{comment}
          </Typography>
        )}
      </Stack>
    </Stack>
  );
}
