import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { useState, useEffect } from "react";

const FLEET = [
  {
    id: "porsche",
    brand: "PORSCHE",
    model: "911 Carrera",
    price: "$350 / DAY",
    speed: "0-60 in 3.2s",
    isRigged: true,
    chassis: "/porsche_chassis.png",
    wheel: "/porsche_wheel.png"
  },
  {
    id: "mercedes",
    brand: "MERCEDES",
    model: "Maybach S-Class",
    price: "$450 / DAY",
    speed: "0-60 in 4.7s",
    isRigged: true,
    chassis: "/assets/mercedes-body.png",
    wheel: "/assets/mercedes-onlywheels.png"
  },
  {
    id: "audi",
    brand: "AUDI",
    model: "RS7",
    price: "$280 / DAY",
    speed: "0-60 in 3.5s",
    image: "/audi_hero.png"
  }
];

export function HeroSection() {
  const [[page, direction], setPage] = useState([0, 0]);
  const currentIndex = page;
  const CAR_VERTICAL_OFFSET = -90;

  const dragX = useMotionValue(0);
  // Map horizontal drag [-200, 200] to steering wheel rotation [-90deg, 90deg]
  const wheelRotation = useTransform(dragX, [-200, 200], [-90, 90]);

  // Custom Cursor tracking
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [isHoveringWheel, setIsHoveringWheel] = useState(false);

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener("mousemove", updateCursor);
    return () => window.removeEventListener("mousemove", updateCursor);
  }, [cursorX, cursorY]);

  const activeCar = FLEET[currentIndex];

  const paginate = (newDirection: number) => {
    let nextIndex = currentIndex + newDirection;
    if (nextIndex < 0) nextIndex = FLEET.length - 1;
    if (nextIndex >= FLEET.length) nextIndex = 0;
    setPage([nextIndex, newDirection]);
  };

  const handleDragEnd = (_event: any, info: any) => {
    const threshold = 80;
    if (info.offset.x > threshold) {
      paginate(-1);
    } else if (info.offset.x < -threshold) {
      paginate(1);
    }
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-white flex flex-col justify-between pt-24 pb-12 cursor-none">
      
      {/* Custom Tactile Cursor */}
      <motion.div 
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[999] flex items-center justify-center border border-gray-400 mix-blend-difference"
        style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-50%" }}
        animate={{ 
          width: isHoveringWheel ? 64 : 16, 
          height: isHoveringWheel ? 64 : 16,
          backgroundColor: isHoveringWheel ? "rgba(255,255,255,0.1)" : "transparent" 
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        {isHoveringWheel && <span className="text-[8px] font-black text-white uppercase tracking-widest">Drag</span>}
      </motion.div>

      {/* Background and Car Viewport */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        
        {/* Giant Background Brand Text (Static, only fades) */}
        <AnimatePresence mode="wait">
          <motion.h1
            key={currentIndex + "-text"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute top-[20%] md:top-[25%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-[14vw] md:text-[11vw] font-black text-gray-400 tracking-widest leading-none whitespace-nowrap z-0 select-none uppercase drop-shadow-sm"
          >
            {activeCar.brand}
          </motion.h1>
        </AnimatePresence>

        {/* The Cars (Drive-through racing physics) */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentIndex + "-car"}
            custom={direction}
            variants={{
              enter: (dir: number) => {
                // For rigged car, we use pure CSS keyframes on the inner container
                // We physically map y: CAR_VERTICAL_OFFSET via Framer Motion to prevent CSS override conflicts
                if (activeCar.isRigged) return { opacity: 1, y: CAR_VERTICAL_OFFSET };
                
                return {
                  x: dir > 0 ? "100vw" : "-100vw",
                  skewX: dir > 0 ? -15 : 15,
                  opacity: 0,
                  y: CAR_VERTICAL_OFFSET
                };
              },
              center: {
                x: 0,
                skewX: 0,
                opacity: 1,
                y: CAR_VERTICAL_OFFSET,
                transition: { type: "spring", mass: 1, damping: 18, stiffness: 80, delay: 0.1 }
              },
              exit: (dir: number) => {
                if (activeCar.isRigged) return { opacity: 0, y: CAR_VERTICAL_OFFSET };

                return {
                  x: dir > 0 ? "-100vw" : "100vw",
                  skewX: dir > 0 ? 15 : -15,
                  opacity: 0,
                  y: CAR_VERTICAL_OFFSET,
                  transition: { duration: 0.3, ease: "easeIn" }
                };
              }
            }}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            {activeCar.isRigged ? (
              // The Rigged Composite Component (Chassis + Wheels)
              <div className="car-position-wrapper drop-shadow-2xl">
                {activeCar.id === "mercedes" ? (
                  <div className="mercedes-rig">
                    <img
                      className="mercedes-wheels-layer"
                      src="/assets/mercedes-onlywheels.png"
                      alt="Mercedes wheels"
                    />
                    <img
                      className="mercedes-body-layer"
                      src="/assets/mercedes-body.png"
                      alt="Mercedes Maybach body"
                    />
                  </div>
                ) : (
                  <div className={`car-rig ${activeCar.id}-rig`}>
                    <img className="chassis-base" src={activeCar.chassis} alt={`${activeCar.brand} chassis`} />

                    <div className={`wheel-slot ${activeCar.id}-rear-wheel-slot`}>
                      <img className="wheel-img" src={activeCar.wheel} alt="Rear wheel" />
                    </div>

                    <div className={`wheel-slot ${activeCar.id}-front-wheel-slot`}>
                      <img className="wheel-img" src={activeCar.wheel} alt="Front wheel" />
                    </div>

                    <img className={`arch-overlay ${activeCar.id}-arch-overlay`} src={activeCar.chassis} alt="" />
                  </div>
                )}
              </div>
            ) : (
              // Standard Static Car Image
              <img 
                src={activeCar.image} 
                alt={activeCar.brand} 
                className="absolute inset-0 w-full h-full object-cover mix-blend-darken pointer-events-none z-10"
              />
            )}

            {/* Light Sweep Effect (Showroom Glare) */}
            <motion.div
              initial={{ x: "-100%", skewX: -20 }}
              animate={{ x: "200%", skewX: -20 }}
              transition={{ duration: 1.2, ease: "easeInOut", delay: activeCar.isRigged ? 0.8 : 0.4 }}
              className="absolute top-0 bottom-0 w-1/3 z-20 pointer-events-none"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1) 40%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0.1) 60%, transparent)"
              }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Rental Specs (Smoked Glassmorphism) */}
      <div className="absolute inset-0 z-20 container mx-auto px-8 lg:px-16 pb-[15vh] flex justify-end items-end pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCar.id + "-specs"}
            initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            exit={{ opacity: 0, filter: "blur(10px)", y: -10 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="relative overflow-hidden bg-[#0a0f1c]/80 backdrop-blur-[50px] rounded-2xl p-6 shadow-[0_32px_64px_rgba(0,0,0,0.4)] border border-white/10 w-64 pointer-events-auto"
          >
            {/* Internal Top Glow */}
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
            
            <h3 className="relative font-bold text-2xl text-white mb-1 tracking-wider">{activeCar.brand}</h3>
            <p className="relative text-gray-400 font-medium mb-6 text-xs tracking-wide">{activeCar.model}</p>
            
            <div className="relative flex flex-col gap-5 mb-6">
              <div className="flex flex-col gap-1">
                <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-gray-500">Daily Rate</span>
                <span className="font-medium text-lg text-white tracking-wide">{activeCar.price}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-gray-500">Performance</span>
                <span className="font-medium text-base text-white tracking-wide">{activeCar.speed}</span>
              </div>
            </div>
            
            <button className="relative w-full bg-white/5 hover:bg-white/15 text-white py-3 rounded-xl font-bold tracking-widest uppercase text-[10px] transition-all duration-300 shadow-lg active:scale-95 border border-white/10">
              Reserve Now
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive Steering Wheel (Half-shown at bottom) */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[35%] z-30 flex flex-col items-center w-[500px] pointer-events-none">
        
        {/* Minimalist Instructional Text */}
        <p className="absolute -top-6 text-xs uppercase font-black tracking-[0.4em] text-white bg-black/40 backdrop-blur-md px-5 py-2 rounded-full drop-shadow-lg z-40 whitespace-nowrap border border-white/10">
          Steer the wheel
        </p>
        
        <div className="relative flex items-center justify-center w-full pointer-events-auto">
          {/* The Draggable Wheel Image */}
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={handleDragEnd}
            onHoverStart={() => setIsHoveringWheel(true)}
            onHoverEnd={() => setIsHoveringWheel(false)}
            style={{ x: dragX, rotate: wheelRotation }}
            className="w-[350px] h-[350px] relative origin-center rounded-full"
          >
            <img 
              src="/steeringwheel.png" 
              alt="Steering Wheel" 
              className="w-full h-full object-contain pointer-events-none drop-shadow-2xl"
              draggable="false"
            />
          </motion.div>
        </div>
      </div>
      
    </section>
  );
}
