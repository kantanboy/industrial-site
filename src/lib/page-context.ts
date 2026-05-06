export interface PageContext {
  type: 'home' | 'products' | 'solutions' | 'about' | 'contact' | 'admin' | 'unknown';
  category?: string;
}

export function getPageContext(pathname: string): PageContext {
  if (!pathname || pathname === '/' || pathname.match(/^\/(zh|en)$/)) return { type: 'home' };
  if (pathname.includes('/products')) {
    const m = pathname.match(/[?&]cat=([a-z-]+)/);
    return { type: 'products', category: m?.[1] };
  }
  if (pathname.includes('/solutions')) return { type: 'solutions' };
  if (pathname.includes('/about')) return { type: 'about' };
  if (pathname.includes('/contact')) return { type: 'contact' };
  if (pathname.includes('/admin')) return { type: 'admin' };
  return { type: 'unknown' };
}

export function getProactiveGreeting(context: PageContext, locale: string): string {
  const greetings: Record<string, Record<string, string>> = {
    home: {
      zh: '您好！欢迎来到智能工控。我是您的数字员工小智，可以为您提供PLC选型、HMI推荐、技术咨询等服务。请问有什么可以帮您的？',
      en: 'Welcome to IndAuto! I am your digital employee assistant. I can help with PLC selection, HMI recommendations, and technical inquiries. How may I assist you today?',
    },
    products: {
      zh: '您好！我看到您正在浏览我们的产品中心。无论您关注PLC、HMI、西门子、三菱还是AI视觉产品，我都可以提供详细参数和对比建议。需要帮助吗？',
      en: 'Hello! I see you are browsing our products. Whether you are interested in PLC, HMI, Siemens, Mitsubishi, or AI vision products, I can provide detailed specs and comparisons. Need help?',
    },
    solutions: {
      zh: '您好！您正在了解我们的行业解决方案。我可以为您介绍各方案的适用场景、成功案例和技术架构，帮您找到最合适的方案。',
      en: 'Hello! You are exploring our industry solutions. I can walk you through application scenarios, case studies, and technical architecture to help you find the best fit.',
    },
    contact: {
      zh: '您好！感谢您对智能工控的关注。您可以在此提交咨询信息，也可以直接问我任何产品和技术问题，我会即时回复。',
      en: 'Hello! Thank you for your interest in IndAuto. You can submit your inquiry here, or ask me any product and technical questions — I will respond right away.',
    },
    about: {
      zh: '您好！想了解智能工控的故事？我可以为您介绍公司背景、核心优势、服务团队和客户成功案例。',
      en: 'Hello! Want to learn about IndAuto? I can share our company background, core strengths, service team, and client success stories.',
    },
    default: {
      zh: '您好！我是智能工控的数字员工小智，很高兴为您服务！无论您有任何工业自动化方面的问题，都可以问我。',
      en: 'Hello! I am your IndAuto digital employee assistant, pleased to serve you! Feel free to ask me anything about industrial automation.',
    },
  };

  const key = greetings[context.type] ? context.type : 'default';
  return greetings[key]?.[locale] || greetings.default[locale];
}
