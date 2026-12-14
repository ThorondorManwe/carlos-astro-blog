import { useEffect, useState } from "react";

export default function RoleRotator({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !roles || roles.length <= 1) return;

    const timer = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [roles]);

  return (
    <span className="role" key={roleIndex}>
      {roles[roleIndex]}
    </span>
  );
}
