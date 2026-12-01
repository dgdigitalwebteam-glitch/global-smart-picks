export interface WordPressPattern {
  id: string;
  title: string;
  compatiblePlans: string;
  useCase: string;
  markup: string;
}

export interface WordPressThemeFile {
  path: string;
  language: string;
  purpose: string;
  content: string;
}

export const WP_PLAN_MATRIX = [
  {
    plan: 'WordPress.com Free / Starter / Personal',
    customThemeUpload: 'Not supported',
    customPlugins: 'Not supported',
    recommendedMethod: 'Twenty Twenty-Four or Twenty Twenty-Five theme + Global Styles palette + copy-paste Block Patterns below',
  },
  {
    plan: 'WordPress.com Explorer / Premium',
    customThemeUpload: 'Not supported',
    customPlugins: 'Built-in Jetpack SEO & Ads',
    recommendedMethod: 'Block Patterns + Additional CSS override snippet in Site Editor Styles',
  },
  {
    plan: 'WordPress.com Creator / Business & Commerce',
    customThemeUpload: 'Supported (.zip upload)',
    customPlugins: 'Supported',
    recommendedMethod: 'Upload global-smart-picks-theme.zip directly under Appearance → Themes → Upload Theme',
  },
];

export const WP_ADDITIONAL_CSS = `/* Global Smart Picks — WordPress.com Additional CSS (Premium / Business+) */
:root {
  --gsp-ivory: #FAFAF8;
  --gsp-charcoal: #17191D;
  --gsp-silver: #E8EAED;
  --gsp-navy: #101D35;
  --gsp-blue: #2864E9;
}

body {
  background-color: var(--gsp-ivory);
  color: var(--gsp-charcoal);
}

.entry-content > p,
.wp-block-post-content > p {
  max-width: 68ch;
  line-height: 1.75;
}

.gsp-editorial-card {
  background: #FFFFFF;
  border: 1px solid var(--gsp-silver);
  border-radius: 8px;
  padding: 1.5rem;
}

.gsp-disclosure-panel {
  background: #FFFFFF;
  border: 1px solid var(--gsp-silver);
  border-radius: 6px;
  padding: 1.25rem 1.5rem;
  font-size: 0.9rem;
}

.wp-block-button__link {
  background-color: var(--gsp-blue) !important;
  color: #FFFFFF !important;
  border-radius: 6px !important;
  font-weight: 500;
}`;

