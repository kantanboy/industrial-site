import { NextRequest, NextResponse } from 'next/server';

const zhResponses: Record<string, string[]> = {
  plc: [
    '我们提供多种PLC控制器，包括西门子S7-1200/1500系列、三菱FX5U/Q系列等。请问您需要了解哪款产品的详细信息？',
    'PLC（可编程逻辑控制器）是工业自动化的核心。我们代理西门子、三菱等主流品牌，现货供应，支持技术选型。',
    '关于PLC选型，需要考虑I/O点数、处理速度、通讯接口等参数。我们的工程师可以为您提供免费选型指导。',
  ],
  hmi: [
    '我们提供威纶通全系列触摸屏，包括MT8106iP（10.1寸）、MT8071iP（7寸）等型号，性价比高，稳定可靠。',
    '威纶通触摸屏支持多种PLC通讯协议，编程软件EasyBuilder Pro操作简便。需要了解哪款型号？',
    'HMI人机界面方面，我们还提供西门子KTP系列触摸屏，支持PROFINET通讯，与西门子PLC无缝集成。',
  ],
  siemens: [
    '西门子工业自动化产品线齐全：S7-1200/1500系列PLC、ET 200SP分布式I/O、SINAMICS变频器、KTP系列HMI等。',
    '西门子S7-1200是中小型自动化项目的理想选择，内置PROFINET接口，编程使用TIA Portal软件。',
    '西门子S7-1500适用于中大型项目，处理速度快，支持运动控制、安全功能，是高端应用的推荐选择。',
  ],
  mitsubishi: [
    '三菱PLC主要包括FX系列（小型）和Q系列（中大型），以及MR-J4/J5伺服系统，在包装、机床等行业应用广泛。',
    '三菱FX5U是FX系列最新一代产品，内置以太网口，支持4轴定位控制，性价比极高。',
    '三菱Q系列PLC处理速度可达1.9ns，支持CC-Link IE现场网络，适合大规模控制系统。',
  ],
  price: [
    '具体价格因型号、数量、配置而异。建议您留下联系方式，我们的销售工程师会为您提供详细报价。',
    '我们提供有竞争力的价格和灵活的付款方式。大批量采购还可享受额外折扣。欢迎来电咨询：400-888-9999。',
  ],
  delivery: [
    '常规型号我们有充足库存，确认订单后最快24小时内发货。特殊型号可能需要2-4周货期。',
    '我们与多家物流公司合作，全国范围内可快速送达。国际订单也支持DHL、FedEx等国际快递。',
  ],
  support: [
    '我们提供全面的技术支持：选型咨询、方案设计、现场调试、售后维修等。技术热线：400-888-9999。',
    '所有产品均享受原厂质保服务。我们还提供免费的技术培训资料和视频教程。',
  ],
  'ai-vision': [
    '我们提供AI视觉检测系统、工业智能相机、设备音频分析等AI工业视觉和音频解决方案。IVS-2000检测精度达99.5%，ISC-500内置NPU处理器。',
    'AI视觉检测系统支持深度学习引擎，可实现缺陷检测、分类和实时分析，广泛应用于电子、汽车、食品等行业的质量管控。',
    '工业智能相机内置AI处理器和预训练模型，IP67防护等级，适合恶劣工业环境，支持PoE供电，部署简便。',
    '我们的热成像AI分析系统支持非接触测温（-20~650°C）、AI趋势分析和过热预警，应用于设备预测性维护。',
    '设备音频分析系统支持8通道异常声音检测，可用于电机、轴承、齿轮箱等旋转设备的预测性维护。',
  ],
  default: [
    '感谢您的咨询！请问您想了解哪方面的信息？PLC、HMI触摸屏、西门子产品、三菱产品，还是技术支持？',
    '我是工业自动化AI助手，可以为您解答产品选型、技术参数、价格咨询等问题。请告诉我您具体关注的内容。',
    '如需更详细的咨询服务，欢迎拨打我们的热线：400-888-9999，或发送邮件至info@indauto-industrial.com。',
  ],
};

