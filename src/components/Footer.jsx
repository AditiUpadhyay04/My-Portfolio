function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-8 text-white sm:px-10 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Aditi Upadhyay. All rights reserved.
        </p>

        <p className="text-sm text-gray-600">
          Built with React & Tailwind CSS.
        </p>

      </div>
    </footer>
  );
}

export default Footer;