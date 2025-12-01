"use client";

import { motion, MotionProps } from "framer-motion";
import { useEffect, useState } from "react";

type SafeMotionProps = MotionProps & {
  children: React.ReactNode;
};

export function SafeMotion({ children, ...props }: SafeMotionProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    // Return a regular div when not on client
    if (props.className) {
      return <div className={props.className}>{children}</div>;
    }
    return <div>{children}</div>;
  }

  // Render the motion component on the client
  return (
    <motion.div {...props}>
      {children}
    </motion.div>
  );
}

export function SafeMotionDiv({ children, ...props }: SafeMotionProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    // Return a regular div when not on client
    if (props.className) {
      return <div className={props.className}>{children}</div>;
    }
    return <div>{children}</div>;
  }

  // Render the motion component on the client
  return (
    <motion.div {...props}>
      {children}
    </motion.div>
  );
}