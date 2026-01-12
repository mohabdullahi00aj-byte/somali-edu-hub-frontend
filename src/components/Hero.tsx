export const Hero = () => {
  return (
    <div className="relative h-[500px] bg-gradient-to-r from-teal-600 to-blue-700 overflow-hidden">
      <img 
        src="https://d64gsuwffb70l.cloudfront.net/69197fc017e95c4ee07cf4db_1763278948460_49c21023.webp"
        alt="Students studying"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Somali Education Notes & Past Papers Hub
        </h1>
        <p className="text-xl text-white mb-8 max-w-2xl">
          Access thousands of lecture notes and past exam papers from top Somali universities. 
          Share knowledge, excel in your studies.
        </p>
        <div className="flex space-x-4">
          <a href="/browse" className="bg-white text-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Browse Documents
          </a>
          <a href="/register" className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition">
            Join Now
          </a>
        </div>
      </div>
    </div>
  );
};
