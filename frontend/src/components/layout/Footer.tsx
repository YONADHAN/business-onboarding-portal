interface FooterProps {
  containerClassName: string;
}

export const Footer = ({ containerClassName }: FooterProps) => (
  <footer className="border-t border-divider">
    <div className={`mx-auto px-4 py-6 text-xs text-ink-muted sm:px-6 ${containerClassName}`}>
      © 2026 Business Onboarding Portal
    </div>
  </footer>
);
