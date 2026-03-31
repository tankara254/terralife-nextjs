const impact = [
  { value: "1.4 M", label: "Trees Planted" },
  { value: "38,200 ha", label: "Land Restored" },
  { value: "9,400", label: "Farmers Trained" },
  { value: "27", label: "Species Protected" },
];

export default function Impact() {
  return (
    <section className="py-20 lg:py-28 bg-terra-sand/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-16 text-terra-soil">
          Living <span className="text-terra-green">Proof</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14">
          {impact.map((item, i) => (
            <div key={i} className="space-y-3">
              <div className="text-5xl lg:text-6xl font-heading font-bold text-terra-green">
                {item.value}
              </div>
              <div className="text-lg lg:text-xl text-terra-soil/80">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}