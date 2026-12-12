export interface Business {
  slug: string;
  name: string;
  shortName: string;
  logo: string;
  city: string;
  state: string;
  coordinates: { lat: number; lng: number; label: string };

  contact: {
    phone: string;
    email: string;
    address?: string;
    hours: string;
  };
}





   {/* 2. Typography */}
      {/* <div className="absolute inset-x-0 top-[28%%] z-0 flex justify-center overflow-hidden sm:top-[29%] lg:top-[24%]">
        <h1 className="whitespace-nowrap  text-[22vw] font-bold leading-none tracking-[0.065em] text-white sm:text-[19vw] md:text-[16vw] lg:text-[16vw]">
          MARINE
        </h1>
      </div> */}