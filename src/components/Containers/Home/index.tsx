'use client';
import { FC } from 'react';

import { filterBadWords } from '@/lib/filterBadWords';

const ContainerHome: FC = () => {
  return (
    <section className="flex items-center justify-center min-h-screen gap-3">
      <p>
        {filterBadWords('awdaw') ? 'Contains bad words' : 'No bad words'}
      </p>
    </section>
  );
};

export default ContainerHome;