export const WP_BLOCK_PATTERNS: WordPressPattern[] = [
  {
    id: 'pattern-hero',
    title: '01. Editorial Hero Masthead (Works on All WordPress.com Plans)',
    compatiblePlans: 'Free, Personal, Premium, Business',
    useCase: 'Paste at the top of your Home page in the WordPress Block Editor.',
    markup: `<!-- wp:group {"style":{"spacing":{"padding":{"top":"3.5rem","bottom":"3.5rem","left":"2rem","right":"2rem"}},"border":{"bottom":{"color":"#E8EAED","width":"1px"}},"color":{"background":"#FAFAF8"}},"layout":{"type":"constrained","contentSize":"1140px"}} -->
<div class="wp-block-group has-background" style="background-color:#FAFAF8;border-bottom-color:#E8EAED;border-bottom-width:1px;padding-top:3.5rem;padding-right:2rem;padding-bottom:3.5rem;padding-left:2rem">
  <!-- wp:paragraph {"style":{"color":{"text":"#2864E9"},"typography":{"fontSize":"0.875rem","fontWeight":"600"}}} -->
  <p style="color:#2864E9;font-size:0.875rem;font-weight:600">Global Smart Picks · Independent Consumer &amp; Technology Guides</p>
  <!-- /wp:paragraph -->
  <!-- wp:heading {"level":1,"style":{"color":{"text":"#101D35"},"typography":{"fontSize":"3rem","lineHeight":"1.1"}}} -->
  <h1 class="wp-block-heading has-text-color" style="color:#101D35;font-size:3rem;line-height:1.1">Discover Better. Choose Smarter.</h1>
  <!-- /wp:heading -->
  <!-- wp:paragraph {"style":{"color":{"text":"#4B5563"},"typography":{"fontSize":"1.125rem","lineHeight":"1.65"}}} -->
  <p style="color:#4B5563;font-size:1.125rem;line-height:1.65">Practical guides, honest comparisons, and useful recommendations for everyday decisions — from technology and AI tools to business, learning, travel, and home.</p>
  <!-- /wp:paragraph -->
  <!-- wp:buttons -->
  <div class="wp-block-buttons">
    <!-- wp:button {"style":{"color":{"background":"#2864E9","text":"#FFFFFF"},"border":{"radius":"6px"}}} -->
    <div class="wp-block-button"><a class="wp-block-button__link has-text-color has-background wp-element-button" href="/blog/" style="border-radius:6px;color:#FFFFFF;background-color:#2864E9">Browse Latest Guides</a></div>
    <!-- /wp:button -->
    <!-- wp:button {"className":"is-style-outline","style":{"border":{"radius":"6px"}}} -->
    <div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="/affiliate-disclosure/" style="border-radius:6px">Editorial Standards</a></div>
    <!-- /wp:button -->
  </div>
  <!-- /wp:buttons -->
</div>
<!-- /wp:group -->`,
  },
  {
    id: 'pattern-comparison',
    title: '02. Smart Shopping Comparison Table',
    compatiblePlans: 'Free, Personal, Premium, Business',
    useCase: 'Paste into Buying Guides or Product Comparison articles.',
    markup: `<!-- wp:group {"style":{"spacing":{"padding":{"top":"1.5rem","bottom":"1.5rem","left":"1.5rem","right":"1.5rem"}},"border":{"color":"#E8EAED","width":"1px","radius":"8px"},"color":{"background":"#FFFFFF"}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group has-border-color has-background" style="background-color:#FFFFFF;border-color:#E8EAED;border-width:1px;border-radius:8px;padding-top:1.5rem;padding-right:1.5rem;padding-bottom:1.5rem;padding-left:1.5rem">
  <!-- wp:heading {"level":3,"style":{"color":{"text":"#101D35"}}} -->
  <h3 class="wp-block-heading has-text-color" style="color:#101D35">Evaluation Matrix</h3>
  <!-- /wp:heading -->
  <!-- wp:table {"hasFixedLayout":true} -->
  <figure class="wp-block-table"><table class="has-fixed-layout"><thead><tr><th>Option Tier</th><th>Best Suited For</th><th>Cost &amp; Limits</th><th>Privacy &amp; Terms to Verify</th></tr></thead><tbody><tr><td>Baseline Free Tier</td><td>Light testing &amp; non-sensitive drafts</td><td>Usage caps apply</td><td>Check model-training opt-out policy</td></tr><tr><td>Individual Pro Plan</td><td>Daily professional workflows</td><td>Verify monthly vs. annual billing</td><td>Review cancellation notice window</td></tr><tr><td>Team Workspace</td><td>Shared commercial projects</td><td>Per-seat billing minimums</td><td>Confirm data retention controls</td></tr></tbody></table></figure>
  <!-- /wp:table -->
</div>
<!-- /wp:group -->`,
  },
  {
    id: 'pattern-pros-cons',
    title: '03. Balanced Strengths & Considerations Two-Column Block',
    compatiblePlans: 'Free, Personal, Premium, Business',
    useCase: 'Paste inside Product Reviews and Buying Guides.',
    markup: `<!-- wp:columns {"style":{"spacing":{"blockGap":{"left":"1.5rem"}}}} -->
<div class="wp-block-columns">
  <!-- wp:column {"style":{"spacing":{"padding":{"top":"1.5rem","right":"1.5rem","bottom":"1.5rem","left":"1.5rem"}},"border":{"color":"#E8EAED","width":"1px","radius":"8px"},"color":{"background":"#FFFFFF"}}} -->
  <div class="wp-block-column has-border-color has-background" style="background-color:#FFFFFF;border-color:#E8EAED;border-width:1px;border-radius:8px;padding-top:1.5rem;padding-right:1.5rem;padding-bottom:1.5rem;padding-left:1.5rem">
    <!-- wp:heading {"level":4,"style":{"color":{"text":"#101D35"}}} -->
    <h4 class="wp-block-heading has-text-color" style="color:#101D35">Key Strengths to Look For</h4>
    <!-- /wp:heading -->
    <!-- wp:list -->
    <ul><li>Matches your primary documented workflow</li><li>Supports open export formats (CSV, Markdown, JSON)</li><li>Clear warranty and support documentation</li></ul>
    <!-- /wp:list -->
  </div>
  <!-- /wp:column -->
  <!-- wp:column {"style":{"spacing":{"padding":{"top":"1.5rem","right":"1.5rem","bottom":"1.5rem","left":"1.5rem"}},"border":{"color":"#E8EAED","width":"1px","radius":"8px"},"color":{"background":"#FFFFFF"}}} -->
  <div class="wp-block-column has-border-color has-background" style="background-color:#FFFFFF;border-color:#E8EAED;border-width:1px;border-radius:8px;padding-top:1.5rem;padding-right:1.5rem;padding-bottom:1.5rem;padding-left:1.5rem">
    <!-- wp:heading {"level":4,"style":{"color":{"text":"#101D35"}}} -->
    <h4 class="wp-block-heading has-text-color" style="color:#101D35">Trade-Offs &amp; Limitations</h4>
    <!-- /wp:heading -->
    <!-- wp:list -->
    <ul><li>Free tiers often exclude business data controls</li><li>Promotional rates may renew at higher standard tiers</li><li>Always confirm current specs on official provider pages</li></ul>
    <!-- /wp:list -->
  </div>
  <!-- /wp:column -->
</div>
<!-- /wp:columns -->`,
  },
  {
    id: 'pattern-disclosure',
    title: '04. Transparent Affiliate Disclosure Box',
    compatiblePlans: 'Free, Personal, Premium, Business',
    useCase: 'Include at the end of articles containing commercial or affiliate links.',
    markup: `<!-- wp:group {"style":{"spacing":{"padding":{"top":"1.25rem","right":"1.5rem","bottom":"1.25rem","left":"1.5rem"}},"border":{"color":"#E8EAED","width":"1px","radius":"6px"},"color":{"background":"#FFFFFF"}}} -->
<div class="wp-block-group has-border-color has-background" style="background-color:#FFFFFF;border-color:#E8EAED;border-width:1px;border-radius:6px;padding-top:1.25rem;padding-right:1.5rem;padding-bottom:1.25rem;padding-left:1.5rem">
  <!-- wp:paragraph {"style":{"color":{"text":"#4B5563"},"typography":{"fontSize":"0.875rem","lineHeight":"1.6"}}} -->
  <p style="color:#4B5563;font-size:0.875rem;line-height:1.6"><strong>Disclosure:</strong> Some links in this guide may be affiliate links. If you make a qualifying purchase through these links, Global Smart Picks may earn a commission at no extra cost to you. Read our <a href="/affiliate-disclosure/">Affiliate Disclosure</a>.</p>
  <!-- /wp:paragraph -->
</div>
<!-- /wp:group -->`,
  },
];

