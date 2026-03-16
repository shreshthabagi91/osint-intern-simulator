export type ModuleType = 'dashboard' | 'username' | 'email' | 'domain' | 'image' | 'timeline' | 'learning';

export interface SocialProfile {
  platform: string;
  url: string;
  status: string;
}

export interface ForumActivity {
  site: string;
  postCount: number;
  lastSeen: string;
}

export interface UsernameResult {
  username: string;
  profiles: SocialProfile[];
  forumActivity: ForumActivity[];
  emailPatterns: string[];
}

export interface EmailResult {
  address: string;
  domainInfo: {
    provider: string;
    mxRecords: string[];
    isDisposable: boolean;
  };
  associatedAccounts: string[];
  breaches: {
    name: string;
    dataExposed: string[];
  }[];
}

export interface DomainResult {
  domain: string;
  whois: {
    registrar: string;
    creationDate: string;
    expiryDate: string;
    registrant: string;
  };
  dns: {
    A: string[];
    MX: string[];
    TXT: string[];
  };
  subdomains: string[];
}

export interface TimelineEvent {
  date: string;
  event: string;
  category: string;
}
