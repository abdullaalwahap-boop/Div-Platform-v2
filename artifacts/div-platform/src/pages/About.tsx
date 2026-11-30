import { motion } from "framer-motion"
import { ShieldAlert, Zap, Cpu, Leaf } from "lucide-react"

export function About() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Manifesto</h1>
          <p className="text-xl text-muted-foreground font-mono leading-relaxed">
            We are building a sanctuary for real code. <br className="hidden md:block"/>
            Because some problems require a human mind.
          </p>
        </motion.div>

        <div className="space-y-24">
          <motion.section 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="prose prose-invert prose-lg max-w-none"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-primary/10 rounded-lg text-primary">
                <ShieldAlert size={28} />
              </div>
              <h2 className="text-3xl font-display m-0">Why Human Developers?</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              AI generators are impressive until they aren't. They can miss the context behind a request, and they rarely question whether a feature is the right one to build.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Humans read between the lines. A real developer will ask you <em>why</em> you need a feature before they build it, often finding a simpler, cheaper way to solve your underlying business problem. Div connects you with people who care about the craft of software.
            </p>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="prose prose-invert prose-lg max-w-none"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-destructive/10 rounded-lg text-destructive">
                <Leaf size={28} aria-hidden="true" />
              </div>
              <h2 className="text-3xl font-display m-0">Why It Matters to Us</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Large AI data centers use a lot of electricity and water, and their environmental footprint is a topic of public debate. This prototype does not quote specific figures, because we have not added sources for them yet.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our position is simple: when a project needs judgment, context and accountability, a person is often the better fit. This is an opinion of the Div team, not a research finding.
            </p>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="prose prose-invert prose-lg max-w-none bg-card p-8 md:p-12 rounded-2xl border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 text-primary/10 pointer-events-none">
              <Cpu size={120} />
            </div>
            <h2 className="text-3xl font-display m-0 mb-6 text-foreground relative z-10">Our Mission</h2>
            <p className="text-xl text-primary font-mono mb-8 relative z-10">
              Keep work personal. Keep it affordable. Keep it human.
            </p>
            <p className="text-muted-foreground leading-relaxed relative z-10 m-0">
              Div exists to counterbalance the sterile, industrialized generation of code. We provide a platform where businesses can find skilled craftspeople who actually show up for them. Real understanding, real personality, and real skill.
            </p>
          </motion.section>
        </div>
      </div>
    </div>
  )
}
