function FinalScreen() {
    const [accepted, setAccepted] = React.useState(false);
    const [maybePos, setMaybePos] = React.useState({ x: 0, y: 0 });

    const handleHoverMaybe = () => {
        setMaybePos({
            x: (Math.random() - 0.5) * 400,
            y: (Math.random() - 0.5) * 400
        });
    };

    if (accepted) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 relative z-10 fade-in text-center" data-name="final-accepted" data-file="views/FinalScreen.js">
                <div className="text-6xl md:text-8xl mb-8 floating">🎆🎇</div>
                <h1 className="text-5xl md:text-7xl font-bold text-[var(--primary-color)] mb-4">Yay! I knew it! ❤️🥰</h1>
                <p className="text-2xl mt-4">I love you so much!</p>
                
                {/* Simulated fireworks/confetti */}
                {Array.from({ length: 30 }).map((_, i) => (
                    <div key={i} className="absolute w-2 h-2 bg-pink-500 rounded-full" style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animation: `float ${2 + Math.random() * 3}s infinite`
                    }}></div>
                ))}
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 relative z-10 fade-in text-center" data-name="final-question" data-file="views/FinalScreen.js">
            <h1 className="text-4xl md:text-6xl font-bold mb-16 text-[var(--text-color)]">Will You Love Me Forever? ❤️</h1>
            
            <div className="flex flex-col md:flex-row gap-8 items-center justify-center relative w-full max-w-lg h-40">
                <button 
                    onClick={() => setAccepted(true)}
                    className="bg-[var(--primary-color)] text-white px-10 py-4 rounded-full font-bold text-2xl shadow-xl hover:shadow-2xl transition-transform transform hover:scale-110 z-20"
                >
                    Yes, Forever ❤️
                </button>

                <button 
                    onMouseEnter={handleHoverMaybe}
                    className="absolute bg-gray-400 text-white px-8 py-3 rounded-full font-bold text-lg shadow-md transition-all duration-200 z-20"
                    style={{
                        transform: `translate(${maybePos.x}px, ${maybePos.y}px)`
                    }}
                >
                    Maybe 😅
                </button>
            </div>
        </div>
    );
}