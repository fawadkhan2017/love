function HeartTrail() {
    const [trail, setTrail] = React.useState([]);

    React.useEffect(() => {
        let lastTime = 0;
        
        const handleMouseMove = (e) => {
            const now = Date.now();
            if (now - lastTime < 60) return; // Throttle trail generation
            lastTime = now;
            
            const newHeart = { 
                id: now, 
                x: e.clientX, 
                y: e.clientY,
                size: 10 + Math.random() * 15
            };
            
            setTrail(prev => [...prev.slice(-10), newHeart]);
            
            setTimeout(() => {
                setTrail(prev => prev.filter(h => h.id !== now));
            }, 1000);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" data-name="heart-trail" data-file="components/HeartTrail.js">
            {trail.map(h => (
                <div 
                    key={h.id} 
                    className="absolute text-[var(--primary-color)] trail-anim drop-shadow-md"
                    style={{ 
                        left: h.x, 
                        top: h.y, 
                        fontSize: `${h.size}px`
                    }}
                >
                    ❤️
                </div>
            ))}
        </div>
    );
}