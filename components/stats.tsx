import { AnimateOnScroll } from "./animate-on-scroll"

export function Stats() {
  const stats = [
    { value: "$50K+", label: "Paid to Players" },
    { value: "500+", label: "Active Members" },
    { value: "24/7", label: "Support Available" },
    { value: "100%", label: "Payout Rate" },
  ]

  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <AnimateOnScroll direction="scale">
          <div className="card-float p-8 md:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-primary/10 rounded-full blur-[80px]" />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold stat-highlight mb-2">{stat.value}</div>
                  <div className="text-muted-foreground font-medium text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
