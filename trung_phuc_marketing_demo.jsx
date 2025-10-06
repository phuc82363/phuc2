import React from "react";
import { motion } from "framer-motion";

export default function TrungPhucMarketingDemo() {
  return (
    <div className="min-h-screen bg-black text-gray-100 antialiased">
      {/* Container */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-gray-900 via-gray-800 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl">
              <span className="font-bold text-lg tracking-wide">TP</span>
            </div>
            <div>
              <div className="text-sm text-gray-400">Trung Phúc</div>
              <div className="text-xs text-gray-500">Marketing & Growth</div>
            </div>
          </div>

          <nav className="hidden md:flex gap-8 text-sm text-gray-300">
            <a href="#services" className="hover:text-white">Dịch vụ</a>
            <a href="#works" className="hover:text-white">Dự án</a>
            <a href="#about" className="hover:text-white">Giới thiệu</a>
            <a href="#contact" className="hover:text-white">Liên hệ</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden md:inline-block px-4 py-2 border border-gray-700 rounded-full text-sm hover:bg-gray-900">Book consult</button>
            <div className="md:hidden text-gray-400">☰</div>
          </div>
        </header>

        {/* Hero */}
        <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">Trung Phúc<span className="text-yellow-400"> Marketing</span></h1>
            <p className="mt-6 text-gray-400 max-w-xl">Dịch vụ chiến lược & triển khai marketing cho thương hiệu cao cấp — Tăng trưởng có kế hoạch, hình ảnh sang trọng, kết quả đo lường được.</p>

            <div className="mt-8 flex gap-4">
              <a href="#contact" className="inline-block px-6 py-3 rounded-full bg-yellow-400 text-black font-medium shadow-lg hover:scale-105 transform transition">Đặt lịch tư vấn</a>
              <a href="#works" className="inline-block px-6 py-3 rounded-full border border-gray-700 text-sm text-gray-300 hover:text-white">Xem dự án</a>
            </div>

            <div className="mt-8 flex gap-6 items-center text-sm text-gray-500">
              <div>✅ Chiến lược thương hiệu</div>
              <div>✅ Social & Ads</div>
              <div>✅ Content & Video</div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl border border-gray-800 p-6 shadow-2xl bg-gradient-to-b from-transparent via-black/40 to-black/70">
              <div className="h-64 md:h-80 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-sm text-gray-400">Case Highlight</div>
                  <div className="mt-3 text-xl font-semibold">Tăng 230% chuyển đổi cho khách hàng E-commerce</div>
                  <div className="mt-2 text-gray-500 text-sm">Chiến dịch OMNI + Creatives cao cấp</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 right-6 text-xs text-gray-500">Trusted by startups & luxury brands</div>
          </div>
        </motion.section>

        {/* Services */}
        <section id="services" className="mt-20">
          <h3 className="text-2xl font-semibold">Dịch vụ</h3>
          <p className="mt-2 text-gray-400">Dịch vụ trọn gói — từ chiến lược thương hiệu đến tối ưu hoá kênh bán.</p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Chiến lược & Positioning', desc: 'Nền tảng thương hiệu, brandbook, voice.' },
              { title: 'Sáng tạo Content & Video', desc: 'Concept cao cấp, sản xuất video & assets.' },
              { title: 'Ads & Performance', desc: 'Meta, TikTok, Google — ROAS tối ưu.' }
            ].map((s, i) => (
              <motion.div key={i} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 200 }} className="p-6 rounded-2xl border border-gray-800 bg-black/60">
                <div className="text-sm text-gray-400">Dịch vụ</div>
                <div className="mt-4 text-lg font-semibold">{s.title}</div>
                <div className="mt-2 text-gray-500 text-sm">{s.desc}</div>
                <div className="mt-6">
                  <a href="#contact" className="text-sm text-yellow-400 hover:underline">Tư vấn chi tiết →</a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Works / Portfolio */}
        <section id="works" className="mt-20">
          <div className="flex items-end justify-between">
            <h3 className="text-2xl font-semibold">Dự án tiêu biểu</h3>
            <div className="text-sm text-gray-500">Xem thêm case study</div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map((n) => (
              <motion.div key={n} whileHover={{ scale: 1.02 }} className="rounded-xl overflow-hidden border border-gray-800 bg-gradient-to-b from-gray-900/40 to-black/40">
                <div className="h-44 flex items-end p-4 bg-[url('https://picsum.photos/800/600?random')]
                   bg-cover bg-center">
                  <div className="backdrop-blur-sm bg-black/40 p-3 rounded-md">
                    <div className="text-sm text-gray-300">Brand Project</div>
                    <div className="text-white font-semibold">Case #{n} — Luxury Launch</div>
                  </div>
                </div>
                <div className="p-4 text-sm text-gray-400">Tăng nhận diện, chuyển đổi trực tiếp, & tối ưu CAC.</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-semibold">Giới thiệu</h3>
            <p className="mt-4 text-gray-400">Trung Phúc Marketing là agency nhỏ nhưng giàu kinh nghiệm, chuyên làm cho thương hiệu muốn nâng tầm hình ảnh — từ chiến lược, sáng tạo đến thực thi media. Chúng tôi tập trung vào kết quả đo lường được và trải nghiệm thương hiệu đẳng cấp.</p>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-400">
              <li>• Team chuyên gia performance & creative</li>
              <li>• Quy trình KPI & dashboard minh bạch</li>
              <li>• Hợp tác dài hạn & retainer model</li>
              <li>• Dự án cho e-commerce, hospitality, F&B</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl border border-gray-800 bg-black/50">
            <div className="text-sm text-gray-400">Founder</div>
            <div className="mt-2 text-lg font-semibold">Trung Phúc</div>
            <div className="mt-2 text-gray-500 text-sm">15+ năm digital marketing, từng làm cho brands & scale-ups.</div>
            <div className="mt-4">
              <a href="#contact" className="text-yellow-400 text-sm hover:underline">Kết nối →</a>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-20">
          <h3 className="text-2xl font-semibold">Liên hệ</h3>
          <p className="mt-2 text-gray-400">Để nhận tư vấn nhanh, điền form hoặc liên hệ trực tiếp qua Zalo / Email.</p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl border border-gray-800 bg-black/50">
              <form action="#" className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400">Họ & Tên</label>
                  <input className="mt-2 w-full rounded-lg bg-gray-900 border border-gray-800 px-4 py-3 text-gray-200" placeholder="Nguyễn Văn A" />
                </div>
                <div>
                  <label className="text-sm text-gray-400">Email / Zalo</label>
                  <input className="mt-2 w-full rounded-lg bg-gray-900 border border-gray-800 px-4 py-3 text-gray-200" placeholder="email@domain.com / 09xxxx" />
                </div>
                <div>
                  <label className="text-sm text-gray-400">Nội dung</label>
                  <textarea className="mt-2 w-full rounded-lg bg-gray-900 border border-gray-800 px-4 py-3 text-gray-200" rows={5} placeholder="Mô tả ngắn nhu cầu..." />
                </div>

                <div className="flex items-center gap-4">
                  <button type="submit" className="px-6 py-3 rounded-full bg-yellow-400 text-black font-medium">Gửi yêu cầu</button>
                  <a href="mailto:hello@trungphuc.marketing" className="text-sm text-gray-400">hoặc email trực tiếp</a>
                </div>
              </form>
            </div>

            <div className="flex flex-col gap-6">
              <div className="p-6 rounded-2xl border border-gray-800 bg-black/50">
                <div className="text-sm text-gray-400">Thông tin</div>
                <div className="mt-2 text-white font-semibold">Trung Phúc Marketing</div>
                <div className="mt-2 text-gray-500 text-sm">HCMC — Vietnam</div>
                <div className="mt-4 text-sm text-gray-400">Zalo: 09xxxxxxxx • Email: hello@trungphuc.marketing</div>
              </div>

              <div className="p-6 rounded-2xl border border-gray-800 bg-black/50">
                <div className="text-sm text-gray-400">Tích hợp nhanh</div>
                <ul className="mt-2 text-sm text-gray-400">
                  <li>• Form → Email / Google Sheets</li>
                  <li>• Chat button: Zalo / Messenger</li>
                  <li>• Analytics & FB Pixel</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-20 border-t border-gray-900/60 pt-8 text-sm text-gray-500 flex items-center justify-between">
          <div>© {new Date().getFullYear()} Trung Phúc Marketing</div>
          <div className="flex gap-4">
            <a className="hover:text-white">Privacy</a>
            <a className="hover:text-white">Terms</a>
          </div>
        </footer>
      </div>

      {/* Floating chat & quick action */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3">
        <a href="https://zalo.me/" target="_blank" rel="noreferrer" className="px-4 py-3 rounded-full bg-[#2ecc71] text-black font-medium shadow-lg">Zalo</a>
        <a href="mailto:hello@trungphuc.marketing" className="px-4 py-3 rounded-full bg-gray-900 border border-gray-800 text-gray-300">Email</a>
      </div>
    </div>
  );
}
