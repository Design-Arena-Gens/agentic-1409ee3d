export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-white font-semibold mb-2">Future Vision</h3>
            <p className="text-zinc-400 text-sm">Uttar Pradesh?s most advanced gaming zone.</p>
            <p className="text-zinc-400 text-sm">Sanjay Place, Agra</p>
            <a href="tel:+917055008186" className="text-neon-blue underline">+91 7055008186</a>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-2">Follow</h3>
            <ul className="text-zinc-400 text-sm space-y-1">
              <li><a className="hover:text-white" href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a className="hover:text-white" href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a></li>
              <li><a className="hover:text-white" href="https://www.youtube.com" target="_blank" rel="noreferrer">YouTube</a></li>
            </ul>
          </div>
          <div id="contact">
            <h3 className="text-white font-semibold mb-2">Find Us</h3>
            <div className="aspect-video w-full overflow-hidden rounded-md border border-white/10">
              <iframe
                title="Future Vision Map"
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Sanjay%20Place%2C%20Agra&output=embed"
              />
            </div>
          </div>
        </div>
        <div className="mt-8 text-xs text-zinc-500">? {new Date().getFullYear()} Future Vision. All rights reserved.</div>
      </div>
    </footer>
  );
}
