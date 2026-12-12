const projects = [
  ['BankOS AI','Banking','Coordinate simulated banking workflows with controlled permissions.','Planned'],
  ['CreditMind','Banking','Explore transparent lending decision support.','Live prototype'],
  ['FraudGraph','Banking','Investigate suspicious transactions and relationships.','Live prototype'],
  ['DocuTrust','Banking','Extract and review information from banking documents.','Planned'],
  ['OmniBank','Banking','Support multilingual banking conversations.','Planned'],
  ['CoreBank Nexus','Banking','Explore recovery and reconciliation for simulated transfers.','Live prototype'],
  ['InferOS','Platforms','Serve and measure AI models on available infrastructure.','Planned'],
  ['ModelForge','Platforms','Track datasets, training, evaluations, and releases.','Planned'],
  ['EvalOps','Platforms','Measure AI quality and identify regressions.','Live prototype'],
  ['SentinelAI','Platforms','Assess AI security risks and policy decisions.','Live prototype'],
  ['SecureShip AI','Platforms','Support secure, repeatable application delivery.','Planned'],
  ['QualityGrid','Platforms','Bring functional, security, and AI quality checks together.','Planned'],
  ['HealthGuard AI','Industry','Research wearable sensor analysis and fall detection.','Planned'],
  ['FactoryBrain','Industry','Explore equipment telemetry and predictive maintenance.','Planned'],
  ['EnterpriseMind','Industry','Explore search over fictional workplace documents.','Live prototype']
].map(([name,category,description,status],index)=>({name,category,description,status,repository:['bankos-ai','creditmind','fraudgraph','docutrust','omnibank','corebank-nexus','inferos','modelforge','evalops','sentinel-ai','secureship-ai','qualitygrid','healthguard-ai','factorybrain','enterprisemind'][index],demo:({'CreditMind':'https://creditmind-chi.vercel.app/','FraudGraph':'https://fraudgraph-rho.vercel.app/','CoreBank Nexus':'https://corebank-nexus.vercel.app/','EvalOps':'https://evalops-seven.vercel.app/','SentinelAI':'https://sentinel-ai-chi-five.vercel.app/','EnterpriseMind':'https://enterprisemind-rho.vercel.app/'})[name]||null}));
if(typeof module!=='undefined') module.exports=projects;
