import { useEffect, useRef } from "react";

export default function SpaceBackground () {
    const canvasRef = useRef (null);

    useEffect (() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext ("2d");
        let animationFrameId;
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const prefersReducedMotion = window.matchMedia ("(prefers-reduced-motion: reduce)").matches;
    
        const starCount = 180;
        const stars = Array.from ({ length: starCount }, () => ({
            x: Math.random (),
            y: Math.random (),
            radius: Math.random () * 1.4 + 0.3,
            alpha: Math.random (),
            speed: Math.random () * 0.015 + 0.005,
            direction: Math.random () > 0.5 ? 1 : -1,
        }));

        const emberCount = 30;
        const embers = Array.from ({ length: emberCount }, () => ({
            x: Math.random () * width,
            y: height + Math.random () * height * 0.5,
            radius: Math.random () * 2 + 0.8,
            speedY: Math.random () * 0.6 + 0.25,
            speedX: (Math.random () - 0.5) * 0.3,
            alpha: Math.random () * 0.7 + 0.2,
        }));

        const handleResize = () => {
            const newWidth = canvas.width = window.innerWidth;
            const newHeight = canvas.height = window.innerHeight;

            embers.forEach (ember => {
                ember.x = (ember.x / width) * newWidth;
                ember.y = (ember.y / height) * newHeight;
            });

            width = canvas.width = newWidth;
            height = canvas.height = newHeight;
        };

        window.addEventListener ("resize", handleResize);
    
        const render = () => {
            context.clearRect (0, 0, width, height);

            stars.forEach (star => {
                if (!prefersReducedMotion) {
                    star.alpha += star.speed * star.direction;
                    if (star.alpha >= 1 || star.alpha <= 0.15) {
                        star.direction *= -1;
                    }
                }
                context.beginPath ();
                context.arc (star.x * width, star.y * height, star.radius, 0, Math.PI * 2);
                context.fillStyle = `rgba(244, 236, 216, ${star.alpha})`;
                context.fill ();
            });

            if (!prefersReducedMotion) {
                embers.forEach (ember => {
                    ember.y -= ember.speedY;
                    ember.x += ember.speedX + Math.sin (ember.y * 0.015) * 0.2;

                    if (ember.y < -10) {
                        ember.y = height + 10;
                        ember.x = Math.random () * width;
                    }

                    context.beginPath ();
                    context.arc (ember.x, ember.y, ember.radius, 0, Math.PI * 2);
                    context.fillStyle = `rgba(255, 126, 41, ${ember.alpha})`;
                    context.shadowBlur = 8;
                    context.shadowColor = "#f59e0b";
                    context.fill();
                    context.shadowBlur = 0;
                });
            }

            animationFrameId = requestAnimationFrame (render);
        };

        render ();

        return () => {
            window.removeEventListener ("resize", handleResize);
            cancelAnimationFrame (animationFrameId);
        }
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden bg-background" aria-hidden="true">
            <div className="absolute inset-x-0 bottom-0 h-[45vh] bg-campfire-glow"/>
            <canvas ref={canvasRef} className="block w-full h-full"/>
        </div>
    )
}