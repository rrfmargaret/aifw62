import { motion } from "framer-motion";
import { Check, Clock, FileSpreadsheet, Sparkles, TrendingUp, Gift, Lock, ArrowRight, Star } from "lucide-react";
import ebookHero from "@assets/generated_images/ebook_mockup_on_devices.png";
import bonusCover from "@assets/generated_images/pdf_bonus_guide_cover.png";
import bundleMockup from "@assets/generated_images/product_bundle_mockup.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function LandingPage() {
  return (
    <div className="min-h-screen font-sans bg-background text-foreground overflow-x-hidden">
      {/* Navigation (Simple Brand) */}
      <nav className="w-full py-6 px-4 md:px-8 max-w-7xl mx-auto flex justify-between items-center">
        <div className="font-heading font-bold text-xl md:text-2xl text-primary tracking-tight">
          AI for Work
        </div>
        <a href="http://lynk.id/rrfmargaret/n3x8xg34l2pz/checkout" target="_blank" rel="noopener noreferrer" className="bg-accent text-white px-5 py-2 rounded-full font-medium hover:bg-accent/90 transition-colors shadow-lg shadow-accent/20 text-sm md:text-base">
          Beli Sekarang
        </a>
      </nav>

      {/* SECTION 1 — PROBLEM SETUP (HERO) */}
      <section className="pt-8 pb-16 md:pt-16 md:pb-24 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-6"
          >
            <motion.div variants={fadeIn} className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-2">
              ⚠️ Untuk Admin, Staff & Officer
            </motion.div>
            <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-primary">
              Kenapa Kerjaan Kamu Terasa Makin Banyak, Tapi Waktu dan Tenaga Kamu Segitu-gitu Aja?
            </motion.h1>
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Panduan praktis untuk admin, staff, dan officer Indonesia agar bisa menyelesaikan pekerjaan lebih cepat, lebih rapi, dan lebih dihargai atasan dengan bantuan AI — tanpa teori ribet dan tanpa skill teknis.
            </motion.p>
            
            <motion.div variants={fadeIn} className="bg-white p-6 rounded-2xl border border-border shadow-sm space-y-4">
              <h3 className="font-bold text-lg">Kenyataan Pahit di Kantor:</h3>
              <ul className="space-y-3">
                {[
                  "Deadline makin dipercepat",
                  "Standar kerja makin dinaikkan",
                  "Rekan kerja yang pakai AI terlihat lebih cepat dan kompeten",
                  "Kamu tidak langsung di-PHK — tapi perlahan jadi tidak relevan"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <span className="mt-1 bg-red-100 text-red-600 rounded-full p-0.5"><Check className="w-3 h-3" /></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeIn} className="pt-4">
               <a href="http://lynk.id/rrfmargaret/n3x8xg34l2pz/checkout" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-full md:w-auto bg-accent hover:bg-accent/90 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-xl shadow-accent/25 transition-all transform hover:-translate-y-1">
                👉 Saya Mau Kerja Lebih Cepat
              </a>
              <p className="mt-3 text-sm text-muted-foreground text-center md:text-left">Harga: <span className="line-through opacity-70">Rp 198.000</span> <span className="font-bold text-primary">Rp 68.000</span></p>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent rounded-full blur-3xl -z-10 transform scale-90"></div>
            <img 
              src={ebookHero} 
              alt="AI for Work Ebook Mockup" 
              className="w-full h-auto drop-shadow-2xl rounded-lg transform md:scale-110"
            />
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm border border-white/20 px-6 py-3 rounded-full shadow-lg text-sm font-medium whitespace-nowrap flex gap-4 text-primary">
              <span className="flex items-center gap-1"><Check className="w-4 h-4 text-accent" /> Tanpa Coding</span>
              <span className="flex items-center gap-1"><Check className="w-4 h-4 text-accent" /> Siap Pakai</span>
              <span className="hidden sm:flex items-center gap-1"><Check className="w-4 h-4 text-accent" /> Konteks Kantor Indo</span>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto mt-20 text-center bg-secondary text-white p-8 rounded-2xl shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent"></div>
          <h3 className="text-2xl md:text-3xl font-bold mb-2">"AI tidak mengambil pekerjaan."</h3>
          <p className="text-xl md:text-2xl opacity-90">Orang yang pakai AI-lah yang mengambil posisi.</p>
        </motion.div>
      </section>

      {/* SECTION 2 — PRESENT BENEFIT */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Yang Akan Kamu Dapatkan dari E-book AI for Work</h2>
            <p className="text-lg text-muted-foreground">Bukan sekadar teori, tapi alat tempur harian.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Clock className="w-10 h-10 text-accent" />,
                title: "Laporan Kilat",
                desc: "Email & laporan rapi dalam hitungan menit — bukan jam."
              },
              {
                icon: <Sparkles className="w-10 h-10 text-accent" />,
                title: "Prompt Siap Pakai",
                desc: "Template prompt siap pakai untuk Admin, HR, Finance, Operasional."
              },
              {
                icon: <FileSpreadsheet className="w-10 h-10 text-accent" />,
                title: "Excel Anti Stres",
                desc: "Excel tidak lagi jadi sumber stres — AI bantu logika & rumus."
              },
              {
                icon: <TrendingUp className="w-10 h-10 text-accent" />,
                title: "Terlihat Lebih Pintar",
                desc: "Output terlihat lebih “pintar” di mata atasan, minim revisi."
              },
              {
                icon: <Check className="w-10 h-10 text-accent" />,
                title: "Standar Baru",
                desc: "Standar kerja naik drastis tanpa perlu nambah jam kerja lembur."
              },
               {
                icon: <Star className="w-10 h-10 text-accent" />,
                title: "Zero Coding",
                desc: "100% Bahasa Manusia. Tidak perlu mengerti bahasa pemrograman."
              }
            ].map((benefit, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-accent/30 hover:shadow-lg transition-all"
              >
                <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center shadow-sm mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — PRODUCT BRIDGING */}
      <section className="py-20 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
           <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1 relative"
          >
             <div className="absolute inset-0 bg-accent/5 rounded-3xl transform rotate-3 scale-105"></div>
             <img src={ebookHero} alt="Inside the ebook" className="relative rounded-2xl shadow-xl border border-white/50" />
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full text-center">
               {/* Decorative floating labels */}
               <div className="bg-white/90 backdrop-blur shadow-lg px-4 py-2 rounded-full absolute -top-20 -left-10 md:-left-20 animate-bounce delay-100">Prompt</div>
               <div className="bg-white/90 backdrop-blur shadow-lg px-4 py-2 rounded-full absolute -bottom-10 -right-10 md:-right-20 animate-bounce delay-300">Checklist</div>
               <div className="bg-white/90 backdrop-blur shadow-lg px-4 py-2 rounded-full absolute top-10 -right-10 md:-right-30 animate-bounce delay-700">Contoh Kasus</div>
             </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">Masalahnya Bukan Kamu Lambat... <br/><span className="text-accent">Tapi Cara Kerjanya Sudah Ketinggalan Zaman.</span></h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Sebuah panduan tanpa coding dan tanpa teori teknis, namun sangat powerful untuk memangkas kerja manual, sehingga kamu bisa kerja lebih cepat, lebih rapi, dan tetap relevan di kantor.
            </p>
            <a href="http://lynk.id/rrfmargaret/n3x8xg34l2pz/checkout" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-secondary text-white px-8 py-4 rounded-xl font-semibold hover:bg-secondary/90 transition-all shadow-lg">
              👉 Ya, Saya Mau Ebook-nya
            </a>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4 — BONUS */}
      <section className="py-20 bg-primary text-white relative overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <span className="bg-accent/20 text-accent-foreground px-4 py-1 rounded-full text-sm font-bold tracking-widest border border-accent/50 uppercase">Limited Time</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-4">🎁 BONUS KHUSUS PEMBELI HARI INI</h2>
          </div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center"
          >
            <div className="w-full md:w-1/3 flex-shrink-0">
               <img src={bonusCover} alt="Bonus Guide" className="w-full rounded-lg shadow-2xl transform rotate-[-3deg] hover:rotate-0 transition-all duration-500" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">90 Prompt Penyelamat Nyata</h3>
              <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">PDF</span>
                <span className="text-gray-300 line-through">Rp 49.000</span>
                <span className="text-green-400 font-bold">GRATIS</span>
              </div>
              <p className="text-lg opacity-90 mb-6">
                Prompt siap copy-paste untuk email, laporan, Excel, dan koordinasi kerja. Tidak perlu mikir, tinggal pakai.
              </p>
              <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-sm">
                <p>"Ini cheat sheet yang harusnya dijual terpisah, tapi dikasih gratis!"</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 5 — SOCIAL PROOF */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Mereka yang Sudah Mulai Kerja dengan Standar Baru</h2>
            <p className="text-muted-foreground text-lg">“Kerjaan lebih cepat selesai, revisi berkurang, dan kepala nggak seberat dulu.”</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                text: "Sekarang laporan beres sebelum jam pulang. Dulu bisa lembur sampe maghrib cuma buat rapihin data.",
                author: "Rina, Admin Staff"
              },
              {
                text: "Prompt-nya kepake banget buat kerja harian. Gak nyangka AI bisa bantu bikin draft email sehalus ini.",
                author: "Budi, HR Officer"
              },
              {
                text: "Kerja jadi kelihatan rapi dan profesional. Bos sampe nanya 'kamu kursus dimana?'. Padahal cuma pake ebook ini.",
                author: "Sarah, Finance"
              }
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-border"
              >
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />)}
                </div>
                <p className="text-foreground mb-6 font-medium leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500">
                    {testimonial.author[0]}
                  </div>
                  <span className="font-bold text-sm text-muted-foreground">{testimonial.author}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — OFFER STACK */}
      <section id="pricing" className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
             <h2 className="text-3xl md:text-5xl font-bold mb-4">Hitung Nilainya, Bukan Cuma Harganya</h2>
             <p className="text-muted-foreground">Investasi sekali untuk skill seumur hidup.</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-8 bg-slate-50 flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-100">
                 <img src={bundleMockup} alt="Full Bundle" className="w-full max-w-xs drop-shadow-2xl" />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center p-3 rounded-lg hover:bg-slate-50 transition-colors">
                    <span className="flex items-center gap-2"><Check className="text-accent w-5 h-5" /> Ebook AI for Work</span>
                    <span className="font-bold text-slate-400">Rp 149.000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg hover:bg-slate-50 transition-colors">
                    <span className="flex items-center gap-2"><Gift className="text-accent w-5 h-5" /> Bonus 90 Prompt</span>
                    <span className="font-bold text-slate-400">Rp 49.000</span>
                  </div>
                  <div className="border-t border-dashed border-slate-300 my-4"></div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="font-bold text-muted-foreground">TOTAL VALUE</span>
                    <span className="font-bold text-slate-400 line-through">Rp 198.000</span>
                  </div>
                </div>

                <div className="bg-primary/5 p-6 rounded-2xl mb-8 text-center border border-primary/10">
                  <p className="text-sm text-primary font-medium mb-2">KHUSUS HARI INI</p>
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">Rp 68.000</div>
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">Sekali Bayar • Akses Selamanya</span>
                </div>

                <a href="http://lynk.id/rrfmargaret/n3x8xg34l2pz/checkout" target="_blank" rel="noopener noreferrer" className="w-full bg-accent hover:bg-accent/90 text-white font-bold text-xl py-4 rounded-xl shadow-lg shadow-accent/20 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 text-center">
                  🔥 Amankan Sekarang
                  <ArrowRight className="w-5 h-5" />
                </a>
                <p className="text-center text-xs text-red-500 mt-4 font-medium flex items-center justify-center gap-1">
                  <Clock className="w-3 h-3" /> Harga Rp 68.000 hanya berlaku hari ini
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — HANDLING OBJECTION */}
      <section className="py-20 bg-background">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="prose prose-lg mx-auto text-muted-foreground">
            <p className="mb-6">
              Bayangkan kamu terus bekerja dengan cara lama.
              Waktu habis, energi terkuras, tapi hasil segitu-gitu saja.
            </p>
            <p className="mb-6 font-medium text-foreground">
              Padahal, AI sudah jadi standar baru di kantor — bukan keahlian eksklusif.
            </p>
            <p className="mb-8">
              E-book <strong>AI for Work</strong> dibuat agar kamu bisa kerja lebih cepat, tanpa coding, dan tanpa ganti profesi.
            </p>
            <p className="mb-12">
              Investasi <span className="text-primary font-bold">Rp 68.000</span> tidak ada apa-apanya dibanding waktu, tenaga, dan peluang karier yang terus terbuang setiap minggu.
            </p>
            
            <h3 className="text-2xl font-bold text-primary mb-6">Keputusan ada di kamu.</h3>
            <p className="mb-8">Tetap kerja keras dengan cara lama — atau kerja cerdas mulai hari ini.</p>
          
            <a href="http://lynk.id/rrfmargaret/n3x8xg34l2pz/checkout" target="_blank" rel="noopener noreferrer" className="inline-block bg-primary text-white font-bold px-8 py-3 rounded-full hover:bg-primary/90 transition-colors">
              Saya Pilih Kerja Cerdas
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-primary py-8 text-center text-primary-foreground/60 text-sm">
        <p>&copy; {new Date().getFullYear()} AI for Work. All rights reserved.</p>
        <p className="mt-2">Dibuat dengan ❤️ untuk produktivitas Indonesia.</p>
      </footer>
    </div>
  );
}
