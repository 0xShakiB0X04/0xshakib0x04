import Link from "next/link";
import { useRouter } from "next/router";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface NavLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  className?: string;
  activeClassName?: string;
  pendingClassName?: string; // not used but kept for compatibility
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ href, className, activeClassName, pendingClassName, ...props }, ref) => {
    const router = useRouter();
    const isActive = router.pathname === href;

    return (
      <Link href={href} passHref legacyBehavior>
        <a
          ref={ref}
          className={cn(className, isActive && activeClassName)}
          {...props}
        />
      </Link>
    );
  },
);

NavLink.displayName = "NavLink";

export { NavLink };
