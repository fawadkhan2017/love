function FloatingHearts({ count = 15 }) {
    const colors = ['text-[#ff4d6d]', 'text-[#ff7b93]', 'text-[#ff1a40]', 'text-[#ff8fa3]'];
    const hearts = Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        animationDuration: 3 + Math.random() * 7,
        delay: Math.random() * 5,
        size: 15 + Math.random() * 35,
        colorClass: colors[Math.floor(Math.random() * colors.length)],
        opacity: 0.3 + Math.random() * 0.5
    }));

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" data-name="floating-hearts" data-file="components/FloatingHearts.js">
            {hearts.map(heart => (
                <div 
                    key={heart.id}
                    className={`absolute ${heart.colorClass} floating`}
                    style={{ opacity: heart.opacity }}
                    style={{
                        left: `${heart.left}%`,
                        bottom: '-50px',
                        animationDuration: `${heart.animationDuration}s`,
                        animationDelay: `${heart.delay}s`,
                        fontSize: `${heart.size}px`
                    }}
                >
                    ❤️
                </div>
            ))}
        </div>
    );
}