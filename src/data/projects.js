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
    tagline: 'AWS attack graph tool — BloodHound for the cloud.',
    description: 'Enumerates AWS resources, analyzes IAM policies for privilege escalation paths, maps trust relationships and visualizes the attack surface through an interactive graph dashboard.',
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
    tagline: 'Attack Surface Mapper & Fingerprinter.',
    description: 'OSCP-focused web reconnaissance crawler — single-pass recon against one target domain. Maps the attack surface, fingerprints 25+ technologies with version detection, probes 70+ common paths, mines SPA bundles for routes and endpoints, and catalogs every form, parameter and comment on the target.',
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
    description: 'IAM manager written in FastAPI. Drop-in identity and access service for personal apps — token issuance, session management, policy enforcement.',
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
    tagline: 'Vulnerable trading-application lab.',
    description: 'Training lab modelled on a trading platform — intentionally vulnerable surfaces for practicing recon, exploitation and detection in a finance-adjacent context.',
    visibility: 'public',
    status: 'active',
    featured: false,
    url: 'https://github.com/0xj4f/vulntrade',
    stack: ['python', 'docker'],
    tags: ['lab', 'training', 'vuln-app', 'trading']
  }
]
