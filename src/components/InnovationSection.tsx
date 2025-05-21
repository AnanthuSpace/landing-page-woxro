const Cube = ({ images }: { images: string[] }) => {
  return (
    <div className="relative perspective-1000 w-20 h-20 sm:w-32 sm:h-32 rotate-y-12 sm:rotate-y-0">
      {images.map((img, i) => (
        <div
          key={i}
          className="absolute w-full h-full bg-cover bg-center border border-gray-300 rounded transition-transform duration-500"
          style={{
            backgroundImage: `url(${img})`,
            transform: `rotateY(${i * 90}deg) translateZ(16px)`,
          }}
        />
      ))}
    </div>
  );
};

const InnovationSection = () => {
  return (
    <section className="py-20 px-6 bg-[#331707] text-[#FFE9D9]">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="hidden md:block space-y-16">

          <div
            className="flex items-center justify-between px-35"
            style={{
              transform: "rotateX(6deg) rotateY(-6deg)",
              transformStyle: "preserve-3d",
              perspective: "1000px",
            }}
          >
            <Cube
              images={["/img13.png", "/img18.png", "/img3.jpg", "/img16.png"]}
            />
            <Cube
              images={["/img25.png", "/img6.jpg", "/img7.jpg", "/img8.jpg"]}
            />
          </div>

          {/* Row 2 with Text + Cubes */}
          <div className="flex items-center justify-between flex-wrap gap-6">
            <Cube
              images={["/img1.png", "/img10.jpg", "/img11.jpg", "/img12.jpg"]}
            />

            <div className="flex-1 text-center px-4">
              <h2 className="text-4xl font-serif font-bold mb-4">
                Where innovation meets precision.
              </h2>
              <p className="text-lg font-sans max-w-md mx-auto">
                Symphonia unites visionary thinkers, creative architects, and
                analytical experts, collaborating seamlessly to transform
                challenges into opportunities. Together, we deliver tailored
                solutions that drive impact and inspire growth.
              </p>
            </div>

            <Cube
              images={["/img31.png", "/img14.jpg", "/img15.jpg", "/img16.jpg"]}
            />
          </div>

          {/* Row 3 */}
          <div className="flex items-center justify-between px-35">
            <Cube
              images={["/img7.png", "/img18.jpg", "/img19.jpg", "/img20.jpg"]}
            />
            <Cube
              images={["/img19.png", "/img22.jpg", "/img23.jpg", "/img24.jpg"]}
            />
          </div>
        </div>

        {/* Mobile View (Custom container only for small screens) */}
        <div className="block md:hidden text-center px-4 h-screen flex flex-col justify-center  gap-6">
          <div className="flex justify-between">
            <Cube
              images={["/img13.png", "/img18.png", "/img3.jpg", "/img16.png"]}
            />
            <Cube
              images={["/img25.png", "/img6.jpg", "/img7.jpg", "/img8.jpg"]}
            />
          </div>

          {/* Text Section */}
          <div className="px-4">
            <h2 className="text-3xl font-serif font-bold mb-2">
              Innovation, Simplified.
            </h2>
            <p className="text-base font-sans">
              We bring creativity and strategy together in one place. Explore
              how we shape ideas into impact.
            </p>
          </div>

          {/* Bottom Row of Cubes */}
          <div className="flex justify-between">
            <Cube
              images={["/img13.png", "/img18.png", "/img3.jpg", "/img16.png"]}
            />
            <Cube
              images={["/img25.png", "/img6.jpg", "/img7.jpg", "/img8.jpg"]}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default InnovationSection;
