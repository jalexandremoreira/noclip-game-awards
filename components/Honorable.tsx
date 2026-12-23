import React from 'react';
import { Typography, Link } from '@mui/material';

import useAppDimensions from '@/hooks/useAppDimensions';

export default function Honorable({
  list,
}: {
  list: { title: string; link: string }[];
}) {
  const { isMobile } = useAppDimensions();

  const fontSize = isMobile ? '18px' : '22px';

  return (
    <Typography
      sx={{
        color: '#fff',
        fontSize: fontSize,
      }}
    >
      Honorable mentions:&nbsp;
      {list.map(({ title, link }, index) => (
        <Typography
          sx={{
            display: 'inline',
            component: 'span',
          }}
          key={index}
        >
          <Typography
            sx={{
              '&:hover': { opacity: '80%' },
              color: 'primary.main',
              component: 'span',
              display: 'inline',
              fontSize: fontSize,
              fontWeight: 'bold',
              transition: 'opacity 0.2s ease',
            }}
          >
            <Link href={link} target="_blank">
              {title}
            </Link>

            {index !== list.length - 1 && (
              <Typography
                sx={{
                  color: '#fff',
                  component: 'span',
                  display: 'inline',
                  fontSize: fontSize,
                }}
              >
                ,&nbsp;
              </Typography>
            )}
          </Typography>
        </Typography>
      ))}
    </Typography>
  );
}
