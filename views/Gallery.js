function Gallery({ onNext }) {
    const photos = [
        "https://images.unsplash.com/photo-1518199266791-5375a83190b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ];

    return (
        <div className="min-h-screen flex flex-col items-center py-16 px-4 relative z-10 fade-in" data-name="gallery" data-file="views/Gallery.js">
            <h2 className="text-4xl font-bold mb-12 text-center">Memory Gallery</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full mb-16">
                {photos.map((src, idx) => (
                    <div key={idx} className="group relative rounded-xl overflow-hidden shadow-xl aspect-[4/3]">
                        <img src={src} alt={`Memory ${idx + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black bg-opacity-20 transition-opacity opacity-0 group-hover:opacity-100 flex items-center justify-center">
                            <span className="text-white text-4xl">❤️</span>
                        </div>
                    </div>
                ))}
            </div>

            <button onClick={onNext} className="btn-primary">Read My Message</button>
        </div>
    );
}