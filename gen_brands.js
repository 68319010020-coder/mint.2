const fs = require('fs');

const brands = [
  { id: 101, th: 'Balenciaga (บาลองเซียก้า)', en: 'Balenciaga', zh: 'Balenciaga 巴黎世家', desc: 'ไฮสตรีทโอเวอร์ไซส์ระดับโลก' },
  { id: 102, th: 'Off-White (ออฟ-ไวท์)', en: 'Off-White', zh: 'Off-White 潮牌', desc: 'สตรีทแวร์ลักชัวรีลายลูกศรและแถบเฉียง' },
  { id: 103, th: 'Fendi (เฟนดิ)', en: 'Fendi', zh: 'Fendi 芬迪', desc: 'แฟชั่นอิตาลีสุดหรูลายโมโนแกรม FF' },
  { id: 104, th: 'Nike (ไนกี้)', en: 'Nike', zh: 'Nike 耐克', desc: 'สปอร์ตแวร์และสตรีทแฟชั่นยอดฮิต' },
  { id: 105, th: 'Gucci (กุชชี่)', en: 'Gucci', zh: 'Gucci 古驰', desc: 'ลักชัวรีแฟชั่นอิตาลีสุดไอคอนิก' },
  { id: 106, th: 'Givenchy (จีวองชี)', en: 'Givenchy', zh: 'Givenchy 纪梵希', desc: 'กูตูร์สตรีทหรูหราจากปารีส' },
  { id: 107, th: 'Prada (ปราด้า)', en: 'Prada', zh: 'Prada 普拉达', desc: 'มินิมอลลักชัวรีและผ้าร่มไนลอนระดับตำนาน' },
  { id: 108, th: 'Versace (เวอร์ซาเช่)', en: 'Versace', zh: 'Versace 范思哲', desc: 'หรูหราโดดเด่นด้วยลายเมดูซ่าและบาโรก' },
  { id: 109, th: 'Vetements (เวตมองต์)', en: 'Vetements', zh: 'Vetements 维特萌', desc: 'สตรีทโอเวอร์ไซส์สุดล้ำสไตล์ปารีส' },
  { id: 110, th: 'Dolce & Gabbana (โดลเซ่ แอนด์ กาบ์บาน่า)', en: 'Dolce & Gabbana', zh: 'Dolce & Gabbana 杜嘉班纳', desc: 'แฟชั่นอิตาลีสุดประณีตและลายพิมพ์ซิซิลี' }
];

