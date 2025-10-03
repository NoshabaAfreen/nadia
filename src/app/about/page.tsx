import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="flex flex-col md:flex-row gap-8 items-center bg-white shadow-md rounded-xl p-8">
      <Image
        src="/about.jpg"
        alt="About Me"
        width={300}
        height={250}
        className="rounded-lg shadow-lg"
      />
      <div>
        <h2 className="text-3xl font-bold mb-3">About Me</h2>
        <p className="text-gray-700">
          Main ek passionate developer hoon jo Next.js aur modern frontend 
          technologies ka istemal karke beautiful websites banata hai.
        </p>
      </div>
    </div>
  );
}
