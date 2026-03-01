import { motion } from 'motion/react';
import { 
  Leaf, 
  Box, 
  Truck, 
  Lock, 
  MessageSquare, 
  Layers, 
  Disc, 
  Palette, 
  ShieldCheck, 
  Star,
  Zap,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

const reasons = [
  {
    icon: Leaf,
    title: "SOSTENIBILIDAD MEDIOAMBIENTAL",
    desc: "Los envases flexibles generan un menor impacto medioambiental a lo largo de su ciclo de vida, más de un 60% menos que las alternativas rígidas.",
    color: "bg-emerald-50 text-emerald-600"
  },
  {
    icon: Box,
    title: "USOS MÚLTIPLES",
    desc: "Ideales para alimentos, comida para mascotas, café, té, cosméticos y más. La barrera EVOH protege contra agentes externos.",
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: Truck,
    title: "PRACTICIDAD",
    desc: "La bolsa doypack es flexible y ligera, facilitando el transporte y ocupando menos espacio que las soluciones rígidas.",
    color: "bg-orange-50 text-orange-600"
  },
  {
    icon: Lock,
    title: "CIERRE RESELLABLE",
    desc: "Permite conservar el producto tras la primera apertura, manteniendo la frescura sin necesidad de transferir a otro recipiente.",
    color: "bg-purple-50 text-purple-600"
  },
  {
    icon: MessageSquare,
    title: "COMUNICACIÓN",
    desc: "Una ventana al mundo para atraer consumidores con gráficos llamativos. Posibilidad de ventana transparente para mostrar el contenido.",
    color: "bg-pink-50 text-pink-600"
  },
  {
    icon: Layers,
    title: "TIRADAS PEQUEÑAS",
    desc: "Imprime desde tan solo 50 unidades. Ideal para pruebas de mercado o ediciones limitadas sin desperdicio.",
    color: "bg-indigo-50 text-indigo-600"
  },
  {
    icon: Disc,
    title: "BOBINAS",
    desc: "Personalizamos bobinas para empresas que ya cuentan con sus propias máquinas de envasado automático.",
    color: "bg-slate-50 text-slate-600"
  },
  {
    icon: Palette,
    title: "MULTIGRÁFICO",
    desc: "Pide diferentes diseños en un mismo pedido (mismo tamaño y material) sin costes adicionales gracias a la impresión digital.",
    color: "bg-yellow-50 text-yellow-600"
  },
  {
    icon: ShieldCheck,
    title: "CONSERVACIÓN ÓPTIMA",
    desc: "Termosellables y aptas para vacío. Válvula de desgasificación para café que permite salida de gases sin entrada de aire.",
    color: "bg-cyan-50 text-cyan-600"
  },
  {
    icon: Star,
    title: "MADE IN ITALY",
    desc: "Producción íntegramente italiana en nuestra planta de Romano d'Ezzelino, bajo los más altos estándares de calidad.",
    color: "bg-red-50 text-red-600"
  }
];

const steps = [
  {
    number: "01",
    title: "Configura tu bolsa",
    desc: "Elige tipo (plana o doypack), material, dimensiones y acabados premium."
  },
  {
    number: "02",
    title: "Sube tu diseño",
    desc: "Usa nuestras plantillas para personalizar tu packaging con total libertad creativa."
  },
  {
    number: "03",
    title: "Recibe en 4 días",
    desc: "Producción rápida y entrega directa para que no detengas tu negocio."
  }
];

export default function AboutUs() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-packstyle-green/10 text-packstyle-green text-xs font-bold mb-6 tracking-wider uppercase">
              <Zap size={14} />
              La primera fábrica digital de bolsas
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Packstyle: quiénes somos y qué hacemos
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Packstyle es la primera fábrica digital de bolsas de Europa. Ofrecemos la posibilidad de personalizar tu propio packaging flexible, eligiendo entre bolsas planas y doypack, con dimensiones y acabados que se adaptan a cualquier producto.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 bg-packstyle-green rounded-full p-1">
                  <CheckCircle2 size={16} className="text-white" />
                </div>
                <p className="text-gray-700 font-medium">Personalización total en poco tiempo.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 bg-packstyle-green rounded-full p-1">
                  <CheckCircle2 size={16} className="text-white" />
                </div>
                <p className="text-gray-700 font-medium">Protección avanzada con barrera EVOH.</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-packstyle-green/5 rounded-3xl transform rotate-3"></div>
            <img 
              src="https://picsum.photos/seed/factory/800/600" 
              alt="Packstyle Factory" 
              className="relative rounded-2xl shadow-2xl object-cover w-full h-[400px]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        {/* How it works */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Tener un packaging personalizado es sencillo</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Incluso las empresas más pequeñas pueden presentar sus productos con un packaging profesional gracias a nuestras tiradas cortas.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-gray-50 p-8 rounded-2xl border border-gray-100 relative group hover:bg-white hover:shadow-xl transition-all duration-300"
              >
                <span className="text-6xl font-black text-gray-200 absolute top-4 right-8 group-hover:text-packstyle-green/10 transition-colors">
                  {step.number}
                </span>
                <h4 className="text-xl font-bold text-gray-900 mb-4 relative z-10">{step.title}</h4>
                <p className="text-gray-600 relative z-10">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 10 Reasons Grid */}
        <div>
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">¿Por qué elegir Packstyle?</h3>
            <p className="text-gray-600">10 buenas razones para confiar en nuestro packaging flexible</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {reasons.map((reason, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex flex-col p-6 rounded-2xl border border-gray-100 hover:border-packstyle-green/30 hover:shadow-lg transition-all duration-300 bg-white"
              >
                <div className={`w-12 h-12 rounded-xl ${reason.color} flex items-center justify-center mb-4`}>
                  <reason.icon size={24} />
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-2 leading-tight uppercase tracking-tight">
                  {reason.title}
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {reason.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to action footer */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-12 rounded-3xl bg-packstyle-green text-white text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-64 h-64 bg-black/10 rounded-full blur-3xl"></div>
          
          <h3 className="text-3xl font-bold mb-6 relative z-10">¿Listo para destacar con tu packaging?</h3>
          <p className="text-white/80 mb-8 max-w-xl mx-auto relative z-10">
            Únete a las cientos de marcas que ya confían en Packstyle para proteger y presentar sus productos.
          </p>
          <button className="bg-white text-packstyle-green px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors flex items-center gap-2 mx-auto relative z-10">
            EMPEZAR AHORA <ArrowRight size={18} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
