  <script>
        // Ensure GSAP plugins are ready
        gsap.registerPlugin(ScrollTrigger);

        // 1. Create the Master Timeline
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".gallery-container",
                start: "top top",   // Start when top of container hits top of screen
                end: "+=4000",      // Scroll for 4000px (make it feel long/heavy)
                scrub: 1,           // 1 second delay creates "weight"
                pin: true,          // Locks the screen in place
                anticipatePin: 1
            }
        });

        // 2. Step 1: Open the Circle & Explode the Text
        tl.to(".mask-wrapper", {
            clipPath: "circle(100% at 50% 50%)", // Open fully
            duration: 2,
            ease: "power2.inOut"
        }, "start")
        
        .to(".text-svg", {
            scale: 3,         // Zoom text out towards user
            opacity: 0,       // Fade it out
            rotation: 90,     // Spin it
            duration: 2,
            ease: "power2.inOut"
        }, "start");

        // 3. Step 2: Slide to Eagle (Smoothly)
        // Moves the strip up by 100vh (showing 2nd image)
        tl.to(".image-strip", {
            y: "-100vh",
            duration: 3,
            ease: "power1.inOut"
        });

        // 4. Step 3: Slide to Jaguar (Assertive)
        // Moves strip up by 200vh (showing 3rd image)
        tl.to(".image-strip", {
            y: "-200vh",
            duration: 5,         // Longer duration for weight
            ease: "power4.out"   // Heavy "thud" stop
        });

    </script>