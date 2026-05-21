import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CommonModule} from '@angular/common';

export interface AuthorProfile {
  name: string;
  role: string;
  avatar: string;
  bio: string;
  location: string;
  stats: {
    articles: string;
    views: string;
    readTime: string;
  };
  socials: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export interface AuthorArticle {
  headline: string;
  category: string;
  color: string;
  image: string;
  time: string;
}

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  timestamp: Date;
  upvotes: number;
  flagged: boolean;
  flagCount: number;
  isPinned?: boolean;
}

export interface Article {
  headline: string;
  category: string;
  color: string;
  image: string;
  author: string;
  time: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [RouterOutlet, MatIconModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  mobileMenuOpen = signal(false);

  navItems = [
    { name: 'Home', link: '#' },
    { name: 'News', link: '#' },
    { name: 'Counties', link: '#' },
    { name: 'Politics', link: '#' },
    { name: 'Business', link: '#' },
    { name: 'Sports', link: '#' },
    { name: 'Entertainment', link: '#' },
    { name: 'Opinion', link: '#' },
  ];

  megaMenuOpen = signal(false);

  breakingNews = [
    'Government announces new infrastructure plan for Mt. Kenya region.',
    'Local farmers receive subsidy for upcoming planting season.',
    'Sports: Regional marathon scheduled for next month hits record registrations.',
    'New hospital wing opens in Nyeri, promising better healthcare access.',
    'Tech hub in central region reports 50% increase in startup funding.'
  ];

  featuredShows = [
    { name: 'Central Focus', active: true },
    { name: 'Meru Voices', active: false },
    { name: 'Nyeri Today', active: false },
    { name: 'Business Weekly', active: false },
    { name: 'Sports Wrap', active: false },
    { name: 'Health Matters', active: false },
    { name: 'The People\'s Court', active: false },
    { name: 'Environment', active: false },
  ];

  generateStories(count: number, category: string, color: string) {
    const authorPool = ['John Kamau', 'Jane Njeri', 'Dr. Samuel Kamau', 'Grace Muthoni', 'David Njuguna', 'Sarah Wanjiku', 'Brian Kariuki'];
    return Array.from({ length: count }).map((_, i) => {
      const author = authorPool[(i + category.charCodeAt(0)) % authorPool.length];
      return {
        id: Math.floor(Math.random() * 1000000).toString(),
        headline: this.getSampleHeadline(category, i),
        category: category,
        color: color,
        image: `https://picsum.photos/seed/${category}${i}/800/450`,
        author: author,
        time: `${i + 2}h ago`
      };
    });
  }

  getSampleHeadline(category: string, i: number): string {
    const headlines: Record<string, string[]> = {
      'LATEST': [
        'Central Kenya region receives specialized agricultural grade equipment to boost output',
        'Nyeri County assembly passes historical coffee cooperative reform bill unanimously',
        'Key highway connecting Thika and Meru slated for massive expansion next month',
        'Highland farmers embrace solar-powered irrigation tech to combat weather shifts',
        'Meru woodworkers cooperative opens new regional export warehouse',
        'Community healthcare drives reach remote villages in Nanyuki county',
        'Local coding academy graduates first cohort of high-school tech developers',
        'Socioeconomic reports track high business growth in Mount Kenya tourism sites'
      ],
      'POLITICS': [
        'Gubernatorial race heats up as major coalitions announce regional strategies',
        'County ministers pledge standard budgets for localized clean water pipeline initiatives',
        'Senate delegation schedules field visit to monitor ongoing township projects'
      ],
      'BUSINESS': [
        'Tea values swell by 18% in regional auction following quality control upgrades',
        'Savings cooperatives report milestone deposits from local market vendors',
        'Wholesale logistics hub opens near Karatina to ease high-yield transport'
      ],
      'SPORTS': [
        'Mt. Kenya Marathon attracts elite global athletes with revised high-altitude route',
        'Karatina stadium renewal kicks off under municipal infrastructure project',
        'High school rugby finals ready to showcase central region top talent next weekend'
      ],
      'HEALTH': [
        'New regional diagnostic facility in Embu delivers free screening programs',
        'Mobile medical vans support hundreds of residents in northern Mt. Kenya dry areas',
        'Health department reports 40% reduction in waterborne incidents after new well project'
      ],
      'CRIME': [
        'Police coordinate joint safety patrols to secure municipal tea collection points',
        'Security forces review border safety guidelines in upper northern highway sectors',
        'County legal aid camps offer free advisory workshops in market centers'
      ],
      'ENTERTAINMENT': [
        'Cultural heritage festival expects thousands of visitors in traditional showcase',
        'Nanyuki arts center welcomes local young musicians for development workshops',
        'Folk music competition starts searching for regional acoustic champions'
      ]
    };
    return headlines[category]?.[i] || `Mount Kenya development reports detail key updates in regional ${category.toLowerCase()}`;
  }

  latestNews = this.generateStories(8, 'LATEST', 'var(--color-accent-primary)');
  politicsNews = this.generateStories(3, 'POLITICS', '#3498db');
  businessNews = this.generateStories(3, 'BUSINESS', '#f39c12');
  sportsNews = this.generateStories(3, 'SPORTS', '#2ecc71');
  healthNews = this.generateStories(3, 'HEALTH', '#1abc9c');
  crimeNews = this.generateStories(3, 'CRIME', '#e74c3c');
  entertainmentNews = this.generateStories(3, 'ENTERTAINMENT', '#9b59b6');

  inDepthReports = [
    { title: 'The Silent Water Crisis in Rural Meru', image: 'https://picsum.photos/seed/indepth1/400/400', readTime: '12', author: 'Grace Muthoni' },
    { title: 'Following the Coffee Trail: From Farm to Export', image: 'https://picsum.photos/seed/indepth2/400/400', readTime: '15', author: 'David Njuguna' },
    { title: 'Urbanization of Nyeri: Opportunities and Threats', image: 'https://picsum.photos/seed/indepth3/400/400', readTime: '10', author: 'Sarah Wanjiku' },
    { title: 'Inside the Informal Tech Hubs Empowering Youth', image: 'https://picsum.photos/seed/indepth4/400/400', readTime: '8', author: 'Brian Kariuki' }
  ];

  authors = {
    'John Kamau': {
      name: 'John Kamau',
      role: 'Chief Political Correspondent',
      avatar: 'https://i.pravatar.cc/150?u=kamau_john',
      bio: 'John Kamau has been reporting from Nyeri for over 15 years, covering regional county assemblies, municipal allocations, and grassroots governance structures. His in-depth insights into Mt. Kenya politics have guided policy discussions across national media outlets.',
      location: 'Nyeri Bureau, Kenya',
      stats: { articles: '384', views: '1.2M', readTime: '5m avg' },
      socials: { twitter: '@jk_politics', facebook: 'john.kamau.mkn', linkedin: 'john-kamau-journalist' }
    },
    'Jane Njeri': {
      name: 'Jane Njeri',
      role: 'Senior Investigative Reporter',
      avatar: 'https://i.pravatar.cc/150?u=njeri_jane',
      bio: 'Jane Njeri is an award-winning investigative writer detailing state budgets, public infrastructural developments, and civic empowerment in central Kenya. She holds a master\'s degree in journalism from the University of Nairobi.',
      location: 'Meru Bureau, Kenya',
      stats: { articles: '242', views: '2.5M', readTime: '7m avg' },
      socials: { twitter: '@janenjeri_reports', instagram: 'njeri_investigates', linkedin: 'jane-njeri-mkn' }
    },
    'Dr. Samuel Kamau': {
      name: 'Dr. Samuel Kamau',
      role: 'Chief Political Economist & Columnist',
      avatar: 'https://i.pravatar.cc/150?u=kamau_samuel',
      bio: 'Dr. Samuel Kamau is a retired professor of development economics and a leading consultant on tea, coffee, and horticultural agricultural cooperatives. He writes regular opinion columns on financial policies and regional growth.',
      location: 'Thika Bureau, Kenya',
      stats: { articles: '128', views: '980K', readTime: '6m avg' },
      socials: { twitter: '@dr_samkamau', linkedin: 'samuel-kamau-phd' }
    },
    'Grace Muthoni': {
      name: 'Grace Muthoni',
      role: 'Environmental & Agribusiness Reporter',
      avatar: 'https://i.pravatar.cc/150?u=muthoni_grace',
      bio: 'Grace Muthoni covers stories at the intersection of climate change, sustainable agriculture, and water resource management in Laikipia and Meru. When not writing, she is active in organic farming educational projects.',
      location: 'Laikipia Bureau, Kenya',
      stats: { articles: '189', views: '650K', readTime: '4m avg' },
      socials: { twitter: '@grace_muthoni_eco', instagram: 'grace_nature' }
    },
    'David Njuguna': {
      name: 'David Njuguna',
      role: 'Agribusiness Analyst & Field Reporter',
      avatar: 'https://i.pravatar.cc/150?u=njuguna_david',
      bio: 'David Njuguna spent a decade tracking crop trade pipelines and farmers\' unions in the central highlands. His pieces highlight agricultural innovations, crop disease control models, and local transport logistics.',
      location: 'Kirinyaga Bureau, Kenya',
      stats: { articles: '310', views: '880K', readTime: '4m avg' },
      socials: { twitter: '@dnjuguna_agri', facebook: 'david.njuguna.farm' }
    },
    'Sarah Wanjiku': {
      name: 'Sarah Wanjiku',
      role: 'Urbanization & Community Affairs Writer',
      avatar: 'https://i.pravatar.cc/150?u=wanjiku_sarah',
      bio: 'Sarah Wanjiku analyzes regional real estate trends, social infrastructure developments, and local town assemblies inside Mt. Kenya’s growing cities. Her reporting emphasizes civil services and localized economic empowerment.',
      location: 'Kiambu Bureau, Kenya',
      stats: { articles: '167', views: '520K', readTime: '5m avg' },
      socials: { instagram: 'wanjiku_reporting', linkedin: 'sarah-wanjiku-urban' }
    },
    'Brian Kariuki': {
      name: 'Brian Kariuki',
      role: 'Technology & Youth Correspondent',
      avatar: 'https://i.pravatar.cc/150?u=kariuki_brian',
      bio: 'Brian Kariuki details the growth of startup ecosystems, mobile technologies, and coding bootcamps empowering the youth in central Kenya. He is also a digital consultant for various municipal community cooperatives.',
      location: 'Nairobi HQ, Kenya',
      stats: { articles: '215', views: '1.1M', readTime: '5m avg' },
      socials: { twitter: '@briank_tech', linkedin: 'brian-kariuki-digital' }
    }
  };

  selectedAuthor = signal<AuthorProfile | null>(null);
  selectedArticle = signal<Article | null>(null);
  activeComments = signal<Comment[]>([]);
  isModerator = signal<boolean>(false);
  commentNameInput = signal<string>('');
  commentTextInput = signal<string>('');
  commentError = signal<string>('');
  commentNotification = signal<string>('');

  getArticleKey(headline: string): string {
    return 'mkn_comments_' + headline.toLowerCase().replace(/[^a-z0-9]/g, '_');
  }

  loadCommentsForArticle(headline: string): Comment[] {
    const key = this.getArticleKey(headline);
    const existing = localStorage.getItem(key);
    if (existing) {
      try {
        const parsed = JSON.parse(existing) as Comment[];
        return parsed.map((c: Comment) => ({
          ...c,
          timestamp: new Date(c.timestamp)
        }));
      } catch (e) {
        console.error('Error parsing comments', e);
      }
    }
    const defaults = this.getDefaultComments();
    this.saveCommentsForArticle(headline, defaults);
    return defaults;
  }

  saveCommentsForArticle(headline: string, comments: Comment[]) {
    const key = this.getArticleKey(headline);
    localStorage.setItem(key, JSON.stringify(comments));
  }

  getDefaultComments(): Comment[] {
    return [
      {
        id: 'c1_' + Math.floor(Math.random() * 100000),
        author: 'Wambua Mwangi',
        avatar: 'https://i.pravatar.cc/100?u=wambua',
        text: 'This is an excellent write-up! It captures the precise opportunities and bottlenecks currently faced by local farming cooperatives in the central highlands.',
        timestamp: new Date(Date.now() - 3600000 * 4), // 4h ago
        upvotes: 14,
        flagged: false,
        flagCount: 0
      },
      {
        id: 'c2_' + Math.floor(Math.random() * 100000),
        author: 'SpammyJoe254',
        avatar: 'https://i.pravatar.cc/100?u=spam',
        text: 'EASY MONEY ONLINE!!! Earn 120,000 KES daily by doing simple clicks scam-free! Visit tea-bonus-promo.com now!',
        timestamp: new Date(Date.now() - 3600000 * 2), // 2h ago
        upvotes: 0,
        flagged: true,
        flagCount: 1
      },
      {
        id: 'c3_' + Math.floor(Math.random() * 100000),
        author: 'Esther Nduta',
        avatar: 'https://i.pravatar.cc/100?u=esther',
        text: 'While the policies are promising, we must keep primary input costs (like fertilizers and power) under check. Smallholders are otherwise squeezed regardless of yield prices. Thanks for the investigative work!',
        timestamp: new Date(Date.now() - 1800000), // 30m ago
        upvotes: 9,
        flagged: false,
        flagCount: 0,
        isPinned: true
      }
    ];
  }

  openArticle(article: Article, event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    this.commentError.set('');
    this.commentNotification.set('');
    this.commentNameInput.set('');
    this.commentTextInput.set('');
    this.selectedArticle.set(article);
    this.activeComments.set(this.loadCommentsForArticle(article.headline));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  closeArticle() {
    this.selectedArticle.set(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  addComment(headline: string) {
    const author = this.commentNameInput().trim();
    const text = this.commentTextInput().trim();

    if (!author) {
      this.commentError.set('Please enter your name.');
      return;
    }
    if (!text) {
      this.commentError.set('Please enter a comment.');
      return;
    }

    this.commentError.set('');
    this.commentNotification.set('');

    const moderationDict = ['scam', 'spam', 'clickbait', 'idiot', 'fake', 'hate', 'scoundrel', 'stupid', 'fraud', 'dumb', 'jerk', 'fuck', 'shit', 'piss', 'cash-prize', 'earn-money', 'lottery'];
    const commentFullText = (author + ' ' + text).toLowerCase();
    
    let isAutoFlagged = false;
    for (const word of moderationDict) {
      if (commentFullText.includes(word)) {
        isAutoFlagged = true;
        break;
      }
    }

    const newComment: Comment = {
      id: 'comment_' + Date.now(),
      author: author,
      avatar: `https://i.pravatar.cc/100?u=${encodeURIComponent(author)}`,
      text: text,
      timestamp: new Date(),
      upvotes: 0,
      flagged: isAutoFlagged,
      flagCount: isAutoFlagged ? 1 : 0
    };

    const currentList = [...this.activeComments(), newComment];
    this.activeComments.set(currentList);
    this.saveCommentsForArticle(headline, currentList);

    this.commentNameInput.set('');
    this.commentTextInput.set('');

    if (isAutoFlagged) {
      this.commentNotification.set('Your comment was published but flagged automatically for editor moderation because it contains potentially inappropriate/spam words.');
    } else {
      this.commentNotification.set('Your comment has been published successfully.');
    }
  }

  deleteComment(commentId: string) {
    const article = this.selectedArticle();
    if (!article) return;

    const newList = this.activeComments().filter(c => c.id !== commentId);
    this.activeComments.set(newList);
    this.saveCommentsForArticle(article.headline, newList);
  }

  flagComment(commentId: string) {
    const article = this.selectedArticle();
    if (!article) return;

    const newList = this.activeComments().map(c => {
      if (c.id === commentId) {
        return {
          ...c,
          flagged: true,
          flagCount: c.flagCount + 1
        };
      }
      return c;
    });
    this.activeComments.set(newList);
    this.saveCommentsForArticle(article.headline, newList);
  }

  approveComment(commentId: string) {
    const article = this.selectedArticle();
    if (!article) return;

    const newList = this.activeComments().map(c => {
      if (c.id === commentId) {
        return {
          ...c,
          flagged: false,
          flagCount: 0
        };
      }
      return c;
    });
    this.activeComments.set(newList);
    this.saveCommentsForArticle(article.headline, newList);
  }

  togglePinComment(commentId: string) {
    const article = this.selectedArticle();
    if (!article) return;

    const newList = this.activeComments().map(c => {
      if (c.id === commentId) {
        return {
          ...c,
          isPinned: !c.isPinned
        };
      }
      return c;
    });
    this.activeComments.set(newList);
    this.saveCommentsForArticle(article.headline, newList);
  }

  upvoteComment(commentId: string) {
    const article = this.selectedArticle();
    if (!article) return;

    const newList = this.activeComments().map(c => {
      if (c.id === commentId) {
        return {
          ...c,
          upvotes: c.upvotes + 1
        };
      }
      return c;
    });
    this.activeComments.set(newList);
    this.saveCommentsForArticle(article.headline, newList);
  }

  getArticleBody(headline: string, category: string): string[] {
    const baseParagraphs = [
      `The development patterns inside the Mount Kenya region have entered a pivotal stage as county assemblies debate new agricultural reforms and trade infrastructure. Local stakeholders point out that these shifts reflect deeper systemic adjustments aimed at optimizing yield volumes and expanding cross-county trade relations.`,
      `According to local commentators and planners, the immediate impact of these adjustments will be felt at the primary cooperative level. Representatives argue that unless standard storage upgrades are subsidized, smaller holdings may struggle to meet global standards. However, municipal authorities remain optimistic, citing incoming grants and joint infrastructure projects planned for the next fiscal year.`,
      `Additionally, local community leaders are calling for higher transparency in public allocation frameworks. In several community forums held this week, residents emphasized that citizen participation remains crucial for the longevity of central highlands economic strategies. As implementation progresses, observers expect subsequent adjustments in municipal tax structures to ease business operations.`,
      `In the long run, the integration of digital tracking solutions and direct cooperative bidding portals will likely minimize intermediary trade leakages. This technological shift is hailed by younger farmers who see a sustainable and lucrative career path in agribusiness. Policy makers intend to monitor these programs closely ahead of national evaluations.`
    ];

    if (category === 'POLITICS') {
      return [
        `Political activities in the central region have intensified this week as key regional factions hold strategic consultative sessions. Proponents from both sides are positioning these discussions as essential blueprints for future county administration alignments and fiscal plans.`,
        `At the heart of the current political discourse is the devolution budget. Several regional representatives are voicing concerns over the allocation tiers, pressing for direct funding channels targeting county-level community water projects and medical infrastructure. Supporters highlight that local administration is best suited to diagnose grassroots bottlenecks.`,
        `Furthermore, municipal assemblies are under pressure to ratify these proposals before the end of the dry quarter. Analysts observe that regional power dynamics will likely shift depending on how effectively these legislative pieces are negotiated between central and northern county coalitions.`,
        `Local citizens, however, remain cautious. Many argue that historical promises are rarely matched by tangible progress. As public debates expand in market squares and town halls, the emphasis remains heavily centered on performance-based leadership and clear accountability matrices.`
      ];
    }

    if (category === 'BUSINESS') {
      return [
        `Market indices and local exchange reports indicate a robust start to the commercial quarter in the Mt. Kenya business zones. Standard high-yield commodities, particularly regional specialty teas and hand-processed coffee, have registered steady value improvements in recent trade auctions.`,
        `Logistics firms and transport operators credit the expansion of local rural roads for this commercial uptick. By shortening travel times from collection points to processing facilities, transport overheads have decreased by roughly twelve percent, providing a much-needed margin cushion for primary producers.`,
        `In parallel, savings and credit cooperatives (Saccos) report record deposit levels among small-scale merchants and municipal vendors. This financial growth points to a rising resilience in local micro-industries, enabled by flexible credit access models and regional digital wallets.`,
        `However, international market dependencies continue to represent a mild risk factor. Financial advisers recommend that cooperatives explore local value-addition mechanisms, such as private packaging and domestic distribution networks, to hedge against foreign currency fluctuations and shifting import policies.`
      ];
    }

    if (category === 'SPORTS') {
      return [
        `Athletic associations in the Mount Kenya region have reported a surge in participant registrations for upcoming high-altitude athletic trials. The newly updated route has attracted attention from seasoned marathoners eager to test their capabilities against the topography.`,
        `Local stadium renovation projects are also progressing on schedule. Municipal planners confirmed that state-of-the-art synthetic turf and professional lighting are being installed to elevate Karatina to a premier training venue. This investment aims to foster local youth talent and attract host bids for regional games.`,
        `Underrepresented sports, including youth volleyball and high school rugby, are also receiving a boost. Corporate sponsors have pledged multi-year equipment support to grassroots leagues, stating that structured recreation builds discipline and channels productive energy among young residents.`,
        `As training camps in Nanyuki and Nyahururu fill up, enthusiasts are anticipating highly competitive showcases. The local community is already gearing up to host the teams, with hospitality vendors predicting a major economic boost during the tournament week.`
      ];
    }

    if (category === 'HEALTH') {
      return [
        `Public health initiatives across Mt. Kenya have received a major boost following the installation of regional diagnostic systems. This development allows community clinics to conduct screen procedures locally, eliminating the need for long journeys to metropolitan referral hospitals.`,
        `Mobile health service runs are also expanding their coverage. These dedicated health vehicles, staffed with clinical officers and pharmacists, navigate difficult mountain roads to deliver primary healthcare, vaccinations, and essential prescriptions directly to remote farming centers.`,
        `Local health officials note that clean water access is the single most effective variable in preventative wellness. Recent pipelines and well rehabilitations have directly corresponded to a steep drop in gastrointestinal cases, showing the strategic value of coordinated water and health planning.`,
        `Furthermore, nutrition training in clinics is giving families practical tools to prevent childhood dietary gaps. Through interactive cooking workshops and seed sharing, community groups are building resilient wellness habits from the ground up.`
      ];
    }

    return baseParagraphs;
  }

  getSortedComments(): Comment[] {
    const comments = [...this.activeComments()];
    return comments.sort((a, b) => {
      // 1st rule: pinned first
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      // 2nd rule: newest first
      return b.timestamp.getTime() - a.timestamp.getTime();
    });
  }

  getModerationQueue(): Comment[] {
    return this.activeComments().filter(c => c.flagged);
  }

  getNormalCommentsCount(): number {
    return this.activeComments().length;
  }

  getAuthorProfile(name: string): AuthorProfile {
    const profile = this.authors[name as keyof typeof this.authors];
    if (profile) return profile;
    return {
      name: name,
      role: 'Journalist & Regional Contributor',
      avatar: `https://i.pravatar.cc/150?u=${name.replace(' ', '_')}`,
      bio: `${name} is an active regional reporter providing critical on-the-ground news updates and analysis regarding local economies, developments, and civic initiatives surrounding Mount Kenya.`,
      location: 'Mount Kenya Bureau, Kenya',
      stats: { articles: '84', views: '320K', readTime: '5m avg' },
      socials: { twitter: `@${name.replace(' ', '').toLowerCase()}`, linkedin: name.replace(' ', '-').toLowerCase() }
    };
  }

  getArticlesByAuthor(authorName: string): AuthorArticle[] {
    const articles: AuthorArticle[] = [];
    const allLists = [
      { list: this.latestNews, title: 'latest' },
      { list: this.politicsNews, title: 'politics' },
      { list: this.businessNews, title: 'business' },
      { list: this.sportsNews, title: 'sports' },
      { list: this.healthNews, title: 'health' },
      { list: this.crimeNews, title: 'crime' },
      { list: this.entertainmentNews, title: 'entertainment' }
    ];

    allLists.forEach(wrapper => {
      wrapper.list.forEach(art => {
        if (art.author === authorName) {
          articles.push({
            headline: art.headline,
            category: art.category,
            color: art.color,
            image: art.image,
            time: art.time
          });
        }
      });
    });

    this.inDepthReports.forEach(rep => {
      if (rep.author === authorName) {
        articles.push({
          headline: rep.title,
          category: 'IN-DEPTH',
          color: 'var(--color-accent-primary)',
          image: rep.image,
          time: `${rep.readTime} min read`
        });
      }
    });

    if (articles.length < 3) {
      const specialArticles = [
        {
          headline: `Assessing the future: Infrastructure frameworks and economic blueprints inside rural zones`,
          category: 'ANALYSIS',
          color: '#3498db',
          image: `https://picsum.photos/seed/${authorName.replace(' ', '')}1/800/450`,
          time: 'Yesterday'
        },
        {
          headline: `Community voices: Expanding civic representation inside localized development boards`,
          category: 'COMMUNITY',
          color: 'var(--color-accent-primary)',
          image: `https://picsum.photos/seed/${authorName.replace(' ', '')}2/800/450`,
          time: '3 days ago'
        },
        {
          headline: `Special Report — Funding pipelines and international trade partnerships under evaluation`,
          category: 'SPECIAL',
          color: '#e74c3c',
          image: `https://picsum.photos/seed/${authorName.replace(' ', '')}3/800/450`,
          time: '5 days ago'
        }
      ];
      articles.push(...specialArticles);
    }

    const seen = new Set();
    return articles.filter(item => {
      if (seen.has(item.headline)) return false;
      seen.add(item.headline);
      return true;
    });
  }

  openAuthorProfile(authorName: string, event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const profile = this.getAuthorProfile(authorName);
    this.selectedAuthor.set(profile);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  closeAuthorProfile() {
    this.selectedAuthor.set(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  socialPosts = [
    { platform: 'Twitter', text: 'Follow us for the latest updates on Mt. Kenya news.', icon: 'flutter_dash' },
    { platform: 'Facebook', text: 'Check out our new weekly recap video.', icon: 'facebook' },
    { platform: 'Instagram', text: 'Behind the scenes at our newsroom.', icon: 'photo_camera' },
    { platform: 'Twitter', text: 'Breaking: Traffic update on main highway.', icon: 'flutter_dash' },
    { platform: 'YouTube', text: 'Watch Live: The People\'s Court.', icon: 'smart_display' },
  ];

  toggleMobileMenu() {
    this.mobileMenuOpen.update(val => !val);
  }
}