const templates = [
  {
    thName: 'เสื้อยืด Oversize โลโก้ซิกเนเจอร์',
    enName: 'Signature Logo Oversize T-Shirt',
    zhName: '标志性Logo宽松短袖T恤',
    thDesc: 'ผ้าคอตตอนพรีเมียมหนานุ่ม ทรงโอเวอร์ไซส์สุดฮิต ใส่สบายระบายอากาศดี',
    enDesc: 'Heavyweight premium combed cotton in iconic oversized streetwear silhouette.',
    zhDesc: '重磅精梳纯棉面料，经典宽松街头版型，柔软透气。',
    price: 490, size: 'L', color: 'ดำ',
    img: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=600&q=80'
  },
  {
    thName: 'เสื้อยืดคอกลมสีขาวมินิมอลรุ่นลิมิเต็ด',
    enName: 'Limited Minimalist White Crewneck Tee',
    zhName: '限定极简白色圆领短袖T恤',
    thDesc: 'เสื้อยืดสีขาวคลีนปักโลโก้คมชัด แมทช์ง่ายกับกางเกงยีนส์หรือคาร์โก้',
    enDesc: 'Crisp white cotton tee with embroidered chest logo, effortless daily luxury.',
    zhDesc: '纯净白色纯棉T恤配精致胸前刺绣Logo，日常百搭高级感。',
    price: 450, size: 'M', color: 'ขาว',
    img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80'
  },
  {
    thName: 'เสื้อฮู้ดดี้สตรีทโอเวอร์ไซส์ผ้าฟลีซ',
    enName: 'Street Oversized Fleece Hoodie',
    zhName: '街头宽松抓绒连帽卫衣',
    thDesc: 'ฮู้ดใบใหญ่ทรงสวย ผ้าสำลีด้านในนุ่มอุ่น ใส่แล้วดูเท่มีระดับ',
    enDesc: 'Structured double-lined hood with plush fleece interior for ultimate street style.',
    zhDesc: '立体双层大帽型，内里柔软抓绒保暖，尽显高端街头风范。',
    price: 790, size: 'XL', color: 'ดำ',
    img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80'
  },
  {
    thName: 'เสื้อสเวตเตอร์คอกลมลายโมโนแกรม',
    enName: 'Monogram Crewneck Sweatshirt',
    zhName: '老花徽标圆领套头卫衣',
    thDesc: 'สเวตเตอร์แขนยาวผ้าทอละเอียด ใส่ในห้องแอร์หรือเดินทางต่างประเทศสุดปัง',
    enDesc: 'Fine-knit French terry pullover sweater with signature brand emblem.',
    zhDesc: '细腻毛圈棉针织套头卫衣，配品牌经典徽标设计。',
    price: 690, size: 'L', color: 'ครีม',
    img: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80'
  },
  {
    thName: 'เสื้อเชิ้ตแขนยาวทรงหลวมคอลเลกชันรันเวย์',
    enName: 'Runway Loose-Fit Long Sleeve Shirt',
    zhName: '秀场款宽松长袖休闲衬衫',
    thDesc: 'คัตติ้งเนี๊ยบสไตล์รันเวย์ ผ้าทิ้งตัวสวยไม่ยับง่าย ใส่คลุมหรือติดกระดุมก็ดูแพง',
    enDesc: 'Runway-inspired relaxed tailored shirt in wrinkle-resistant luxury fabric.',
    zhDesc: '秀场同款宽松剪裁衬衫，垂坠抗皱高级面料，单穿外搭皆宜。',
    price: 650, size: 'L', color: 'ขาว',
    img: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=600&q=80'
  },
  {
    thName: 'แจ็คเก็ตยีนส์ฟอกวินเทจปักหลัง',
    enName: 'Vintage Washed Back-Logo Denim Jacket',
    zhName: '复古水洗后背Logo牛仔夹克',
    thDesc: 'ผ้ายีนส์หนาอย่างดีฟอกสีสวย ปักโลโก้แบรนด์ด้านหลังโดดเด่นสะดุดตา',
    enDesc: 'Heavyweight vintage-washed denim jacket featuring bold back logo embroidery.',
    zhDesc: '重磅复古水洗牛仔夹克，后背醒目品牌刺绣印花。',
    price: 890, size: 'L', color: 'ยีนส์ซีด',
    img: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80'
  },
  {
    thName: 'แจ็คเก็ตบอมเบอร์ Bomber ไนลอนพรีเมียม',
    enName: 'Premium Nylon Street Bomber Jacket',
    zhName: '高级尼龙飞行员夹克外套',
    thDesc: 'แจ็คเก็ตทรงนักบินซิปเหล็กเงา กันลมได้ดี ใส่ถ่ายรูปสตรีทเท่สุดๆ',
    enDesc: 'Water-repellent satin-nylon bomber jacket with heavy-duty metal hardware.',
    zhDesc: '防风防泼水缎面尼龙飞行员夹克，配高质感金属拉链。',
    price: 950, size: 'XL', color: 'ดำ',
    img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80'
  },
  {
    thName: 'เสื้อครอปเอวลอยรัดรูปแฟชั่น',
    enName: 'Fitted Designer Cropped Top',
    zhName: '修身设计师款露脐短上衣',
    thDesc: 'ผ้ายืดเนื้อแน่นเก็บทรงสวย แต่งแถบโลโก้ขอบเอว ใส่กับยีนส์เอวต่ำคือจบ',
    enDesc: 'Sculpting stretch-knit crop top with signature logo jacquard waistband.',
    zhDesc: '高弹修身针织露脐上衣，腰部提花Logo织带，搭配低腰裤绝配。',
    price: 420, size: 'S', color: 'ขาว',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80'
  },
  {
    thName: 'กางเกงยีนส์ทรงกระบอกใหญ่สตรีท',
    enName: 'Wide-Leg Streetwear Denim Jeans',
    zhName: '街头风阔腿直筒牛仔长裤',
    thDesc: 'ยีนส์ทรงหลวมสไตล์ไฮสตรีท เย็บตะเข็บประณีต ใส่แล้วดูขายาวเท่มีสไตล์',
    enDesc: 'High-street wide-leg straight jeans crafted from premium rigid denim.',
    zhDesc: '高街阔腿直筒牛仔裤，精选挺括丹宁面料，拉长腿部比例。',
    price: 790, size: 'M', color: 'น้ำเงินเข้ม',
    img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80'
  },
  {
    thName: 'กางเกงคาร์โก้ / วอร์มแถบข้างรุ่นไอคอนิก',
    enName: 'Iconic Side-Stripe Track & Cargo Pants',
    zhName: '经典侧条纹运动工装长裤',
    thDesc: 'กางเกงสตรีทสุดฮิต ใส่คล่องตัว แมทช์กับสนีกเกอร์คู่โปรดได้ทุกรุ่น',
    enDesc: 'Signature relaxed track-cargo pants designed to pair with chunky sneakers.',
    zhDesc: '超人气宽松运动工装长裤，轻松搭配各类潮流老爹鞋。',
    price: 690, size: 'L', color: 'ดำ',
    img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80'
  }
];

