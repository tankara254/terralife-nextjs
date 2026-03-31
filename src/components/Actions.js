import { TreeDeciduous, Sprout, Leaf, HeartHandshake } from 'lucide-react';

const actions = [
  { icon: TreeDeciduous, title: "Agroforestry Systems", desc: "Integrating trees with crops & livestock for resilient farms" },
  { icon: Sprout, title: "Native Species Reforestation", desc: "Planting climate-appropriate, biodiverse forests" },
  { icon: Leaf, title: "Soil Regeneration Programs", desc: "Compost, cover crops, no-till & microbial restoration" },
  { icon: HeartHandshake, title: "Community Land Trusts", desc: "Securing tenure & collective stewardship" },
];

export default function Actions() {
  return (
    <section id="actions" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl lg:text-5xl font-heading font-bold text-center mb-16 text-terra-soil">
          What We Do
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {actions.map((action, i) => (
            <div
              key={i}
              className="bg-terra-cream rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-terra-sand hover:-translate-y-2"
            >
              <div className="w-14 h-14 bg-terra-moss/20 rounded-xl flex items-center justify-center mb-6">
                <action.icon className="w-8 h-8 text-terra-green" />
              </div>
              <h3 className="text-xl lg:text-2xl font-heading font-semibold mb-4 text-terra-soil">
                {action.title}
              </h3>
              <p className="text-terra-soil/80 leading-relaxed">
                {action.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}