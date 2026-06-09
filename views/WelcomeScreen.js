function WelcomeScreen({ onNext }) {
    const [buttonPos, setButtonPos] = React.useState({ x: 0, y: 0 });
    const [hoverCount, setHoverCount] = React.useState(0);

    const handleHover = () => {
        if (hoverCount < 5) {
            setButtonPos({
                x: (Math.random() - 0.5) * 300,
                y: (Math.random() - 0.5) * 300
            });
            setHoverCount(prev => prev + 1);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center relative z-10 fade-in text-center p-4" data-name="welcome-screen" data-file="views/WelcomeScreen.js">
            <h1 className="text-4xl md:text-6xl mb-12 font-bold text-[var(--text-color)]">To the Love of My Life ❤️</h1>
            
            <div className="relative h-32 w-full flex justify-center items-center">
                <button 
                    onClick={onNext}
                    onMouseEnter={handleHover}
                    className="btn-primary absolute transition-all duration-200"
                    style={{
                        transform: `translate(${buttonPos.x}px, ${buttonPos.y}px)`
                    }}
                >
                    Click Here, My Love
                </button>
            </div>
            {hoverCount >= 5 && (
                <p className="mt-8 text-sm opacity-70">Okay, okay, you can click it now 😉</p>
            )}
        </div>
    );
}