export const WP_THEME_FILES: WordPressThemeFile[] = [
  {
    path: 'theme.json',
    language: 'json',
    purpose: 'Registers the 7 Global Smart Picks brand colors, Fraunces + Plus Jakarta Sans + JetBrains Mono typography, and 720px / 1240px layout grids.',
    content: `{
  "$schema": "https://schemas.wp.org/trunk/theme.json",
  "version": 3,
  "settings": {
    "appearanceTools": true,
    "color": {
      "palette": [
        { "slug": "ivory", "color": "#FAFAF8", "name": "Ivory Canvas" },
        { "slug": "white", "color": "#FFFFFF", "name": "Pure White" },
        { "slug": "charcoal", "color": "#17191D", "name": "Charcoal Ink" },
        { "slug": "silver", "color": "#E8EAED", "name": "Silver Hairline" },
        { "slug": "navy", "color": "#101D35", "name": "Editorial Navy" },
        { "slug": "electric-blue", "color": "#2864E9", "name": "Electric Blue" },
        { "slug": "cyan", "color": "#24B8D5", "name": "Cyan Accent" }
      ]
    },
    "layout": { "contentSize": "720px", "wideSize": "1240px" }
  }
}`,
  },
  {
    path: 'templates/single.html',
    language: 'html',
    purpose: 'Full-site-editing single article template with 720px optimal reading column, metadata row, 16:9 featured image, and Affiliate Disclosure box.',
    content: `<!-- wp:template-part {"slug":"header","tagName":"header"} /-->
<main class="wp-block-group" style="padding:3.5rem 1.5rem 5rem">
  <!-- wp:post-terms {"term":"category"} /-->
  <!-- wp:post-title {"level":1} /-->
  <!-- wp:post-featured-image {"aspectRatio":"16/9"} /-->
  <!-- wp:post-content {"layout":{"type":"constrained","contentSize":"720px"}} /-->
</main>
<!-- wp:template-part {"slug":"footer","tagName":"footer"} /-->`,
  },
  {
    path: 'templates/archive.html',
    language: 'html',
    purpose: 'Category & tag archive layout preserving existing WordPress.com slugs (/category/ai-tools/, /category/technology/, etc.).',
    content: `<!-- wp:template-part {"slug":"header","tagName":"header"} /-->
<main class="wp-block-group" style="padding:3.5rem 1.5rem 5rem">
  <!-- wp:query-title {"type":"archive"} /-->
  <!-- wp:term-description /-->
  <!-- wp:query {"query":{"inherit":true}} -->
    <!-- wp:post-template {"layout":{"type":"grid","columnCount":3}} -->
      <!-- wp:post-featured-image {"isLink":true,"aspectRatio":"4/3"} /-->
      <!-- wp:post-title {"isLink":true,"level":3} /-->
      <!-- wp:post-excerpt /-->
    <!-- /wp:post-template -->
  <!-- /wp:query -->
</main>
<!-- wp:template-part {"slug":"footer","tagName":"footer"} /-->`,
  },
];