const enResponses: Record<string, string[]> = {
  plc: [
    'We offer various PLC controllers including Siemens S7-1200/1500 series, Mitsubishi FX5U/Q series, etc. Which model would you like to learn more about?',
    'PLC (Programmable Logic Controller) is the core of industrial automation. We distribute Siemens, Mitsubishi and other major brands with ample stock.',
    'For PLC selection, key parameters include I/O points, processing speed, and communication interfaces. Our engineers can provide free selection guidance.',
  ],
  hmi: [
    'We offer the full range of Weinview touch screens including MT8106iP (10.1"), MT8071iP (7") and more, with excellent value and reliability.',
    'Weinview HMIs support multiple PLC protocols with the EasyBuilder Pro software. Which model are you interested in?',
    'We also provide Siemens KTP series HMIs with PROFINET connectivity for seamless integration with Siemens PLCs.',
  ],
  siemens: [
    'Siemens industrial automation product line: S7-1200/1500 PLCs, ET 200SP distributed I/O, SINAMICS drives, KTP HMIs and more.',
    'The Siemens S7-1200 is ideal for small to medium automation projects, with built-in PROFINET and TIA Portal programming.',
    'The Siemens S7-1500 is designed for medium to large applications with fast processing, motion control, and integrated safety.',
  ],
  mitsubishi: [
    'Mitsubishi PLCs include the FX series (compact) and Q series (modular), plus MR-J4/J5 servo systems widely used in packaging, machine tools, etc.',
    'The Mitsubishi FX5U is the latest generation with built-in Ethernet, 4-axis positioning, and excellent value.',
    'The Mitsubishi Q series PLC offers processing speeds down to 1.9ns with CC-Link IE networking for large-scale control.',
  ],
  price: [
    'Pricing varies by model, quantity, and configuration. Please leave your contact info and our sales team will provide a detailed quote.',
    'We offer competitive pricing and flexible payment terms. Volume discounts are available. Call us at 400-888-9999.',
  ],
  delivery: [
    'Most standard models are in stock for shipment within 24 hours. Special order items may require 2-4 weeks lead time.',
    'We partner with major logistics companies for fast nationwide delivery. International orders support DHL and FedEx.',
  ],
  support: [
    'We provide comprehensive technical support: selection consulting, solution design, on-site commissioning, and after-sales service.',
    'All products come with manufacturer warranty. We also offer free technical training materials and video tutorials.',
  ],
  'ai-vision': [
    'We offer AI visual inspection systems, industrial smart cameras, equipment audio analysis, and other AI industrial vision & audio solutions. The IVS-2000 achieves 99.5% detection accuracy.',
    'Our AI visual inspection system supports deep learning for defect detection, classification, and real-time analysis, widely used in electronics, automotive, and food industries.',
    'Industrial smart cameras feature built-in AI processors with pre-trained models, IP67 rating for harsh environments, and PoE support for easy deployment.',
    'Our thermal imaging AI analysis system supports non-contact measurement (-20~650°C), AI trend analysis, and overheat alerts for predictive maintenance.',
    'The equipment audio analysis system supports 8-channel anomaly sound detection for predictive maintenance of motors, bearings, gearboxes, and other rotating equipment.',
  ],
  default: [
    'Thank you for your inquiry! What would you like to know about? PLC, HMI touch screens, Siemens products, Mitsubishi products, or technical support?',
    'I am your industrial automation AI assistant. I can help with product selection, technical specifications, pricing inquiries, and more.',
    'For more detailed consultation, please call our hotline: 400-888-9999 or email info@indauto-industrial.com.',
  ],
};

function getCategory(input: string): string {
  const lower = input.toLowerCase();
  if (/plc|控制器|controller/.test(lower)) return 'plc';
  if (/hmi|触摸屏|触摸|人机|touch|screen|威纶|weinview/.test(lower)) return 'hmi';
  if (/西门子|siemens|s7|et\s*200|sinamics|ktp/.test(lower)) return 'siemens';
  if (/三菱|mitsubishi|fx|q系列|mr-j/.test(lower)) return 'mitsubishi';
  if (/价格|报价|price|多少钱|cost|quote|费用/.test(lower)) return 'price';
  if (/发货|货期|交付|物流|delivery|shipping|ship|lead\s*time/.test(lower)) return 'delivery';
  if (/支持|技术|售后|support|调试|培训|training/.test(lower)) return 'support';
  if (/视觉|vision|相机|camera|音频|audio|检测|inspection|热成像|thermal|图像|image|machine vision|ai/i.test(lower)) return 'ai-vision';
  return 'default';
}

function getCategoryByPageContext(pageContext: { type: string; category?: string } | undefined): string {
  if (!pageContext) return 'default';
  if (pageContext.type === 'products' && pageContext.category) {
    return pageContext.category;
  }
  return pageContext.type === 'home' ? 'default' : pageContext.type;
}

function isSimpleGreeting(msg: string): boolean {
  return /^(hi|hello|hey|你好|您好|嗨|在吗|在不在|hi there|早上好|下午好|晚上好|good morning|good afternoon|good evening)[!！。.]*$/i.test(msg.trim());
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages, locale, pageContext } = body;

    const lastMsg = messages?.[messages.length - 1]?.content || '';
    const isGreeting = isSimpleGreeting(lastMsg);
    const category = isGreeting
      ? getCategoryByPageContext(pageContext)
      : getCategory(lastMsg);

    const responses = locale === 'zh' ? zhResponses : enResponses;
    const options = responses[category] || responses.default;

    const recentAssistant = messages
      .filter((m: { role: string }) => m.role === 'assistant')
      .slice(-3)
      .map((m: { content: string }) => m.content);

    const available = options.filter((r) => !recentAssistant.includes(r));
    const reply = available.length > 0 ? available[Math.floor(Math.random() * available.length)] : options[0];

    await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 1200));

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { reply: 'Sorry, something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
