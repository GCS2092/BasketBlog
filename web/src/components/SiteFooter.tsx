export default function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© 2026 BasketBlog. Tous droits reserves.</p>
        <div className="flex flex-wrap gap-4">
          <a className="hover:text-zinc-700" href="#">
            Mentions legales
          </a>
          <a className="hover:text-zinc-700" href="#">
            Contact
          </a>
          <a className="hover:text-zinc-700" href="#">
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
}
