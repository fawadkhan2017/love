function ReasonsWhy({ onNext }) {
    const reasons = [
        "Your beautiful smile",
        "Your incredible kindness",
        "The way you look at me",
        "Your comforting support",
        "Your infectious laughter",
        "The gentle warmth of your touch",
        "Because you are my soulmate",
        "The happiness you bring to my life"
    ];

    const [revealed, setRevealed] = React.useState(new Set());

    const toggleReveal = (idx) => {
        const newRevealed = new Set(revealed);
        newRevealed.add(idx);
        setRevealed(newRevealed);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center py-16 px-4 relative z-10 fade-in" data-name="reasons-why" data-file="views/ReasonsWhy.js">
            <h2 className="text-4xl font-bold mb-12 text-center">Reasons Why I Love You</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl w-full mb-16">
                {reasons.map((reason, idx) => (
                    <div 
                        key={idx}
                        onClick={() => toggleReveal(idx)}
                        className={`h-40 rounded-xl cursor-pointer transition-all duration-500 transform hover:-translate-y-2 flex items-center justify-center p-6 text-center text-xl font-bold shadow-md
                            ${revealed.has(idx) ? 'bg-white text-[var(--text-color)]' : 'bg-[var(--primary-color)] text-white'}`}
                    >
                        {revealed.has(idx) ? `❤️ ${reason}` : "Click to reveal"}
                    </div>
                ))}
            </div>

            {revealed.size === reasons.length && (
                <button onClick={onNext} className="btn-primary fade-in">See Our Memories</button>
            )}
        </div>
    );
}