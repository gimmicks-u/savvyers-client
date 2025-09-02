'use client';

export default function Navigation() {
  return (
    //  <nav className='sticky top-4 z-50 mx-auto max-w-4xl px-4'>
    <nav className='fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4'>
      <div className='flex items-center justify-center rounded-full border border-gray-200 bg-white/40 backdrop-blur-md shadow-[4px_4px_12px_rgba(0,0,0,0.15)] px-6 py-2 sm:px-8 sm:py-3'>
        <div className='text-xl sm:text-2xl font-bold text-gray-900 tracking-tight'>
          savvyers
        </div>
      </div>
    </nav>
  );
}