let sql = "USE rproduct_db;\nSET NAMES utf8mb4;\nSET CHARACTER SET utf8mb4;\n\n";

for (const b of brands) {
  sql += `INSERT IGNORE INTO categories (id, name, description) VALUES (${b.id}, '${b.th}', '${b.desc}');\n`;
}
sql += "\n";

const newCatDictEntries = [];
const newNameDictEntries = [];

for (const b of brands) {
  newCatDictEntries.push(`  '${b.th}': { en: '${b.en}', zh: '${b.zh}' }`);
  for (const t of templates) {
    const thFullName = `${t.thName} ${b.en}`;
    const enFullName = `${b.en} ${t.enName}`;
    const zhFullName = `${b.zh} ${t.zhName}`;
    const thFullDesc = `[${b.th}] ${t.thDesc}`;
    const enFullDesc = `[${b.en}] ${t.enDesc}`;
    const zhFullDesc = `[${b.zh}] ${t.zhDesc}`;

    sql += `INSERT INTO products (category_id, name, description, price, stock, size, color, image_url) VALUES (${b.id}, '${thFullName}', '${thFullDesc}', ${t.price}.00, 40, '${t.size}', '${t.color}', '${t.img}');\n`;

    newNameDictEntries.push(`  '${thFullName}': { en: ['${enFullName}', '${enFullDesc}'], zh: ['${zhFullName}', '${zhFullDesc}'] }`);
  }
}

fs.writeFileSync('C:\\Fashion_Shop\\database\\seed_brands_100.sql', sql, 'utf8');

// อัปเดตไฟล์ langStore.js เพิ่มคำแปลของทั้ง 10 แบรนด์ และ 100 สินค้าใหม่เข้าไป
let langCode = fs.readFileSync('C:\\Fashion_Shop\\frontend\\src\\stores\\langStore.js', 'utf8');
langCode = langCode.replace(
  "'แจ็คเก็ต & คาร์ดิแกน': { en: 'Jackets & Cardigans', zh: '夹克与针织开衫' }",
  "'แจ็คเก็ต & คาร์ดิแกน': { en: 'Jackets & Cardigans', zh: '夹克与针织开衫' },\n" + newCatDictEntries.join(",\n")
);
langCode = langCode.replace(
  "'เสื้อคลุมไหมพรมแขนยาวสีเขียวมัทฉะ': { en: ['Matcha Green Long-Sleeve Knit Cardigan', 'Soft cozy knit layer perfect for air-conditioned rooms'], zh: ['抹茶绿长袖软糯针织开衫', '细腻亲肤针织，空调房内保暖又不失时尚感'] }",
  "'เสื้อคลุมไหมพรมแขนยาวสีเขียวมัทฉะ': { en: ['Matcha Green Long-Sleeve Knit Cardigan', 'Soft cozy knit layer perfect for air-conditioned rooms'], zh: ['抹茶绿长袖软糯针织开衫', '细腻亲肤针织，空调房内保暖又不失时尚感'] },\n" + newNameDictEntries.join(",\n")
);
langCode = langCode.replace(/112/g, '212');

fs.writeFileSync('C:\\Fashion_Shop\\frontend\\src\\stores\\langStore.js', langCode, 'utf8');
console.log('Generated 100 brand items + 3-language dictionary successfully!');