export const SEO_RECOMMENDATIONS = [
  {
    title: 'Preserve Live Permalinks',
    detail:
      'Keep existing URLs such as /2026/11/16/how-to-choose-an-ai-tool/, /about/, /affiliate-disclosure/, /contact/, /privacy-policy/, and /terms-of-use/ unchanged to protect search equity.',
  },
  {
    title: 'Category Slug Continuity',
    detail:
      'Rename or expand display labels (e.g., "AI Tools" → "AI & Innovation") while keeping legacy slugs (/category/ai-tools/) or configuring WordPress.com redirects so existing bookmarks never 404.',
  },
  {
    title: 'Article & FAQ Schema Markup',
    detail:
      'Use WordPress.com’s built-in Jetpack SEO settings for meta descriptions (140–155 chars) and structure checklist headings cleanly as H2/H3 outlines for rich snippet clarity.',
  },
  {
    title: 'Media Aspect & Alt Hygiene',
    detail:
      'Upload 16:9 hero images (1600×900 WebP/JPEG) and 4:3 card thumbnails (1200×900) under 200 KB with descriptive alt attributes rather than keyword stuffing.',
  },
];

export const ADMIN_WORKFLOW_STEPS = [
  {
    step: '01. Publishing New Guides',
    instruction:
      'In WP Admin → Posts → Add New, set one H1 title, paste the Comparison Table or Pros & Cons block pattern, assign 1 primary category, and upload a 16:9 Featured Image.',
  },
  {
    step: '02. Managing the 8 Categories',
    instruction:
      'Navigate to Posts → Categories to add Technology, AI & Innovation, Smart Shopping, Product Reviews, Home & Lifestyle, Business & Finance, Digital Trends, and Buying Guides.',
  },
  {
    step: '03. Updating Navigation Menus',
    instruction:
      'Open Appearance → Editor → Navigation (or Customize → Menus on classic themes) to keep top-level links concise (4–5 items) and place legal pages in the Footer menu.',
  },
  {
    step: '04. Curating Homepage Sections',
    instruction:
      'In the Site Editor Home template, set each Query Loop block’s Category filter (e.g., Technology, Smart Shopping, Home & Lifestyle) so new posts automatically route to their section.',
  },
];
