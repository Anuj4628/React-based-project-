import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

// Route SEO metadata for static prerendered HTML generation
const routes = [
  {
    path: '/',
    title: 'Industrial Steel Products Supplier in Maharashtra | MF Industrial Solutions',
    description:
      'MF Industrial Solutions Pvt. Ltd. is an industrial steel products supplier and stockist dealing in galvanized steel products, gratings, brackets, puddle flanges, base plates, earthing patti and industrial components in Maharashtra.',
    canonical: 'https://metalforgeindustrialsolutionspvtltd.com/',
  },
  {
    path: '/about',
    title: 'About MF Industrial Solutions Pvt. Ltd. | Steel Supplier & Stockist',
    description:
      'Learn about MF Industrial Solutions Pvt. Ltd., an industrial steel products supplier, stockist and trader serving industrial, infrastructure and EPC requirements across Maharashtra and India.',
    canonical: 'https://metalforgeindustrialsolutionspvtltd.com/about',
  },
  {
    path: '/products',
    title: 'Industrial Steel Products Stockist & Supplier in Mumbai, Pune | MF Industrial',
    description:
      'Explore puddle flanges, steel brackets, gratings, pipes, angles, base plates, earthing patti, steel frames and shot blasting from MF Industrial Solutions.',
    canonical: 'https://metalforgeindustrialsolutionspvtltd.com/products',
  },
  {
    path: '/quality',
    title: 'Steel Product Quality & Inspection | MF Industrial Solutions',
    description:
      'Explore our approach to product quality, material verification, inspection and test certificate documentation for industrial steel products and galvanized components.',
    canonical: 'https://metalforgeindustrialsolutionspvtltd.com/quality',
  },
  {
    path: '/why-galvanizing',
    title: 'Why Galvanizing Is Important | Hot-Dip Galvanizing Guide | MF Industrial Solutions',
    description:
      'Educational guide on what is galvanizing, the hot-dip galvanizing process, benefits of zinc coating on steel, galvanizing vs painting, applications, and FAQs.',
    canonical: 'https://metalforgeindustrialsolutionspvtltd.com/why-galvanizing',
  },
  {
    path: '/contact',
    title: 'Contact Industrial Steel Supplier in Ambernath & Pune | MF Industrial',
    description:
      'Contact MF Industrial Solutions Pvt. Ltd. for industrial steel products and galvanized steel supply enquiries. Registered office in Anand Nagar MIDC, Ambernath and Pune facility in Chakan.',
    canonical: 'https://metalforgeindustrialsolutionspvtltd.com/contact',
  },
  {
    path: '/products/puddle-flange',
    title: 'Puddle Flange Supplier in India & Stockist in Mumbai, Pune | MF Industrial Solutions',
    description: 'Leading MS and hot-dip galvanized puddle flange supplier and stockist in Mumbai, Navi Mumbai, Pune & Maharashtra for water pipelines, RCC tanks, and STP/ETP projects.',
    canonical: 'https://metalforgeindustrialsolutionspvtltd.com/products/puddle-flange',
  },
  {
    path: '/products/bracket',
    title: 'Steel Bracket Supplier in India & MS Bracket Stockist Maharashtra | MF Industrial Solutions',
    description: 'Trusted steel bracket supplier, stockist and trader in Mumbai, Thane, Navi Mumbai, Pune & Maharashtra for GI brackets, fabricated mounting brackets, and pipe supports.',
    canonical: 'https://metalforgeindustrialsolutionspvtltd.com/products/bracket',
  },
  {
    path: '/products/grating',
    title: 'Steel Grating Supplier in India & Galvanized Grating Stockist Mumbai | MF Industrial Solutions',
    description: 'Reliable steel grating supplier and industrial grating stockist in Mumbai, Navi Mumbai, Thane, Pune & Maharashtra for heavy-duty MS and hot-dip galvanized gratings.',
    canonical: 'https://metalforgeindustrialsolutionspvtltd.com/products/grating',
  },
  {
    path: '/products/pipe',
    title: 'MS Pipe Supplier Maharashtra & Galvanized Steel Pipe Stockist Mumbai | MF Industrial Solutions',
    description: 'Trusted MS pipe supplier, GI pipe stockist and steel pipe trader in Mumbai, Navi Mumbai, Thane, Ambernath, Pune & across India for structural and industrial piping.',
    canonical: 'https://metalforgeindustrialsolutionspvtltd.com/products/pipe',
  },
  {
    path: '/products/angle',
    title: 'MS Angle Supplier in India & Galvanized Steel Angle Stockist Maharashtra | MF Industrial Solutions',
    description: 'Industrial MS angle supplier and galvanized steel angle stockist in Mumbai, Navi Mumbai, Thane, Pune & Maharashtra for towers, skids, and structural framework.',
    canonical: 'https://metalforgeindustrialsolutionspvtltd.com/products/angle',
  },
  {
    path: '/products/base-plate',
    title: 'Steel Base Plate Supplier in India & MS Base Plate Stockist Mumbai | MF Industrial Solutions',
    description: 'Reliable MS and hot-dip galvanized steel base plate supplier, stockist and trader in Mumbai, Navi Mumbai, Pune & Maharashtra for columns, anchor bolts, and machinery.',
    canonical: 'https://metalforgeindustrialsolutionspvtltd.com/products/base-plate',
  },
  {
    path: '/products/earthing-patti',
    title: 'GI Earthing Patti Supplier in India & Earthing Strip Stockist Maharashtra | MF Industrial Solutions',
    description: 'Trusted GI earthing patti supplier and hot-dip galvanized earthing strip stockist in Mumbai, Navi Mumbai, Thane, Pune & Maharashtra for substations and grounding grids.',
    canonical: 'https://metalforgeindustrialsolutionspvtltd.com/products/earthing-patti',
  },
  {
    path: '/products/steel-frame',
    title: 'Industrial Steel Frame Supplier in India & Fabricated Frame Stockist | MF Industrial Solutions',
    description: 'Trusted industrial steel frame supplier and fabricated steel structure trader in Mumbai, Thane, Navi Mumbai, Pune & Maharashtra for skids, platforms, and solar mounts.',
    canonical: 'https://metalforgeindustrialsolutionspvtltd.com/products/steel-frame',
  },
  {
    path: '/products/shot-blasting',
    title: 'Shot Blasting Services in Maharashtra & Mumbai | Surface Preparation | MF Industrial Solutions',
    description: 'Industrial shot blasting services in Mumbai, Navi Mumbai, Thane, Ambernath & Pune for steel pipes, plates, and structural components—rust, mill scale, and surface cleaning.',
    canonical: 'https://metalforgeindustrialsolutionspvtltd.com/products/shot-blasting',
  },
];

