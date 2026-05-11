import { useState, useMemo, useEffect } from 'react';
import { Search, SlidersHorizontal, ArrowUpRight, Leaf, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import RecipeCard from './components/RecipeCard';
import RecipeModal from './components/RecipeModal';
import HealthyPlateSection from './components/HealthyPlateSection';
import WeeklyPlanner from './components/WeeklyPlanner';
import { recipes, type Recipe } from './data/recipes';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  // Sync scroll lock when modal is open
  useEffect(() => {
    if (selectedRecipe) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedRecipe]);

  const categories = useMemo(() => {
    const allTags = recipes.flatMap(r => r.etiquetas);
    return ['Todos', ...Array.from(new Set(allTags))];
  }, []);

  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = recipe.nombre.toLowerCase().includes(searchLower) ||
                           recipe.ingredientes.some(ing => ing.toLowerCase().includes(searchLower)) ||
                           recipe.etiquetas.some(tag => tag.toLowerCase().includes(searchLower));
      const matchesCategory = selectedCategory === 'Todos' || recipe.etiquetas.includes(selectedCategory);
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-12 md:py-20 overflow-hidden">
        {/* Hero Section */}
        <div className="relative mb-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-full text-primary text-[10px] font-bold uppercase tracking-widest mb-8 border border-secondary"
          >
            <Sparkles className="w-3 h-3 text-primary" />
            <span>Nuevas necesidades nutricionales</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-4xl md:text-8xl font-serif text-gray-900 leading-[1.05] mb-10 tracking-tight"
          >
            Alimentación Consciente,<br />
            <span className="text-primary italic">Bienestar Holístico.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto text-gray-500 text-lg md:text-xl leading-relaxed mb-12 italic font-serif"
          >
            "Elegir alimentos saludables con más frecuencia puede ayudar a prevenir o controlar muchos problemas de salud que afectan a las mujeres."
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <button className="px-10 py-5 bg-primary text-white rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-primary/90 transition-all shadow-xl shadow-primary/20">
              Explorar Recetas
            </button>
            <button className="px-10 py-5 bg-white text-gray-900 rounded-full font-bold uppercase tracking-widest text-[10px] border border-gray-200 hover:border-primary/30 transition-all">
              Guía de Nutrición
            </button>
          </motion.div>
        </div>

        {/* Nutritional Guide Section Integration */}
        <div className="-mx-4 md:-mx-20 mb-32">
          <HealthyPlateSection />
        </div>

        {/* Weekly Planner Section Integration */}
        <div className="-mx-4 md:-mx-20 mb-32">
          <WeeklyPlanner />
        </div>

        {/* Filters and Search Bar */}
        <div className="sticky top-[80px] z-40 bg-background/80 backdrop-blur-xl py-8 mb-16 flex flex-col lg:flex-row gap-8 items-center justify-between border-b border-gray-100/50">
          <div className="relative w-full lg:w-[450px] group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors" />
            <input 
              type="text"
              placeholder="Busca por ingrediente o nombre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-5 bg-white rounded-2xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-sm placeholder:text-gray-400 recipe-card-shadow"
            />
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide max-w-full">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap border
                  ${selectedCategory === cat 
                    ? 'bg-primary text-white border-primary shadow-xl shadow-primary/25 scale-105' 
                    : 'bg-white text-gray-500 hover:border-primary/30 border-gray-100'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Recipe Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          <AnimatePresence mode="popLayout">
            {filteredRecipes.map((recipe, index) => (
              <motion.div
                key={recipe.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.02 }}
              >
                <RecipeCard 
                  recipe={recipe} 
                  onClick={(r) => setSelectedRecipe(r)} 
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredRecipes.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-32"
          >
            <div className="w-24 h-24 bg-secondary/30 rounded-full flex items-center justify-center mx-auto mb-8 border border-secondary/50">
              <Search className="w-10 h-10 text-primary/30" />
            </div>
            <h3 className="text-3xl font-serif text-gray-900 mb-4">No encontramos recetas</h3>
            <p className="text-gray-500 mb-10 max-w-md mx-auto">Prueba ajustando tus filtros o términos de búsqueda para encontrar lo que necesitas.</p>
            <button 
              onClick={() => { setSearchTerm(''); setSelectedCategory('Todos'); }}
              className="px-8 py-4 border-2 border-primary text-primary font-bold text-[10px] uppercase tracking-widest rounded-full hover:bg-primary hover:text-white transition-all"
            >
              Restablecer Filtros
            </button>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 p-10 md:p-20 bg-gray-900 rounded-[4rem] text-white relative overflow-hidden group shadow-2xl"
        >
          <div className="relative z-10 max-w-3xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-secondary text-[10px] font-bold uppercase tracking-[0.4em] mb-6 block"
            >
              Comunidad Nourish
            </motion.span>
            <h3 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
              Diseña tu propio <br />
              <span className="text-secondary italic underline decoration-secondary/30">estilo de vida consciente.</span>
            </h3>
            <p className="text-gray-400 text-lg md:text-xl mb-12 leading-relaxed max-w-xl font-serif italic">
              Únete a miles de personas que están transformando su relación con la comida. 
              Accede a planes personalizados y contenido exclusivo.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-3 bg-secondary text-primary px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-white transition-all group">
                Únete Ahora <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              <button className="px-10 py-5 bg-white/5 backdrop-blur-md text-white rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all border border-white/10">
                Saber más
              </button>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2"></div>
        </motion.div>
      </main>

      <footer className="bg-white border-t border-gray-100 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24 text-center md:text-left">
            <div className="col-span-1 lg:col-span-2 flex flex-col items-center md:items-start">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-primary" />
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900 font-serif">Nourish</h1>
              </div>
              <p className="text-gray-500 max-w-md mb-10 leading-relaxed text-lg font-serif">
                Redefiniendo el bienestar a través de la alimentación consciente. 
                Cada receta cuenta una historia de nutrición y placer.
              </p>
              <div className="flex gap-4">
                {['Instagram', 'Pinterest', 'Youtube'].map(social => (
                  <a key={social} href="#" className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:border-primary hover:text-primary transition-all">
                    <span className="text-[10px] font-bold uppercase tracking-tighter">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-serif text-xl text-gray-900 mb-8 italic">Categorías</h4>
              <ul className="space-y-4 text-xs text-gray-500 font-bold uppercase tracking-widest">
                {['Desayunos', 'Almuerzos Saludables', 'Cenas Ligeras', 'Snacks Proteicos', 'Postres Conscientes'].map(item => (
                  <li key={item}><a href="#" className="hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-secondary opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {item}
                  </a></li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-serif text-xl text-gray-900 mb-8 italic">Nosotros</h4>
              <ul className="space-y-4 text-xs text-gray-500 font-bold uppercase tracking-widest">
                {['Nuestra Historia', 'Filosofía', 'Expertos', 'Contacto', 'Newsletter'].map(item => (
                  <li key={item}><a href="#" className="hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-secondary opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {item}
                  </a></li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] text-gray-400 font-bold uppercase tracking-[0.3em]">
            <p>© 2024 Nourish - Conscious Wellness. Hecho con intención.</p>
            <div className="flex gap-12">
              <a href="#" className="hover:text-primary transition-colors">Términos</a>
              <a href="#" className="hover:text-primary transition-colors">Privacidad</a>
              <a href="#" className="hover:text-primary transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      <RecipeModal 
        recipe={selectedRecipe} 
        onClose={() => setSelectedRecipe(null)} 
      />
    </div>
  );
}
