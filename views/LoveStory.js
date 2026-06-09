function LoveStory({ onNext }) {
    const events = [
        { date: "The Beginning", text: "When our eyes first met..." },
        { date: "Our First Date", text: "The moment I knew you were special." },
        { date: "The Proposal", text: "Saying yes to forever." },
        { date: "Today", text: "Loving you more than ever." }
    ];

    return (
        <div className="min-h-screen flex flex-col items-center py-16 px-4 relative z-10 fade-in" data-name="love-story" data-file="views/LoveStory.js">
            <h2 className="text-4xl font-bold mb-12 text-center">Our Love Story</h2>
            
            <div className="w-full max-w-2xl relative mb-16">
                <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[var(--primary-color)] opacity-30"></div>
                
                {events.map((event, idx) => (
                    <div key={idx} className={`flex items-center w-full mb-8 ${idx % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                        <div className={`w-5/12 ${idx % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-[var(--secondary-color)]">
                                <h3 className="font-bold text-[var(--primary-color)] text-xl mb-2">{event.date}</h3>
                                <p>{event.text}</p>
                            </div>
                        </div>
                        <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white border-2 border-[var(--primary-color)] rounded-full flex items-center justify-center shadow-md">
                            <span className="text-xs">❤️</span>
                        </div>
                    </div>
                ))}
            </div>

            <button onClick={onNext} className="btn-primary">Continue Our Journey</button>
        </div>
    );
}