/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Menu, 
  ArrowRight, 
  Phone, 
  Mail, 
  MapPin, 
  TrendingUp 
} from 'lucide-react';
import { motion } from 'motion/react';

const IMAGES = {
  specialist: "https://lh3.googleusercontent.com/aida/ADBb0ug6FsWskZfUXGEIPnyJXAQpv_w-A5E9Qu0EQ02lBY-YZeNRAoGEMtr4O_FX2tMGBZb2vHgicvh2uY9C2qG3_zJFQyh3SGZlYiXNPLwxjUvOw6rxCUDhZbvcE1HhAS776bttAMDbx59X275NuxuZbk_emghhcPjWsaRsTNCNl98qob2ZWFotr5Q0-MKveqpixBTW8bdfPb7KAzTeuQRloYwX0LKeDyF9KIEUqSVc4vrNSPPpbJl3omZ8wP06Mo2YGEt7xbEICTGs-A",
  savingsTable: "https://lh3.googleusercontent.com/aida/ADBb0uh9Lx5NYhP5CIBobuYsEypizY_uH0zWp_QsAgiSmgkxS0BAKp478w9aYefKfruGrhNZ9tDyoHwTbWhI1WLAkmPhB_NYqDUgDTzanz7FKdKQGeSlgmeVETu7y7ccc5Ed4cfVj4qTAtNkDOoTyd1ez4pj4cWU4o3uu9861U3CPRv3jpDr2G7um-JY1VCgXUy7y2UjNzLzWveiouUcdPpLY_8qQPXgm6KcbKddXXX5AmKwNDnnUqreCXIWNGolS_8mpZVq749zDtdE",
  cd: "https://lh3.googleusercontent.com/aida/ADBb0ugXnsUAoQb_k4W1UQOaU5l_bNejvq13e3X1xUi92AIsLEtQ-DuVkIZWSbFoJQ984VVrLmdcws2CXhfXjA2UE4lFoftENUtXX4kvnfbC5rOmKOu5JrTy8fMqeLE0jbZmnqvRzuc_uBpEmX9llmhdsRCu0LP97KsUL-UhUCjhkCKBovie56hg8vhqUNQQ_EaTw8i6r8KiNSm6u8kUYuAYGFTRqcT7dCbwN_uF9BwbRktBWm5P9SwDjKtHbqTW02XR4-is36QH_gG8",
  fund: "https://lh3.googleusercontent.com/aida/ADBb0ug5qYtsRkUoaGTNBEukcbzKfsSSP4aqjr_U-IDZtu2XpabS-wzmwBe_BiN3Cc6MWBts7yCoZJIY9Y7zQ9URRrXUMjLKQ5l8_Jwid-jHaQC7GKaHfJ9vdZ_UOxI_JohMHjItRuQdXDxJ20eUey3pPDR6sRvwKQMV31_kclFir9ZQ8HK7P3MgVx6gDWQlAgVLxZ0jgq2Io4_ZjOw0fFWetlfHJ2nzHMo8oC96sqBE5pEJ11juq3uwvSmEuOgoCTlRvhzPD_tOE-Ubuw",
  moneyTransfer: "https://lh3.googleusercontent.com/aida/ADBb0uj2J0dVEij28M4f37CYisT86jR-l1a71_xjxvdvCtllGwB90H58Deyux2YqDL1Bpr-4LiNk8Bd3nR6foMK6QADQtMyVKGQT_rpPyd3rz4UWw9BKhDzytY513j51Mbpd7ba3TM8CFgB-2GYubGEkAweZCKk6GXnuN5TGINmEEVVbEHKOm52F7aguflR2_7L6qUUox6abjUmF6xz5n0npX9JfLqI91C9KU7jvnVUJHrQX_2ia3nFKnHpthohgIjk_9OGMjWp6JTn-yA",
  visaPriority: "https://lh3.googleusercontent.com/aida/ADBb0ujFz25zWqVBqTGRI4KDO2R5Hp0KqyZM5MyCC9Ihb-u4PK2kNH3nrcis4WRENDzco4PoGNE-XxIfcaVtyNrSfsXtUgGRMvDgOSYzCJWgCaTQ6DjZvxStJ7a2Xia6KLQXvoW6vq47tm5JUBA84LyR-PyECOH8prwhhSmT2SYjirlsY0XnVsATV7wilM_QgHjtRPhWifeNo_VGAgIRvMFmXj7c-VbPgTatvx1O01Ie30rqnZucuLLVy2m6E4MnQfk7Kk3rif7WsE28",
  visaDebit: "https://lh3.googleusercontent.com/aida/ADBb0ug9ArLl_i4Z5zMQrP236GSczi3Oc3NZ7qHgHnMLCmEj60YCV0qFVH0GroRkXYEr8e7Zd2jAc6X-qYCWL022BjnH2gHexJS1YlS0MFcEG73YFVXUi9ioAIzzinBrjLlXpYeludJZ7m3EXbUQE-2f72OIoWLIywwFl5I8ZkOCBllj6SVd7AqLtpHOW27X6Wg43DvufxyHBj9JV61pOBTdhWsKEcxYxPUO8OZgcpKjMHq-_WzsPCPtvU3LweXmXGOMOj2VIJBaknp_9g"
};

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold text-primary uppercase tracking-wider font-headline">
              ABBank Priority
            </span>
          </div>
          <button className="p-2 hover:bg-surface-container-low rounded-full transition-colors">
            <Menu className="w-6 h-6 text-primary" />
          </button>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-8 md:py-12">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full md:w-5/12 relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={IMAGES.specialist} 
                  alt="Phạm Huyền Trang" 
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-secondary-container text-white px-4 py-2 rounded-xl shadow-lg font-headline font-bold text-sm">
                Trên 5 năm kinh nghiệm
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="w-full md:w-7/12 space-y-4"
            >
              <div>
                <h1 className="text-4xl md:text-5xl font-headline font-extrabold text-on-surface tracking-tight">
                  Phạm Huyền Trang
                </h1>
                <p className="text-xl text-primary font-headline font-semibold mt-1">
                  Chuyên viên Khách hàng Ưu tiên
                </p>
              </div>
              <p className="text-on-surface-variant leading-relaxed max-w-xl text-lg">
                Tận tâm xây dựng các chiến lược tài chính cá nhân hoá cho khách hàng. 
                Luôn lắng nghe nhu cầu của khách hàng từ đó tìm ra các giải pháp đầu tư 
                tài chính phù hợp đảm bảo an toàn cho di sản tài chính của quý khách.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Savings Products */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-headline font-extrabold border-b-4 border-primary pb-2 inline-block mb-10">
            Sản phẩm Tiết kiệm
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Savings Rates */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/20 shadow-sm space-y-4"
            >
              <h3 className="font-headline font-bold text-lg">Lãi Suất Tiết Kiệm Tại Quầy Và Online</h3>
              <div className="rounded-xl overflow-hidden border border-outline-variant/10">
                <img src={IMAGES.savingsTable} alt="Lãi suất tiết kiệm" className="w-full h-auto" referrerPolicy="no-referrer" />
              </div>
            </motion.div>

            {/* CD */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/20 shadow-sm space-y-4"
            >
              <h3 className="font-headline font-bold text-lg">Chứng chỉ Tiền gửi</h3>
              <div className="rounded-xl overflow-hidden border border-outline-variant/10">
                <img src={IMAGES.cd} alt="Chứng chỉ tiền gửi" className="w-full h-auto" referrerPolicy="no-referrer" />
              </div>
              <p className="text-on-surface-variant text-sm">Kỳ hạn 3-5 tháng lãi suất 5.3% - 5.5%</p>
            </motion.div>

            {/* Fund */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/20 shadow-sm space-y-4"
            >
              <h3 className="font-headline font-bold text-lg">Chứng Chỉ Quỹ</h3>
              <div className="rounded-xl overflow-hidden border border-outline-variant/10">
                <img src={IMAGES.fund} alt="Chứng chỉ quỹ" className="w-full h-auto" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-1">
                <p className="text-on-surface-variant text-sm">Chứng chỉ quỹ, kỳ hạn 3 tháng lãi suất 6.5%</p>
                <p className="text-on-surface-variant text-sm">Rút linh hoạt từ ngày thứ 30, lãi suất từ 0.5 - 2.5%</p>
              </div>
            </motion.div>

            {/* Corporate Bonds */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/20 shadow-sm flex items-center gap-4 md:col-span-2 lg:col-span-1"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-headline font-bold text-lg">Trái Phiếu Doanh Nghiệp</h3>
                <p className="text-on-surface-variant text-sm">Giải pháp đầu tư linh hoạt</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* International Transfer */}
        <section className="bg-surface-container-low py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-headline font-extrabold mb-10">Chuyển Tiền Quốc Tế</h2>
            <motion.div 
              whileHover={{ scale: 1.01 }}
              className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-xl border border-outline-variant/10 max-w-2xl"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={IMAGES.moneyTransfer} 
                  alt="Chuyển tiền quốc tế" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 space-y-4">
                <h3 className="text-xl font-headline font-bold">Dịch vụ Chuyển Tiền</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Miễn phí chuyển khoản 2 chiều, thời gian nhanh chóng. 
                  Mua ngoại tệ tỷ giá ưu đãi, đa dạng loại tiền tệ.
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                  Tìm hiểu thêm <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Bank Cards */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-headline font-extrabold mb-10">Thẻ ABBank</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Visa Priority */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg border border-outline-variant/10 group"
            >
              <div className="h-56 overflow-hidden">
                <img 
                  src={IMAGES.visaPriority} 
                  alt="ABBank Visa Priority" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 space-y-4">
                <h3 className="text-xl font-headline font-bold uppercase tracking-tight">ABBANK VISA PRIORITY</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Hạn mức chi tiêu 1 tỷ VNĐ/ngày. Hoàn tiền 5% giao dịch. Đặc quyền Khách hàng ưu tiên.
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                  Khám phá đặc quyền <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Visa Debit */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg border border-outline-variant/10 group"
            >
              <div className="h-56 overflow-hidden">
                <img 
                  src={IMAGES.visaDebit} 
                  alt="ABBank Visa Debit Classic" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 space-y-4">
                <h3 className="text-xl font-headline font-bold uppercase tracking-tight">ABBANK VISA DEBIT CLASSIC</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Rút Tiền Mặt Tại ATM Lên Đến 100.000.000 VND. Chi Tiêu Tối Đa 150.000.000 VND/ngày. 
                  Công Nghệ Thẻ Chip Contactless Với Nhiều Ưu Điểm Vượt Trội.
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                  Khám phá đặc quyền <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="max-w-7xl mx-auto px-6 py-16 border-t border-outline-variant/20">
          <h2 className="text-3xl font-headline font-extrabold mb-10">Thông Tin Liên Hệ</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 p-6 bg-surface-container-low rounded-2xl">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-on-surface-variant">Điện thoại</p>
                <p className="font-bold">+84 395 255 808</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-6 bg-surface-container-low rounded-2xl">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-on-surface-variant">Email</p>
                <p className="font-bold">trangph3@abbank.vn</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 bg-surface-container-low rounded-2xl">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-on-surface-variant">Địa chỉ</p>
                <p className="font-bold">170 Hai Bà Trưng, P. Đa Kao, Q.1, TP.HCM</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-surface-container-lowest py-8 px-6 border-t border-outline-variant/10 text-center">
        <p className="text-on-surface-variant text-sm">
          © 2026 ABBank Priority. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
