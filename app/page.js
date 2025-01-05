import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="relative w-full bg-black text-white">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative flex flex-col items-center justify-center py-20 px-4 text-center">
          <img
            src="https://images.unsplash.com/photo-1444837881208-4d46d5c1f127?q=80&w=1945&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Hero Image"
            width={1200}
            height={500}
            className="rounded-lg mb-8"
            priority="true"
          />
          <h1 className="text-4xl sm:text-6xl font-bold mb-4">
            Welcome to Our Platform
          </h1>
          <p className="text-lg sm:text-xl mb-8">
            Discover the best way to manage your projects efficiently and
            effectively.
          </p>
          <a
            href="/waitlist"
            className="bg-white text-white font-semibold py-3 px-6 rounded-full shadow-md hover:bg-gray-100 transition"
          >
            Join the Waitlist
          </a>
        </div>
      </section>

      {/* Content Section */}
      <section id="waitlist" className="py-16 px-6 sm:px-20 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="flex items-center p-6 bg-white shadow-md rounded-lg">
            <div className="flex-shrink-0">
              <Image
                src="/icon-1.svg"
                alt="Icon 1"
                width={48}
                height={48}
                className="mr-4"
              />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Feature One</h3>
              <p className="text-gray-600">
                Explore our intuitive and user-friendly features designed to
                simplify your workflow.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex items-center p-6 bg-white shadow-md rounded-lg">
            <div className="flex-shrink-0">
              <Image
                src="/icon-2.svg"
                alt="Icon 2"
                width={48}
                height={48}
                className="mr-4"
              />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Feature Two</h3>
              <p className="text-gray-600">
                Stay connected and organized with tools that keep your team
                aligned.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
