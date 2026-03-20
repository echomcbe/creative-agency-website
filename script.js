const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    lerp: 0.05
});

lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((time)=>{ lenis.raf(time * 1000) })
gsap.ticker.lagSmoothing(0)
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor Trail
const cursor = document.querySelector('.cursor-dot');
const t1 = document.querySelector('.t1');
const t2 = document.querySelector('.t2');
const t3 = document.querySelector('.t3');

let mX = 0, mY = 0;
document.addEventListener('mousemove', (e) => {
    mX = e.clientX;
    mY = e.clientY;
    
    cursor.style.left = mX + 'px'; cursor.style.top = mY + 'px';
    t1.style.left = mX + 'px'; t1.style.top = mY + 'px';
    t2.style.left = mX + 'px'; t2.style.top = mY + 'px';
    t3.style.left = mX + 'px'; t3.style.top = mY + 'px';
});

// Cursor Interactions
document.querySelectorAll('a, .glitch-hover, .case-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
        gsap.to(cursor, { scale: 3, duration: 0.2, backgroundColor: 'transparent', border: '1px solid #111' });
        t1.style.opacity = '0'; t2.style.opacity = '0'; t3.style.opacity = '0';
    });
    el.addEventListener('mouseleave', () => {
        gsap.to(cursor, { scale: 1, duration: 0.2, backgroundColor: '#111', border: 'none' });
        t1.style.opacity = '1'; t2.style.opacity = '1'; t3.style.opacity = '0.5';
    });
});

// Hero Animation
const tl = gsap.timeline();
tl.to('.word', { y: '0%', duration: 1.5, stagger: 0.1, ease: 'power4.out', delay: 0.5 })
  .fromTo('.fade-up', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }, "-=1");

// Parallax Images
gsap.utils.toArray('.case-item').forEach(item => {
    const imgInner = item.querySelector('.img-inner');
    const title = item.querySelector('.case-title');
    const number = item.querySelector('.case-number');
    
    // Parallax
    gsap.to(imgInner, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });

    // Chaos scaling slightly for title
    gsap.fromTo(title, 
        { scale: 0.8, opacity: 0, x: (item.classList.contains('reverse') ? -50 : 50) },
        {
            scale: 1, opacity: 1, x: 0,
            duration: 1.2,
            ease: 'elastic.out(1, 0.7)',
            scrollTrigger: {
                trigger: item,
                start: "top 75%"
            }
        }
    );
});
