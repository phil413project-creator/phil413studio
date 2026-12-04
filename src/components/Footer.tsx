export default function Footer() {
  return (
    <footer className="bg-black text-white/40 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div className="text-sm font-medium">
          &copy; {new Date().getFullYear()} phil413. All rights reserved.
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium">
          <a 
            href="https://www.threads.com/@phil413studio_?igshid=NTc4MTIwNjQ2YQ==" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-white transition-colors"
          >
            Threads @phil413studio_
          </a>
          <a 
            href="https://www.threads.com/@phil413gospel?igshid=NTc4MTIwNjQ2YQ==" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-white transition-colors"
          >
            Threads @phil413gospel
          </a>
        </div>
      </div>
    </footer>
  );
}
