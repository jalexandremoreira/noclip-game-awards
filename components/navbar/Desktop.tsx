'use client';

import React from 'react';
import { Box, Stack, Typography, Link } from '@mui/material';
import Image from 'next/image';

import useAppDimensions from '@/hooks/useAppDimensions';

export default function NavbarDesktop() {
  const { maxWidthDesktop, paddingXDesktop } = useAppDimensions();

  return (
    <Stack
      sx={{
        alignItems: 'center',
        bgcolor: '#1F0800',
        className: 'prevent-select',
        id: 'navbar',
        justifyContent: 'center',
        left: 0,
        paddingTop: '30px',
        paddingY: '12px',
        top: 0,
        width: '100%',
        zIndex: 100,
      }}
    >
      <Box
        sx={{
          alignItems: 'center',
          display: 'flex',
          flexflexDirection: 'row',
          justifyContent: 'space-between',
          gap: '20%',
          margin: 'auto',
          maxWidth: maxWidthDesktop,
          paddingX: paddingXDesktop,
          width: '100%',
        }}
      >
        <Stack
          sx={{
            alignItems: 'center',
            flexDirection: 'row',
            flex: 1,
            height: '100%',
            justifyContent: 'space-between',
          }}
        >
          <Stack
            sx={{
              flexDirection: 'row',
              height: '100%',
              spacing: '3px',
              alignItems: 'center',
            }}
          >
            <Image
              alt="noclip"
              height={29}
              priority
              src="/noclip.png"
              width={106}
            />

            <Typography
              sx={{
                color: 'white',
                fontSize: '28px',
              }}
            >
              game awards
            </Typography>
          </Stack>

          <Link href="https://noclippodcast.libsyn.com/" target="_blank">
            <Typography
              sx={{
                color: 'primary.main',
                fontSize: '20px',
                fontWeight: 'bold',
                transition: 'opacity 0.2s ease',
                '&:hover': { opacity: '80%' },
              }}
            >
              listen to the pod here
            </Typography>
          </Link>
        </Stack>
      </Box>
    </Stack>
  );
}
