const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#331707] text-[#FFE9D9] px-6">
      <div className="text-center max-w-2xl">
        <div className="relative w-40 h-40 mx-auto">
            
          <div className="w-4 h-4 bg-[#FFE9D9] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10" />
          
          {[...Array(5)].map((_, index) => {
            const angle = index * 45; 
            const radius = 30; 
            const x = radius * Math.cos((angle * Math.PI) / 180);
            const y = -radius * Math.sin((angle * Math.PI) / 180);

            return (
              <div
                key={index}
                className="w-4 h-4 bg-[#FFE9D9] absolute"
                style={{
                  top: `calc(50% + ${y}px)`,
                  left: `calc(50% + ${x}px)`,
                  transform: "translate(-50%, -50%)",
                }}
              />
            );
          })}
        </div>

        <h1 className="text-4xl font-serif font-bold mb-8 mt-6">
          The First Media Company crafted For the Digital First generation
        </h1>
      </div>
    </section>
  );
};

export default HeroSection;
