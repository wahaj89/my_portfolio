"use client";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

export const PageTransition = ({ children }) => {
    const pathname = usePathname();

    return (
        <AnimatePresence mode="wait">
            <div key={pathname}>
                <motion.div
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
                    exit={{ opacity: 0 }}
                    className="h-screen w-screen fixed pointer-events-none bg-primary top-0 z-50"
                />

                {children}
            </div>
        </AnimatePresence>
    );
};
export default PageTransition;
