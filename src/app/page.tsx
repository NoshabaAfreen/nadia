import Image from "next/image";

export default function HomePage() {
  return (
    <section className="text-center">
      <div className="relative h-[400px] w-full mb-10">
        <Image
          src="/hero.jpg"
          alt="Hero Background"
          fill
          className="object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h2 className="text-5xl font-extrabold text-white drop-shadow-lg">
            Welcome to My Portfolio ✨
          </h2>
        </div>
      </div>

      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        Ye Next.js 15 project ek portfolio style hai jisme modern design, navbar aur 
        elegant layout ka istemal kiya gaya hai.
      </p>
    </section>
  );
}
