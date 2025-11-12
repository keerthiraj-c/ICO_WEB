import React from 'react';

const LandingFooter = () => {
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="bg-darkblue dark:bg-darkBlueTwo">
        <div className="px-6 md:px-20">
          <div className="py-12 flex flex-col max-sm:gap-6 md:flex-row items-center justify-between">
            <div>
              <img
                src="/people-trust-logo.svg"
                alt=""
                width={200}
                height={50}
                className="cursor-pointer"
                onClick={()=>navigate('/')}

              />
            </div>
            <div>
              <div className="flex items-center gap-4">
                <a href="">
                  <img src="/youtube.png" alt="" width={24} height={24} />
                </a>
                <a href="">
                  <img src="/facebook.png" alt="" width={24} height={24} />
                </a>
                <a href="">
                  <img src="/twitter.png" alt="" width={24} height={24} />
                </a>
                <a href="">
                  <img src="/instagram.png" alt="" width={24} height={24} />
                </a>
                <a href="">
                  <img src="/linkedin.png" alt="" width={24} height={24} />
                </a>
              </div>
            </div>
          </div>
          <div className="w-full bg-white h-[1px]"></div>
          <div className="py-12">
            <div className='flex flex-wrap justify-center gap-4 sm:justify-between'>
              <p className="text-sm font-normal text-white text-center">
                PeopleTrust @ {year}. All rights reserved.
              </p>
              <ul className="flex flex-wrap items-center gap-4">
                <li>
                  <a href="/pdf/Whitpaper-People-Trust.pdf" download className='!text-white text-sm'>Whitepaper</a>
                </li>
                <li>
                  <a href="/terms-and-conditions" className='!text-white text-sm'>Term and Conditions</a>
                </li>
                <li>
                  <a href="/privacy-policy" className='!text-white text-sm'>Privacy Policy</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default LandingFooter
