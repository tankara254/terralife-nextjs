export default function Footer() {
  return (
    <footer className="bg-terra-soil text-white/90 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-10 h-10 bg-terra-green rounded-xl flex items-center justify-center text-white font-bold text-xl">
            T
          </div>
          <span className="font-heading font-semibold text-xl">TerraLife</span>
        </div>

        <p className="max-w-2xl mx-auto mb-6 opacity-80">
          Reviving land. Reconnecting people. Renewing life above ground.
        </p>

        <p className="text-sm opacity-70">
          © {new Date().getFullYear()} TerraLife — Advancing UN SDG 15: Life on Land
        </p>
      </div>
    </footer>
  );
}