import { Link } from "wouter";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <div className="text-center space-y-6 max-w-md border border-neon-pink p-8 relative">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-background px-4">
            <AlertTriangle className="w-12 h-12 text-neon-pink" />
        </div>
        
        <h1 className="text-8xl font-display font-black text-white mb-2">404</h1>
        <p className="font-mono text-muted-foreground text-lg uppercase tracking-widest">
          System Failure: Sector Not Found
        </p>
        
        <div className="pt-8">
            <Link href="/" className="inline-block px-8 py-3 bg-white text-black font-bold uppercase hover:bg-neon-pink hover:text-white transition-colors duration-200">
            Return to Base
            </Link>
        </div>
      </div>
    </div>
  );
}
