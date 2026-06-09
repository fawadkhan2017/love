function SpecialMessage({ onNext }) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center py-16 px-4 relative z-10 fade-in" data-name="special-message" data-file="views/SpecialMessage.js">
            
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl max-w-2xl w-full text-center relative border-2 border-[var(--secondary-color)]">
                <div className="absolute -top-6 left-1/2 pulse-heart text-6xl drop-shadow-lg">💌</div>
                
                <h2 className="text-3xl font-bold mb-8 text-[var(--primary-color)]">My Love,</h2>
                
                <div className="space-y-6 text-lg leading-relaxed text-gray-700 font-serif">
                    <p>
                        Every day with you is the most beautiful chapter of my life. You are my happiness, my peace, and my greatest blessing. Thank you for filling my world with love, laughter, and endless memories.
                    </p>
                    <p>
                        No matter where life takes us, my heart will always belong to you.
                    </p>
                    <p className="font-bold text-xl text-[var(--primary-color)] pt-4">
                        I love you today, tomorrow, and forever. ❤️
                    </p>
                </div>
            </div>

            <div className="mt-12">
                <button onClick={onNext} className="btn-primary">One Last Question...</button>
            </div>
        </div>
    );
}