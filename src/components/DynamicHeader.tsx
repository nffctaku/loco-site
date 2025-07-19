import dynamic from 'next/dynamic';

const DynamicHeader = dynamic(() => import('@/components/Header'), {
  ssr: false,
});

export default DynamicHeader;
