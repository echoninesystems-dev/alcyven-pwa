import { Link } from 'react-router-dom';

export default function Footer({ className = '' }: { className?: string }) {
  return (
    <footer className={`text-muted text-[10px] flex flex-wrap gap-x-4 gap-y-1 ${className}`}>
      <Link to="/privacy" className="hover:text-textSub transition-colors">Privacy Policy</Link>
      <Link to="/terms"   className="hover:text-textSub transition-colors">Terms of Service</Link>
      <Link to="/privacy" className="hover:text-textSub transition-colors">Do Not Sell My Personal Information</Link>
      <span className="text-muted">EchoNine Systems LLC</span>
    </footer>
  );
}
