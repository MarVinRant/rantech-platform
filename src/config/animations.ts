export const animationConfig = {
  durations: {
    fast: 0.16,
    base: 0.28,
    slow: 0.64
  },
  eases: {
    standard: "power2.out",
    emphasized: "power3.out",
    exit: "power2.in"
  },
  scrollTrigger: {
    start: "top 80%",
    once: true
  }
} as const;