function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('Error: dist/index.html not found. Run "vite build" first.');
    process.exit(1);
  }

  const rawTemplate = fs.readFileSync(templatePath, 'utf-8');

  console.log('\n[Prerender] Generating static SEO HTML files for routes...');

  for (const route of routes) {
    let html = rawTemplate;

    // Replace title
    html = html.replace(/<title>.*?<\/title>/i, `<title>${route.title}</title>`);

    // Replace meta description
    html = html.replace(
      /<meta\s+name="description"\s+content=".*?"\s*\/?>/i,
      `<meta name="description" content="${route.description}" />`
    );

    // Replace canonical URL
    html = html.replace(
      /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i,
      `<link rel="canonical" href="${route.canonical}" />`
    );

    // Replace Open Graph title, description, url
    html = html.replace(
      /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:title" content="${route.title}" />`
    );
    html = html.replace(
      /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:description" content="${route.description}" />`
    );
    html = html.replace(
      /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:url" content="${route.canonical}" />`
    );

    // Replace Twitter Card title & description
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i,
      `<meta name="twitter:title" content="${route.title}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i,
      `<meta name="twitter:description" content="${route.description}" />`
    );

    // Determine target directory and file
    let targetPath;
    if (route.path === '/') {
      targetPath = templatePath;
    } else {
      const routeDir = path.join(distDir, route.path.replace(/^\//, ''));
      if (!fs.existsSync(routeDir)) {
        fs.mkdirSync(routeDir, { recursive: true });
      }
      targetPath = path.join(routeDir, 'index.html');
    }

    fs.writeFileSync(targetPath, html, 'utf-8');
    console.log(` ✓ Prerendered ${route.path} -> ${path.relative(distDir, targetPath)}`);
  }

  // Create a 404.html fallback with noindex for SPA hosting on static servers
  const fallback404 = path.join(distDir, '404.html');
  let html404 = rawTemplate
    .replace(/<title>.*?<\/title>/i, '<title>404 - Page Not Found | MF Industrial Solutions</title>')
    .replace(
      /<meta\s+name="robots"\s+content=".*?"\s*\/?>/i,
      '<meta name="robots" content="noindex, nofollow" />'
    );
  fs.writeFileSync(fallback404, html404, 'utf-8');
  console.log(' ✓ Created 404.html fallback (noindex) for SPA hosts');

  // Create _redirects for Netlify / Cloudflare Pages
  const redirectsPath = path.join(distDir, '_redirects');
  fs.writeFileSync(redirectsPath, '/*    /index.html   200\n', 'utf-8');
  console.log(' ✓ Created _redirects for clean URL rewrites');

  console.log('[Prerender] All static HTML files generated successfully!\n');
}

prerender();
