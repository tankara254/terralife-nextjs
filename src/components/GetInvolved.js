import Button from '@/components/ui/Button';

export default function GetInvolved() {
  return (
    <section id="get-involved" className="py-20 lg:py-28 bg-gradient-to-br from-terra-moss/20 to-terra-cream">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6 text-terra-soil">
          Grow With Us
        </h2>
        <p className="text-xl lg:text-2xl max-w-3xl mx-auto mb-10 text-terra-soil/90">
          Plant trees. Restore land. Support farmers. Protect biodiversity — your action counts.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Button size="lg">Plant Trees Now</Button>
          <Button variant="outline" size="lg">Volunteer or Donate</Button>
        </div>
      </div>
    </section>
  );
}