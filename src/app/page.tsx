import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen w-full relative">
      <main className="relative min-h-screen w-full">
        {/* <div className="absolute inset-0 bg-black/20 z-0" /> */}
        <Image 
          src="/pic3.jpg"
          alt="background"
          fill
          className="object-cover p-3 -z-10 rounded-2xl"
          priority
        />

        <div className="fixed flex justify-center items-center w-full mt-7 h-18 z-20">
          <div className="w-[50%] h-18 bg-white/20 rounded-2xl backdrop-blur-[7px]">
            cdd
          </div>
        </div>

      </main>
      <div className="w-full min-h-250">

      </div>
    </div>
  );
}
