// Projects — current portfolio of tools, labs, and research artifacts.
//
// Schema:
//   slug:        string  — URL-friendly identifier (matches GitHub repo name by convention)
//   name:        string  — display name
//   tagline:     string  — one-liner shown prominently
//   description: string  — longer paragraph
//   visibility:  'public' | 'private'
//   status:      'active' | 'wip' | 'archived' | 'research'
//   featured:    boolean — bumps to the featured row at the top
//   url:         string  — GitHub URL (omit for private)
//   stack:       string[]  — primary languages / frameworks
//   tags:        string[]  — categorical (cloud-security, attack-graph, etc.)

export default [
  {
    slug: 'aws-enumerator',
    name: 'aws-enumerator',
    tagline: 'AWS attack graph tool for assumed-breach analysis.',
    description: 'Enumerates AWS resources, IAM relationships, permissions, and possible escalation paths so I can understand what an identity can reach.',
    visibility: 'public',
    status: 'active',
    featured: true,
    url: 'https://github.com/0xj4f/aws-enumerator',
    stack: ['python', 'boto3', 'graph', 'react'],
    tags: ['cloud-security', 'iam', 'attack-graph', 'red-team']
  },
  {
    slug: 'shatterpoint',
    name: 'shatterpoint',
    tagline: 'Attack surface mapper and fingerprinting tool.',
    description: 'Built for OSCP-style web reconnaissance: crawl one target, fingerprint technologies, find routes, collect forms, extract parameters, and turn the target into a map.',
    visibility: 'private',
    status: 'wip',
    featured: true,
    stack: ['python', 'asyncio', 'httpx'],
    tags: ['recon', 'oscp', 'attack-surface', 'fingerprinting']
  },
  {
    slug: 'genesis',
    name: 'genesis',
    tagline: 'Universal auth microservice.',
    description: 'A personal IAM/auth backend for experiments: users, tokens, sessions, policy checks, and service-to-service auth.',
    visibility: 'public',
    status: 'active',
    featured: false,
    url: 'https://github.com/0xj4f/genesis',
    stack: ['python', 'fastapi'],
    tags: ['iam', 'auth', 'microservice', 'platform']
  },
  {
    slug: 'vulntrade',
    name: 'vulntrade',
    tagline: 'Vulnerable trading platform lab.',
    description: 'A deliberately vulnerable finance-style app for practicing recon, exploitation, logging, detection, and incident analysis.',
    visibility: 'public',
    status: 'active',
    featured: false,
    url: 'https://github.com/0xj4f/vulntrade',
    stack: ['python', 'docker'],
    tags: ['lab', 'training', 'vuln-app', 'trading']
  }
]
