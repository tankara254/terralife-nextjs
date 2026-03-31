export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-terra-cream via-terra-sand to-terra-beige overflow-hidden">
      <div className="absolute inset-0 opacity-15 bg-grain"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold mb-6 text-terra-soil">
          TerraLife
        </h1>
        <p className="text-xl sm:text-2xl lg:text-3xl max-w-4xl mx-auto mb-12 text-terra-soil/90">
          Healing the soil. Reviving biodiversity. Securing life on land.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button className="bg-terra-green text-white px-8 py-4 rounded-lg font-medium text-lg hover:bg-terra-soil transition shadow-lg">
            Plant With Us
          </button>
          <button className="border-2 border-terra-green text-terra-green px-8 py-4 rounded-lg font-medium text-lg hover:bg-terra-green/10 transition">
            Restore Land
          </button>
        </div>
      </div>
    </section>
  );
}