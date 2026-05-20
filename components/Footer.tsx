export default function Footer() {
  return (
    <footer className="bg-pcd-purple text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 flex items-center">
              PCD <span className="ml-2 w-6 h-6 bg-pcd-yellow text-pcd-purple rounded-full text-xs flex items-center justify-center">2.0</span>
            </h3>
            <p className="text-pcd-white/80 max-w-sm">
              Discovering purpose, aligning careers with divine vision, and living intentionally.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4 text-pcd-yellow">Connect</h4>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition cursor-pointer">
                Ig
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition cursor-pointer">
                Tw
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition cursor-pointer">
                Fb
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-pcd-yellow">Newsletter</h4>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="px-4 py-2 rounded-md text-gray-900 w-full focus:outline-none focus:ring-2 focus:ring-pcd-yellow"
              />
              <button 
                type="submit" 
                className="bg-pcd-yellow text-pcd-purple font-bold px-4 py-2 rounded-md hover:bg-pcd-yellow-hover transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-8 text-center text-pcd-white/60 text-sm">
          <p>&copy; {new Date().getFullYear()} Purpose and Career Development (PCD). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
